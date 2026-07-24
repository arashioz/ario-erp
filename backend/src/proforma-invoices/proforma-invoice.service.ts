import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  ProformaInvoice,
  ProformaInvoiceDocument,
  ProformaItem,
  ProformaStatus,
} from './proforma-invoice.schema';
import {
  ChangeProformaStatusDto,
  CreateProformaDto,
  ProformaItemDto,
  UpdateProformaDto,
} from './dto/proforma.dto';
import { TaxService } from '../tax/tax.service';
import { OfficialInvoicesService } from '../official-invoices/official-invoice.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class ProformaInvoicesService {
  constructor(
    @InjectModel(ProformaInvoice.name)
    private readonly proformaModel: Model<ProformaInvoiceDocument>,
    private readonly taxService: TaxService,
    private readonly officialInvoicesService: OfficialInvoicesService,
    private readonly auditService: AuditService,
  ) {}

  private async nextNumber() {
    const count = await this.proformaModel.countDocuments();
    const fy = (await this.taxService.getCurrentFiscalYear())?.code || new Date().getFullYear();
    return `PRF-${fy}-${String(count + 1).padStart(5, '0')}`;
  }

  private async buildItems(raw: ProformaItemDto[]) {
    const settings = await this.taxService.getSettings();
    const items: ProformaItem[] = [];
    let subtotal = 0;
    let discountTotal = 0;
    let vatTotal = 0;

    for (const row of raw) {
      const qty = Number(row.quantity || 0);
      const unitPrice = Number(row.unitPrice || 0);
      const discount = Number(row.discount || 0);
      const vatPercent =
        row.vatPercent !== undefined ? Number(row.vatPercent) : settings.vatEnabled ? settings.vatPercent : 0;
      const calc = this.taxService.calculate({
        amount: qty * unitPrice,
        discount,
        vatPercent,
        pricesIncludeVat: settings.pricesIncludeVat,
        vatEnabled: settings.vatEnabled,
      });
      items.push({
        product: row.product && Types.ObjectId.isValid(row.product) ? new Types.ObjectId(row.product) : undefined,
        productName: row.productName,
        quantity: qty,
        unit: row.unit || 'عدد',
        unitPrice,
        discount,
        vatPercent: calc.vatPercent,
        vatAmount: calc.vatAmount,
        lineTotal: calc.grandTotal,
      });
      subtotal += calc.taxableAmount + discount;
      discountTotal += discount;
      vatTotal += calc.vatAmount;
    }

    return { items, subtotal, discountTotal, vatTotal };
  }

  async create(dto: CreateProformaDto) {
    if (!dto.items?.length) throw new BadRequestException('حداقل یک قلم لازم است');
    const built = await this.buildItems(dto.items);
    const shippingCost = Number(dto.shippingCost || 0);
    const doc = await this.proformaModel.create({
      proformaNumber: await this.nextNumber(),
      date: dto.date ? new Date(dto.date) : new Date(),
      validUntil: dto.validUntil ? new Date(dto.validUntil) : undefined,
      status: ProformaStatus.DRAFT,
      customer: dto.customer && Types.ObjectId.isValid(dto.customer) ? new Types.ObjectId(dto.customer) : undefined,
      customerName: dto.customerName,
      customerPhone: dto.customerPhone,
      customerAddress: dto.customerAddress,
      customerNationalId: dto.customerNationalId,
      customerEconomicCode: dto.customerEconomicCode,
      items: built.items,
      subtotal: built.subtotal,
      discountTotal: built.discountTotal,
      vatTotal: built.vatTotal,
      shippingCost,
      finalAmount: built.subtotal - built.discountTotal + built.vatTotal + shippingCost,
      currency: dto.currency || 'IRR',
      notes: dto.notes,
    });
    await this.auditService.log({
      action: 'proforma.create',
      entityType: 'ProformaInvoice',
      entityId: String(doc._id),
      after: { proformaNumber: doc.proformaNumber },
    });
    return doc;
  }

  async findAll(status?: string) {
    const filter: Record<string, unknown> = { isDeleted: { $ne: true } };
    if (status) filter.status = status;
    return this.proformaModel.find(filter).sort({ date: -1 }).lean();
  }

  async findOne(id: string) {
    const doc = await this.proformaModel.findOne({ _id: id, isDeleted: { $ne: true } }).lean();
    if (!doc) throw new NotFoundException('پیش‌فاکتور یافت نشد');
    return doc;
  }

  async update(id: string, dto: UpdateProformaDto) {
    const doc = await this.proformaModel.findOne({ _id: id, isDeleted: { $ne: true } });
    if (!doc) throw new NotFoundException('پیش‌فاکتور یافت نشد');
    if (doc.status === ProformaStatus.CONVERTED) {
      throw new BadRequestException('پیش‌فاکتور تبدیل‌شده قابل ویرایش نیست');
    }

    if (dto.items) {
      const built = await this.buildItems(dto.items);
      doc.items = built.items;
      doc.subtotal = built.subtotal;
      doc.discountTotal = built.discountTotal;
      doc.vatTotal = built.vatTotal;
    }
    if (dto.customerName !== undefined) doc.customerName = dto.customerName;
    if (dto.customerPhone !== undefined) doc.customerPhone = dto.customerPhone;
    if (dto.customerAddress !== undefined) doc.customerAddress = dto.customerAddress;
    if (dto.customerNationalId !== undefined) doc.customerNationalId = dto.customerNationalId;
    if (dto.customerEconomicCode !== undefined) doc.customerEconomicCode = dto.customerEconomicCode;
    if (dto.date) doc.date = new Date(dto.date);
    if (dto.validUntil) doc.validUntil = new Date(dto.validUntil);
    if (dto.shippingCost !== undefined) doc.shippingCost = Number(dto.shippingCost);
    if (dto.notes !== undefined) doc.notes = dto.notes;
    if (dto.currency !== undefined) doc.currency = dto.currency;

    doc.finalAmount =
      doc.subtotal - doc.discountTotal + doc.vatTotal + Number(doc.shippingCost || 0);
    await doc.save();
    return doc;
  }

  async changeStatus(id: string, dto: ChangeProformaStatusDto) {
    const doc = await this.proformaModel.findOne({ _id: id, isDeleted: { $ne: true } });
    if (!doc) throw new NotFoundException('پیش‌فاکتور یافت نشد');
    if (doc.status === ProformaStatus.CONVERTED) {
      throw new BadRequestException('پیش‌فاکتور قبلاً تبدیل شده است');
    }
    doc.status = dto.status;
    await doc.save();
    return doc;
  }

  async convertToOfficial(id: string) {
    const doc = await this.proformaModel.findOne({ _id: id, isDeleted: { $ne: true } });
    if (!doc) throw new NotFoundException('پیش‌فاکتور یافت نشد');
    if (doc.status === ProformaStatus.CONVERTED) {
      throw new BadRequestException('قبلاً به فاکتور رسمی تبدیل شده است');
    }

    const official = await this.officialInvoicesService.create({
      customer: doc.customer ? String(doc.customer) : undefined,
      customerName: doc.customerName,
      customerPhone: doc.customerPhone,
      customerAddress: doc.customerAddress,
      customerNationalId: doc.customerNationalId,
      customerEconomicCode: doc.customerEconomicCode,
      shippingCost: doc.shippingCost,
      currency: doc.currency,
      notes: doc.notes ? `از پیش‌فاکتور ${doc.proformaNumber}\n${doc.notes}` : `از پیش‌فاکتور ${doc.proformaNumber}`,
      proformaId: String(doc._id),
      items: doc.items.map((i) => ({
        product: i.product ? String(i.product) : undefined,
        productName: i.productName,
        quantity: i.quantity,
        unit: i.unit,
        unitPrice: i.unitPrice,
        discount: i.discount,
        vatPercent: i.vatPercent,
      })),
    });

    doc.status = ProformaStatus.CONVERTED;
    doc.convertedOfficialInvoiceId = official._id as Types.ObjectId;
    await doc.save();

    await this.auditService.log({
      action: 'proforma.convert',
      entityType: 'ProformaInvoice',
      entityId: id,
      after: { officialInvoiceId: String(official._id), invoiceNumber: official.invoiceNumber },
    });

    return { proforma: doc, official };
  }

  async softDelete(id: string) {
    const doc = await this.proformaModel.findOne({ _id: id, isDeleted: { $ne: true } });
    if (!doc) throw new NotFoundException('پیش‌فاکتور یافت نشد');
    doc.isDeleted = true;
    doc.deletedAt = new Date();
    await doc.save();
    return { ok: true };
  }
}
