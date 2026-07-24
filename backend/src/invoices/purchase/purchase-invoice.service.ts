import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PurchaseInvoice, PurchaseInvoiceDocument, PurchaseItem } from './purchase-invoice.schema';
import { CreatePurchaseInvoiceDto } from './dto/create-purchase-invoice.dto';
import { UpdatePurchaseInvoiceDto } from './dto/update-purchase-invoice.dto';
import { ProductsService, PurchaseCostMode } from '../../products/products.service';
import { AccountingService } from '../../accounting/accounting.service';
import { AppSettingsService } from '../../app-settings/app-settings.service';
import { SuppliersService } from '../../suppliers/suppliers.service';
import { roundTo1000 } from '../../common/money.util';
import { Types } from 'mongoose';

@Injectable()
export class PurchaseInvoicesService {
  constructor(
    @InjectModel(PurchaseInvoice.name)
    private purchaseInvoiceModel: Model<PurchaseInvoiceDocument>,
    private productsService: ProductsService,
    private accountingService: AccountingService,
    private appSettingsService: AppSettingsService,
    private suppliersService: SuppliersService,
  ) {}

  async create(createPurchaseInvoiceDto: CreatePurchaseInvoiceDto) {
    const { items, costMode: invoiceCostMode, supplierId, supplier: supplierName, ...rest } =
      createPurchaseInvoiceDto;
    const defaultMode: PurchaseCostMode =
      invoiceCostMode === 'last' ? 'last' : 'weighted';

    if (!items || items.length === 0) {
      throw new BadRequestException('حداقل یک محصول باید وارد شود');
    }

    let resolvedSupplierId: Types.ObjectId | undefined;
    let resolvedSupplierName = supplierName?.trim() || '';
    if (supplierId && Types.ObjectId.isValid(supplierId)) {
      const sup = await this.suppliersService.findOne(supplierId);
      resolvedSupplierId = sup._id as Types.ObjectId;
      resolvedSupplierName = sup.name;
    } else if (resolvedSupplierName) {
      const sup = await this.suppliersService.findByName(resolvedSupplierName);
      if (sup) {
        resolvedSupplierId = sup._id as Types.ObjectId;
        resolvedSupplierName = sup.name;
      }
    }

    let totalAmount = 0;
    let totalQuantity = 0;
    const processedItems: PurchaseItem[] = [];

    for (const item of items) {
      const product = await this.productsService.findOne(item.productId);
      const quantity = Number(item.quantity);
      const unitPrice = roundTo1000(Number(item.unitPrice));
      if (quantity <= 0) throw new BadRequestException(`تعداد نامعتبر: ${product.name}`);
      if (unitPrice < 0) throw new BadRequestException(`قیمت نامعتبر: ${product.name}`);

      const totalPrice = roundTo1000(quantity * unitPrice);
      totalAmount += totalPrice;
      totalQuantity += quantity;

      processedItems.push({
        product: product._id,
        productName: product.name,
        quantity,
        unitPrice,
        totalPrice,
      });

      const mode: PurchaseCostMode =
        item.costMode === 'last' || item.costMode === 'weighted'
          ? item.costMode
          : defaultMode;

      await this.productsService.receivePurchase(
        item.productId,
        quantity,
        unitPrice,
        mode,
      );
    }

    const invoice = new this.purchaseInvoiceModel({
      ...rest,
      supplier: resolvedSupplierName || undefined,
      supplierId: resolvedSupplierId,
      items: processedItems,
      totalAmount: roundTo1000(totalAmount),
      totalQuantity,
      paidAmount: 0,
      paymentStatus: 'unpaid',
      isApplied: true,
    });

    const saved = await invoice.save();

    try {
      await this.accountingService.postPurchaseInvoice({
        invoiceId: String(saved._id),
        invoiceNumber: saved.invoiceNumber,
        totalAmount: saved.totalAmount,
        supplier: saved.supplier,
        date: saved.date,
      });
    } catch (err) {
      // فاکتور و موجودی ثبت شده؛ خطا در حسابداری نباید آن را برگرداند
      console.error('accounting postPurchaseInvoice failed', err);
    }

    return saved;
  }

  async findAll(search?: string) {
    const query = search
      ? {
          $or: [
            { invoiceNumber: { $regex: search, $options: 'i' } },
            { supplier: { $regex: search, $options: 'i' } },
          ],
        }
      : {};
    return this.purchaseInvoiceModel.find(query).sort({ date: -1 }).exec();
  }

  async findOne(id: string) {
    const invoice = await this.purchaseInvoiceModel.findById(id).exec();
    if (!invoice) throw new NotFoundException('فاکتور خرید یافت نشد');
    return invoice;
  }

  async update(id: string, dto: UpdatePurchaseInvoiceDto) {
    await this.appSettingsService.assertPassword('editPurchase', dto.password);

    const invoice = await this.purchaseInvoiceModel.findById(id).exec();
    if (!invoice) throw new NotFoundException('فاکتور خرید یافت نشد');

    const itemsChanged = Array.isArray(dto.items) && dto.items.length > 0;

    if (itemsChanged) {
      for (const item of invoice.items || []) {
        try {
          await this.productsService.updateStock(String(item.product), item.quantity, 'subtract');
        } catch {
          throw new BadRequestException(
            `موجودی کافی برای برگشت ویرایش نیست: ${item.productName}`,
          );
        }
      }

      try {
        await this.accountingService.reverseByRef(
          'purchase_invoice',
          String(invoice._id),
          `ویرایش فاکتور خرید ${invoice.invoiceNumber}`,
        );
      } catch (err) {
        console.error('accounting reverse purchase edit failed', err);
      }

      const defaultMode: PurchaseCostMode =
        dto.costMode === 'last' ? 'last' : 'weighted';
      let totalAmount = 0;
      let totalQuantity = 0;
      const processedItems: PurchaseItem[] = [];

      for (const item of dto.items!) {
        const product = await this.productsService.findOne(item.productId);
        const quantity = Number(item.quantity);
        const unitPrice = Number(item.unitPrice);
        if (quantity <= 0) throw new BadRequestException(`تعداد نامعتبر: ${product.name}`);
        if (unitPrice < 0) throw new BadRequestException(`قیمت نامعتبر: ${product.name}`);

        const totalPrice = quantity * unitPrice;
        totalAmount += totalPrice;
        totalQuantity += quantity;

        processedItems.push({
          product: product._id,
          productName: product.name,
          quantity,
          unitPrice,
          totalPrice,
        });

        const mode: PurchaseCostMode =
          item.costMode === 'last' || item.costMode === 'weighted'
            ? item.costMode
            : defaultMode;

        await this.productsService.receivePurchase(
          item.productId,
          quantity,
          unitPrice,
          mode,
        );
      }

      invoice.items = processedItems;
      invoice.totalAmount = totalAmount;
      invoice.totalQuantity = totalQuantity;
    }

    if (dto.supplier !== undefined) invoice.supplier = dto.supplier;
    if (dto.date) invoice.date = new Date(dto.date);

    const saved = await invoice.save();

    if (itemsChanged) {
      try {
        await this.accountingService.postPurchaseInvoice({
          invoiceId: String(saved._id),
          invoiceNumber: saved.invoiceNumber,
          totalAmount: saved.totalAmount,
          supplier: saved.supplier,
          date: saved.date,
        });
      } catch (err) {
        console.error('accounting postPurchaseInvoice edit failed', err);
      }
    }

    return saved;
  }

  async remove(id: string, password?: string) {
    await this.appSettingsService.assertPassword('delete', password);
    const invoice = await this.purchaseInvoiceModel.findById(id).exec();
    if (!invoice) throw new NotFoundException('فاکتور خرید یافت نشد');

    for (const item of invoice.items || []) {
      try {
        await this.productsService.updateStock(String(item.product), item.quantity, 'subtract');
      } catch {
        throw new BadRequestException(
          `موجودی کافی برای برگشت از انبار نیست: ${item.productName}`,
        );
      }
    }

    try {
      await this.accountingService.reverseByRef(
        'purchase_invoice',
        String(invoice._id),
        `برگشت فاکتور خرید ${invoice.invoiceNumber}`,
      );
    } catch (err) {
      console.error('accounting reverse purchase failed', err);
    }

    await invoice.deleteOne();
    return { success: true, invoiceNumber: invoice.invoiceNumber };
  }
}
