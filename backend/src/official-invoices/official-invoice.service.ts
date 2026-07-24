import {
  BadRequestException,
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  OfficialInvoice,
  OfficialInvoiceDocument,
  OfficialInvoiceItem,
  OfficialInvoiceStatus,
} from './official-invoice.schema';
import {
  ChangeOfficialStatusDto,
  CreateOfficialInvoiceDto,
  OfficialInvoiceItemDto,
  UpdateOfficialInvoiceDto,
} from './dto/official-invoice.dto';
import { TaxService } from '../tax/tax.service';
import { CompanyService } from '../company/company.service';
import { AccountingService } from '../accounting/accounting.service';
import { AuditService } from '../audit/audit.service';
import { buildOfficialInvoicePdf } from './official-invoice-pdf';

const EDITABLE: OfficialInvoiceStatus[] = [OfficialInvoiceStatus.DRAFT, OfficialInvoiceStatus.PENDING];

@Injectable()
export class OfficialInvoicesService {
  constructor(
    @InjectModel(OfficialInvoice.name)
    private readonly invoiceModel: Model<OfficialInvoiceDocument>,
    private readonly taxService: TaxService,
    private readonly companyService: CompanyService,
    private readonly accountingService: AccountingService,
    private readonly auditService: AuditService,
  ) {}

  private async nextSequential(fiscalYear: string) {
    const last = await this.invoiceModel
      .findOne({ fiscalYear, isDeleted: { $ne: true } })
      .sort({ sequentialNumber: -1 })
      .select('sequentialNumber')
      .lean();
    return (last?.sequentialNumber || 0) + 1;
  }

  private async buildItems(raw: OfficialInvoiceItemDto[]): Promise<{
    items: OfficialInvoiceItem[];
    subtotal: number;
    discountTotal: number;
    taxTotal: number;
    vatTotal: number;
  }> {
    const settings = await this.taxService.getSettings();
    const items: OfficialInvoiceItem[] = [];
    let subtotal = 0;
    let discountTotal = 0;
    let taxTotal = 0;
    let vatTotal = 0;

    for (const row of raw) {
      const qty = Number(row.quantity || 0);
      const unitPrice = Number(row.unitPrice || 0);
      const discount = Number(row.discount || 0);
      const lineGross = qty * unitPrice;
      const vatPercent =
        row.vatPercent !== undefined ? Number(row.vatPercent) : settings.vatEnabled ? settings.vatPercent : 0;
      const taxPercent = Number(row.taxPercent || 0);
      const calc = this.taxService.calculate({
        amount: lineGross,
        discount,
        vatPercent,
        otherTaxPercent: taxPercent,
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
        taxPercent,
        taxAmount: calc.otherTaxAmount,
        vatPercent: calc.vatPercent,
        vatAmount: calc.vatAmount,
        lineTotal: calc.grandTotal,
      });

      subtotal += calc.taxableAmount + discount;
      discountTotal += discount;
      taxTotal += calc.otherTaxAmount;
      vatTotal += calc.vatAmount;
    }

    return { items, subtotal, discountTotal, taxTotal, vatTotal };
  }

  async create(dto: CreateOfficialInvoiceDto, meta?: { actorId?: string; actorName?: string; ip?: string }) {
    if (!dto.items?.length) throw new BadRequestException('حداقل یک قلم کالا لازم است');

    const company = await this.companyService.get();
    const fiscal = await this.taxService.getCurrentFiscalYear();
    const fiscalYear = fiscal?.code || String(new Date().getFullYear());
    const sequentialNumber = await this.nextSequential(fiscalYear);
    const invoiceNumber = `OFF-${fiscalYear}-${String(sequentialNumber).padStart(5, '0')}`;

    const built = await this.buildItems(dto.items);
    const shippingCost = Number(dto.shippingCost || 0);
    const finalAmount = built.subtotal - built.discountTotal + built.taxTotal + built.vatTotal + shippingCost;

    const doc = await this.invoiceModel.create({
      invoiceNumber,
      sequentialNumber,
      fiscalYear,
      invoiceDate: dto.invoiceDate ? new Date(dto.invoiceDate) : new Date(),
      dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
      status: OfficialInvoiceStatus.DRAFT,
      customer: dto.customer && Types.ObjectId.isValid(dto.customer) ? new Types.ObjectId(dto.customer) : undefined,
      customerName: dto.customerName,
      customerNationalId: dto.customerNationalId,
      customerEconomicCode: dto.customerEconomicCode,
      customerPostalCode: dto.customerPostalCode,
      customerAddress: dto.customerAddress,
      customerPhone: dto.customerPhone,
      companyName: company.name,
      companyNationalId: company.nationalId,
      companyEconomicCode: company.economicCode,
      companyPostalCode: company.postalCode,
      companyAddress: company.address,
      companyPhone: company.phone,
      items: built.items,
      subtotal: built.subtotal,
      discountTotal: built.discountTotal,
      taxTotal: built.taxTotal,
      vatTotal: built.vatTotal,
      shippingCost,
      finalAmount,
      currency: dto.currency || company.defaultCurrency || 'IRR',
      notes: dto.notes,
      attachments: dto.attachments || [],
      proformaId:
        dto.proformaId && Types.ObjectId.isValid(dto.proformaId)
          ? new Types.ObjectId(dto.proformaId)
          : undefined,
      saleInvoiceId:
        dto.saleInvoiceId && Types.ObjectId.isValid(dto.saleInvoiceId)
          ? new Types.ObjectId(dto.saleInvoiceId)
          : undefined,
      qrPayload: invoiceNumber,
      createdBy: meta?.actorId && Types.ObjectId.isValid(meta.actorId) ? new Types.ObjectId(meta.actorId) : undefined,
    });

    await this.auditService.log({
      action: 'official_invoice.create',
      entityType: 'OfficialInvoice',
      entityId: String(doc._id),
      actorId: meta?.actorId,
      actorName: meta?.actorName,
      ipAddress: meta?.ip,
      after: { invoiceNumber, finalAmount },
    });

    return doc;
  }

  async findAll(query: { status?: string; search?: string; fiscalYear?: string }) {
    const filter: Record<string, unknown> = { isDeleted: { $ne: true } };
    if (query.status) filter.status = query.status;
    if (query.fiscalYear) filter.fiscalYear = query.fiscalYear;
    if (query.search) {
      filter.$or = [
        { invoiceNumber: { $regex: query.search, $options: 'i' } },
        { customerName: { $regex: query.search, $options: 'i' } },
        { customerNationalId: { $regex: query.search, $options: 'i' } },
      ];
    }
    return this.invoiceModel.find(filter).sort({ invoiceDate: -1, sequentialNumber: -1 }).lean();
  }

  async findOne(id: string) {
    const doc = await this.invoiceModel.findOne({ _id: id, isDeleted: { $ne: true } }).lean();
    if (!doc) throw new NotFoundException('فاکتور رسمی یافت نشد');
    return doc;
  }

  async update(id: string, dto: UpdateOfficialInvoiceDto, meta?: { actorId?: string; actorName?: string; ip?: string }) {
    const doc = await this.invoiceModel.findOne({ _id: id, isDeleted: { $ne: true } });
    if (!doc) throw new NotFoundException('فاکتور رسمی یافت نشد');
    if (!EDITABLE.includes(doc.status)) {
      throw new BadRequestException('فقط پیش‌نویس / در انتظار قابل ویرایش است');
    }

    const before = doc.toObject();

    if (dto.items) {
      const built = await this.buildItems(dto.items);
      doc.items = built.items;
      doc.subtotal = built.subtotal;
      doc.discountTotal = built.discountTotal;
      doc.taxTotal = built.taxTotal;
      doc.vatTotal = built.vatTotal;
    }

    if (dto.customerName !== undefined) doc.customerName = dto.customerName;
    if (dto.customerNationalId !== undefined) doc.customerNationalId = dto.customerNationalId;
    if (dto.customerEconomicCode !== undefined) doc.customerEconomicCode = dto.customerEconomicCode;
    if (dto.customerPostalCode !== undefined) doc.customerPostalCode = dto.customerPostalCode;
    if (dto.customerAddress !== undefined) doc.customerAddress = dto.customerAddress;
    if (dto.customerPhone !== undefined) doc.customerPhone = dto.customerPhone;
    if (dto.customer !== undefined) {
      doc.customer =
        dto.customer && Types.ObjectId.isValid(dto.customer) ? new Types.ObjectId(dto.customer) : undefined;
    }
    if (dto.invoiceDate) doc.invoiceDate = new Date(dto.invoiceDate);
    if (dto.dueDate) doc.dueDate = new Date(dto.dueDate);
    if (dto.shippingCost !== undefined) doc.shippingCost = Number(dto.shippingCost);
    if (dto.currency !== undefined) doc.currency = dto.currency;
    if (dto.notes !== undefined) doc.notes = dto.notes;
    if (dto.attachments !== undefined) doc.attachments = dto.attachments;

    doc.finalAmount =
      doc.subtotal - doc.discountTotal + doc.taxTotal + doc.vatTotal + Number(doc.shippingCost || 0);

    await doc.save();

    await this.auditService.log({
      action: 'official_invoice.update',
      entityType: 'OfficialInvoice',
      entityId: id,
      actorId: meta?.actorId,
      actorName: meta?.actorName,
      ipAddress: meta?.ip,
      before: { status: before.status, finalAmount: before.finalAmount },
      after: { status: doc.status, finalAmount: doc.finalAmount },
    });

    return doc;
  }

  async changeStatus(
    id: string,
    dto: ChangeOfficialStatusDto,
    meta?: { actorId?: string; actorName?: string; ip?: string },
  ) {
    const doc = await this.invoiceModel.findOne({ _id: id, isDeleted: { $ne: true } });
    if (!doc) throw new NotFoundException('فاکتور رسمی یافت نشد');

    const from = doc.status;
    const to = dto.status;

    const allowed: Record<OfficialInvoiceStatus, OfficialInvoiceStatus[]> = {
      [OfficialInvoiceStatus.DRAFT]: [
        OfficialInvoiceStatus.ISSUED,
        OfficialInvoiceStatus.PENDING,
        OfficialInvoiceStatus.CANCELLED,
      ],
      [OfficialInvoiceStatus.PENDING]: [
        OfficialInvoiceStatus.ISSUED,
        OfficialInvoiceStatus.CANCELLED,
        OfficialInvoiceStatus.DRAFT,
      ],
      [OfficialInvoiceStatus.ISSUED]: [
        OfficialInvoiceStatus.PAID,
        OfficialInvoiceStatus.RETURNED,
        OfficialInvoiceStatus.CANCELLED,
        OfficialInvoiceStatus.ARCHIVED,
      ],
      [OfficialInvoiceStatus.PAID]: [OfficialInvoiceStatus.RETURNED, OfficialInvoiceStatus.ARCHIVED],
      [OfficialInvoiceStatus.CANCELLED]: [OfficialInvoiceStatus.ARCHIVED],
      [OfficialInvoiceStatus.RETURNED]: [OfficialInvoiceStatus.ARCHIVED],
      [OfficialInvoiceStatus.ARCHIVED]: [],
    };

    if (!allowed[from]?.includes(to)) {
      throw new BadRequestException(`تغییر وضعیت از ${from} به ${to} مجاز نیست`);
    }

    doc.status = to;
    if (to === OfficialInvoiceStatus.ISSUED) {
      doc.issuedAt = new Date();
      if (meta?.actorId && Types.ObjectId.isValid(meta.actorId)) {
        doc.issuedBy = new Types.ObjectId(meta.actorId);
      }
      if (!doc.accountingPosted) {
        try {
          await this.accountingService.postOfficialInvoice({
            invoiceId: String(doc._id),
            invoiceNumber: doc.invoiceNumber,
            finalAmount: doc.finalAmount,
            vatAmount: doc.vatTotal,
            taxAmount: doc.taxTotal,
            shippingCost: doc.shippingCost,
            customerName: doc.customerName,
            date: doc.invoiceDate,
          });
          doc.accountingPosted = true;
        } catch (e) {
          // Keep issued even if GL fails — log via audit
          await this.auditService.log({
            action: 'official_invoice.gl_failed',
            entityType: 'OfficialInvoice',
            entityId: id,
            meta: { error: e instanceof Error ? e.message : String(e) },
          });
        }
      }
    }
    if (to === OfficialInvoiceStatus.CANCELLED) {
      doc.cancelledAt = new Date();
      if (meta?.actorId && Types.ObjectId.isValid(meta.actorId)) {
        doc.cancelledBy = new Types.ObjectId(meta.actorId);
      }
      if (doc.accountingPosted) {
        await this.accountingService.reverseByRef('official_invoice', String(doc._id), 'لغو فاکتور رسمی');
        doc.accountingPosted = false;
      }
    }
    if (to === OfficialInvoiceStatus.RETURNED && doc.accountingPosted) {
      await this.accountingService.reverseByRef('official_invoice', String(doc._id), 'برگشت از فروش رسمی');
      doc.accountingPosted = false;
    }

    await doc.save();

    await this.auditService.log({
      action: 'official_invoice.status',
      entityType: 'OfficialInvoice',
      entityId: id,
      actorId: meta?.actorId,
      actorName: meta?.actorName,
      ipAddress: meta?.ip,
      before: { status: from },
      after: { status: to, reason: dto.reason },
    });

    return doc;
  }

  async softDelete(id: string, password?: string, meta?: { actorId?: string; actorName?: string; ip?: string }) {
    const expected = process.env.ADMIN_DELETE_PASSWORD || 'ario-delete-2026';
    if (password !== expected) throw new ForbiddenException('رمز حذف نادرست است');

    const doc = await this.invoiceModel.findOne({ _id: id, isDeleted: { $ne: true } });
    if (!doc) throw new NotFoundException('فاکتور رسمی یافت نشد');
    if (doc.status === OfficialInvoiceStatus.ISSUED || doc.status === OfficialInvoiceStatus.PAID) {
      throw new BadRequestException('فاکتور صادر/پرداخت‌شده را ابتدا لغو یا آرشیو کنید');
    }

    doc.isDeleted = true;
    doc.deletedAt = new Date();
    await doc.save();

    await this.auditService.log({
      action: 'official_invoice.delete',
      entityType: 'OfficialInvoice',
      entityId: id,
      actorId: meta?.actorId,
      actorName: meta?.actorName,
      ipAddress: meta?.ip,
    });

    return { ok: true };
  }

  async taxReport(from?: Date, to?: Date) {
    const filter: Record<string, unknown> = {
      isDeleted: { $ne: true },
      status: { $in: [OfficialInvoiceStatus.ISSUED, OfficialInvoiceStatus.PAID, OfficialInvoiceStatus.ARCHIVED] },
    };
    if (from || to) {
      filter.invoiceDate = {};
      if (from) (filter.invoiceDate as Record<string, Date>).$gte = from;
      if (to) (filter.invoiceDate as Record<string, Date>).$lte = to;
    }

    const rows = await this.invoiceModel.find(filter).lean();
    const summary = rows.reduce(
      (acc, r) => {
        acc.count += 1;
        acc.subtotal += r.subtotal || 0;
        acc.vatTotal += r.vatTotal || 0;
        acc.taxTotal += r.taxTotal || 0;
        acc.finalAmount += r.finalAmount || 0;
        return acc;
      },
      { count: 0, subtotal: 0, vatTotal: 0, taxTotal: 0, finalAmount: 0 },
    );

    return { summary, invoices: rows };
  }

  async generatePdf(id: string) {
    const invoice = await this.findOne(id);
    const company = await this.companyService.get();
    const buffer = await buildOfficialInvoicePdf(invoice as never, company as never);
    return { buffer, filename: `${invoice.invoiceNumber}.pdf` };
  }
}
