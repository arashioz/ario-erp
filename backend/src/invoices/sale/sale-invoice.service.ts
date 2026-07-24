import { Injectable, BadRequestException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  SaleInvoice,
  SaleInvoiceDocument,
  SaleItem,
  InvoicePaymentStatus,
} from './sale-invoice.schema';
import { CreateSaleInvoiceDto, UpdateSaleInvoiceDto } from './dto/create-sale-invoice.dto';
import { ProductsService } from '../../products/products.service';
import { CustomersService } from '../../customers/customers.service';
import { MarketersService } from '../../marketers/marketers.service';
import { FestivalsService } from '../../festivals/festivals.service';
import { AccountingService } from '../../accounting/accounting.service';
import {
  applyDiscount,
  calcUnitPrice,
  applyPackageDiscounts,
  collectPackageRules,
  PricingPlan,
  PricingCustomer,
} from '../../common/pricing.util';
import { roundTo1000 } from '../../common/money.util';
import { CustomerGradingService } from '../../customers/customer-grading.service';
import { buildSaleInvoicePdf } from './sale-invoice-pdf';

@Injectable()
export class SaleInvoicesService {
  constructor(
    @InjectModel(SaleInvoice.name) private saleInvoiceModel: Model<SaleInvoiceDocument>,
    private productsService: ProductsService,
    private customersService: CustomersService,
    private marketersService: MarketersService,
    private festivalsService: FestivalsService,
    private accountingService: AccountingService,
    private customerGradingService: CustomerGradingService,
  ) {}

  async create(createSaleInvoiceDto: CreateSaleInvoiceDto) {
    const {
      items,
      customer,
      saleType,
      paymentMethod,
      paymentStatus,
      paymentDueDate,
      payments,
      notes,
      marketer,
      ...rest
    } = createSaleInvoiceDto;

    if (!items || items.length === 0) {
      throw new BadRequestException('حداقل یک محصول باید وارد شود');
    }

    let customerId = customer;
    if (!customerId) {
      if (saleType !== 'retail') {
        throw new BadRequestException('مشتری برای فروش عمده/سوپرمارکتی الزامی است');
      }
      const walkIn = await this.customersService.ensureWalkInRetail();
      customerId = String(walkIn._id);
    }

    const customerDoc = await this.customersService.findOne(customerId);
    const customerType =
      String(customerDoc.customerType) === 'wholesale' ? 'wholesale' : 'retail';

    const activeFestivals = await this.festivalsService.getActiveAt(new Date(), customerType);
    const festival = (activeFestivals[0] as unknown as PricingPlan) || null;

    const pricingCustomer: PricingCustomer = {
      discountPercent: customerDoc.discountPercent,
      planWholesalePercentage: customerDoc.planWholesalePercentage,
      planRetailPercentage: customerDoc.planRetailPercentage,
      salesPlan: (customerDoc.salesPlan as unknown as PricingPlan) || null,
    };

    let marketerDoc = null;
    if (marketer) {
      marketerDoc = await this.marketersService.findOne(marketer);
    }

    const rawLines: Array<{
      productId: string;
      product: Awaited<ReturnType<ProductsService['findOne']>>;
      quantity: number;
      unitPrice: number;
      inputMode: 'kilo' | 'package';
      quantityKg?: number;
      packageCount?: number;
      weightPerPackage?: number;
    }> = [];

    for (const item of items) {
      const product = await this.productsService.findOne(item.productId);
      const wpp = Number(product.weightPerPackage) || 0;
      const inputMode: 'kilo' | 'package' =
        item.inputMode === 'kilo' ? 'kilo' : 'package';

      let packageCount = 0;
      let quantityKg = 0;

      if (wpp > 0) {
        if (inputMode === 'kilo') {
          quantityKg = Number(item.quantityKg ?? item.quantity) || 0;
          if (quantityKg <= 0) throw new BadRequestException(`مقدار کیلو نامعتبر: ${product.name}`);
          packageCount = Math.round((quantityKg / wpp) * 1000) / 1000;
        } else {
          packageCount = Number(item.packageCount ?? item.quantity) || 0;
          if (packageCount <= 0) throw new BadRequestException(`تعداد بسته نامعتبر: ${product.name}`);
          quantityKg = Math.round(packageCount * wpp * 1000) / 1000;
        }
      } else {
        packageCount = Number(item.quantity) || 0;
        quantityKg = undefined as unknown as number;
        if (packageCount <= 0) throw new BadRequestException(`تعداد نامعتبر: ${product.name}`);
      }

      // موجودی بر حسب بسته (یا واحد پایه)
      if (product.stock < packageCount) {
        throw new BadRequestException(
          `موجودی کافی نیست: ${product.name} (موجودی ${product.stock}، نیاز ${packageCount})`,
        );
      }

      let unitPrice = calcUnitPrice(product, saleType, pricingCustomer, festival);
      unitPrice = applyDiscount(unitPrice, customerDoc.discountPercent);

      rawLines.push({
        productId: String(product._id),
        product,
        quantity: packageCount,
        unitPrice,
        inputMode,
        quantityKg: wpp > 0 ? quantityKg : undefined,
        packageCount,
        weightPerPackage: wpp > 0 ? wpp : undefined,
      });
    }

    const packageRules = collectPackageRules(pricingCustomer, festival);
    const priced = applyPackageDiscounts(
      rawLines.map((l) => ({
        productId: l.productId,
        quantity: l.quantity,
        unitPrice: l.unitPrice,
      })),
      packageRules,
    );

    let totalAmount = 0;
    let totalQuantity = 0;
    let totalCost = 0;
    const processedItems: SaleItem[] = [];

    for (let i = 0; i < rawLines.length; i++) {
      const raw = rawLines[i];
      const pricedLine = priced[i];
      const unitPrice = pricedLine.unitPrice;
      const totalPrice = roundTo1000(raw.quantity * unitPrice);
      const unitCost = roundTo1000(Number(raw.product.purchasePrice) || 0);
      const lineCost = roundTo1000(unitCost * raw.quantity);

      totalAmount += totalPrice;
      totalQuantity += raw.quantity;
      totalCost += lineCost;

      processedItems.push({
        product: raw.product._id,
        productName: raw.product.name,
        quantity: raw.quantity,
        unitPrice,
        totalPrice,
        unitCost,
        totalCost: lineCost,
        inputMode: raw.inputMode,
        quantityKg: raw.quantityKg,
        packageCount: raw.packageCount,
        weightPerPackage: raw.weightPerPackage,
      });

      await this.productsService.updateStock(raw.productId, raw.quantity, 'subtract');
    }

    const profit = totalAmount - totalCost;
    const profitPercent = totalAmount > 0 ? Math.round((profit / totalAmount) * 1000) / 10 : 0;

    const pay = {
      cashAmount: Number(payments?.cashAmount) || 0,
      cardAmount: Number(payments?.cardAmount) || 0,
      checkAmount: Number(payments?.checkAmount) || 0,
      creditAmount: Number(payments?.creditAmount) || 0,
    };
    const paidSum = pay.cashAmount + pay.cardAmount + pay.checkAmount;
    const payTotal = paidSum + pay.creditAmount;

    // اگر پرداخت ترکیبی نیامده، از paymentMethod قدیمی بساز
    if (payTotal === 0 && !payments) {
      if (paymentMethod === 'credit') {
        pay.creditAmount = totalAmount;
      } else if (paymentMethod === 'card' || paymentMethod === 'pos') {
        pay.cardAmount = totalAmount;
      } else {
        pay.cashAmount = totalAmount;
      }
    } else if (pay.creditAmount === 0 && payTotal < totalAmount) {
      pay.creditAmount = totalAmount - paidSum;
    } else if (payTotal === 0) {
      pay.cashAmount = totalAmount;
    }

    let resolvedStatus: InvoicePaymentStatus;
    if (paymentStatus) {
      resolvedStatus = paymentStatus as InvoicePaymentStatus;
    } else if (pay.creditAmount > 0 && paidSum === 0) {
      resolvedStatus = InvoicePaymentStatus.UNPAID;
    } else if (pay.creditAmount > 0) {
      resolvedStatus = InvoicePaymentStatus.PARTIAL;
    } else {
      resolvedStatus = InvoicePaymentStatus.PAID;
    }

    const hasCredit = pay.creditAmount > 0;
    const resolvedDue =
      paymentDueDate
        ? new Date(paymentDueDate)
        : hasCredit
          ? (() => {
              const d = new Date();
              d.setDate(d.getDate() + 14);
              return d;
            })()
          : undefined;

    const dominantMethod =
      paymentMethod ||
      (pay.creditAmount >= Math.max(pay.cashAmount, pay.cardAmount, pay.checkAmount)
        ? 'credit'
        : pay.cardAmount >= pay.cashAmount && pay.cardAmount >= pay.checkAmount
          ? 'card'
          : pay.checkAmount >= pay.cashAmount
            ? 'check'
            : 'cash');

    const invoice = new this.saleInvoiceModel({
      ...rest,
      customer: customerId,
      saleType,
      items: processedItems,
      totalAmount,
      totalQuantity,
      totalCost,
      profit,
      profitPercent,
      payments: pay,
      paymentMethod: dominantMethod,
      paymentStatus: resolvedStatus,
      paymentDueDate: resolvedDue,
      paidAt: resolvedStatus === InvoicePaymentStatus.PAID ? new Date() : undefined,
      notes,
      marketer: marketerDoc?._id,
    });

    const saved = await invoice.save();

    try {
      await this.accountingService.postSaleInvoice({
        invoiceId: String(saved._id),
        invoiceNumber: saved.invoiceNumber,
        totalAmount: saved.totalAmount,
        totalCost: saved.totalCost || 0,
        customerId: String(customerId),
        payments: pay,
        date: saved.date,
      });
    } catch (err) {
      console.error('accounting postSaleInvoice failed', err);
    }

    this.customerGradingService.recalculateCustomer(String(customerId)).catch(() => undefined);

    return saved;
  }

  async findAll(search?: string, saleType?: string, marketerId?: string) {
    const query: Record<string, unknown> = {};

    if (search) {
      query.$or = [{ invoiceNumber: { $regex: search, $options: 'i' } }];
    }

    if (saleType) {
      query.saleType = saleType;
    }

    if (marketerId && Types.ObjectId.isValid(marketerId)) {
      query.marketer = new Types.ObjectId(marketerId);
    }

    return this.saleInvoiceModel
      .find(query)
      .populate('customer', 'name phone customerType discountPercent address')
      .populate('marketer', 'name phone')
      .sort({ date: -1 })
      .exec();
  }

  async findOne(id: string) {
    const invoice = await this.saleInvoiceModel
      .findById(id)
      .populate('customer', 'name phone address customerType discountPercent')
      .populate('marketer', 'name phone')
      .exec();
    if (!invoice) throw new NotFoundException('فاکتور فروش یافت نشد');
    return invoice;
  }

  async update(id: string, dto: UpdateSaleInvoiceDto) {
    const invoice = await this.saleInvoiceModel.findById(id).exec();
    if (!invoice) throw new NotFoundException('فاکتور فروش یافت نشد');

    if (dto.paymentMethod !== undefined) invoice.paymentMethod = dto.paymentMethod;
    if (dto.payments) {
      invoice.payments = {
        cashAmount: Number(dto.payments.cashAmount) || 0,
        cardAmount: Number(dto.payments.cardAmount) || 0,
        checkAmount: Number(dto.payments.checkAmount) || 0,
        creditAmount: Number(dto.payments.creditAmount) || 0,
      };
    }
    if (dto.paymentStatus !== undefined) {
      invoice.paymentStatus = dto.paymentStatus as InvoicePaymentStatus;
      if (dto.paymentStatus === 'paid' && !dto.paidAt) {
        invoice.paidAt = new Date();
      }
    }
    if (dto.paymentDueDate !== undefined) {
      invoice.paymentDueDate = dto.paymentDueDate ? new Date(dto.paymentDueDate) : undefined;
    }
    if (dto.paidAt !== undefined) {
      invoice.paidAt = dto.paidAt ? new Date(dto.paidAt) : undefined;
    }
    if (dto.notes !== undefined) invoice.notes = dto.notes;

    return invoice.save();
  }

  /** فاکتورهای نسیه باز — همه موارد تا تسویه (عقب‌افتاده + نزدیک) */
  async paymentReminders(days = 14) {
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const until = new Date(startOfDay);
    until.setDate(until.getDate() + days);
    until.setHours(23, 59, 59, 999);

    const populate = [
      { path: 'customer', select: 'name phone address' },
      { path: 'marketer', select: 'name phone' },
    ];

    const open = {
      paymentStatus: { $in: [InvoicePaymentStatus.UNPAID, InvoicePaymentStatus.PARTIAL] },
      paymentDueDate: { $exists: true, $ne: null },
    };

    const upcoming = await this.saleInvoiceModel
      .find({
        ...open,
        paymentDueDate: { $gte: startOfDay, $lte: until },
      })
      .populate(populate)
      .sort({ paymentDueDate: 1 })
      .exec();

    const overdue = await this.saleInvoiceModel
      .find({
        ...open,
        paymentDueDate: { $lt: startOfDay },
      })
      .populate(populate)
      .sort({ paymentDueDate: 1 })
      .exec();

    return { upcoming, overdue, all: [...overdue, ...upcoming] };
  }

  async markPaid(id: string) {
    const invoice = await this.saleInvoiceModel.findById(id).exec();
    if (!invoice) throw new NotFoundException('فاکتور فروش یافت نشد');
    const total = Number(invoice.totalAmount) || 0;
    const pay = invoice.payments || {
      cashAmount: 0,
      cardAmount: 0,
      checkAmount: 0,
      creditAmount: 0,
    };
    const already =
      (Number(pay.cashAmount) || 0) +
      (Number(pay.cardAmount) || 0) +
      (Number(pay.checkAmount) || 0);
    const creditLeft = Math.max(0, total - already);
    invoice.payments = {
      cashAmount: Number(pay.cashAmount) || 0,
      cardAmount: (Number(pay.cardAmount) || 0) + creditLeft,
      checkAmount: Number(pay.checkAmount) || 0,
      creditAmount: 0,
    };
    invoice.paymentStatus = InvoicePaymentStatus.PAID;
    invoice.paidAt = new Date();
    invoice.paymentMethod = 'card';
    return invoice.save();
  }

  async generatePdf(id: string): Promise<{ buffer: Buffer; filename: string }> {
    const invoice = await this.findOne(id);
    const plain = invoice.toObject() as Parameters<typeof buildSaleInvoicePdf>[0];
    const buffer = await buildSaleInvoicePdf(plain);
    return { buffer, filename: `${invoice.invoiceNumber}.pdf` };
  }

  async remove(id: string, password?: string) {
    const expected = process.env.ADMIN_DELETE_PASSWORD || 'ario-delete-2026';
    if (!password || password !== expected) {
      throw new ForbiddenException('رمز حذف نادرست است');
    }

    const invoice = await this.saleInvoiceModel.findById(id).exec();
    if (!invoice) throw new NotFoundException('فاکتور فروش یافت نشد');

    for (const item of invoice.items || []) {
      await this.productsService.updateStock(String(item.product), item.quantity, 'add');
    }

    try {
      await this.accountingService.reverseByRef(
        'sale_invoice',
        String(invoice._id),
        `برگشت فاکتور فروش ${invoice.invoiceNumber}`,
      );
    } catch (err) {
      console.error('accounting reverse sale failed', err);
    }

    await invoice.deleteOne();
    return { success: true, invoiceNumber: invoice.invoiceNumber };
  }
}
