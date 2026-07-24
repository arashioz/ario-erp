import { Injectable, BadRequestException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  Order,
  OrderDocument,
  OrderItem,
  OrderType,
  OrderStatus,
  PaymentStatus,
} from './order.schema';
import { CreateOrderDto, UpdateOrderDto } from './dto/create-order.dto';
import { ProductsService } from '../products/products.service';
import { CustomersService } from '../customers/customers.service';
import { SaleInvoice, SaleInvoiceDocument, SaleType, InvoicePaymentStatus } from '../invoices/sale/sale-invoice.schema';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { MarketersService } from '../marketers/marketers.service';
import { applyDiscount, calcUnitPrice } from '../common/pricing.util';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    @InjectModel(SaleInvoice.name) private saleInvoiceModel: Model<SaleInvoiceDocument>,
    private productsService: ProductsService,
    private customersService: CustomersService,
    private marketersService: MarketersService,
    @InjectConnection() private connection: Connection,
  ) {}

  async create(createOrderDto: CreateOrderDto) {
    const {
      items,
      customerPhone,
      customerName,
      type,
      address,
      city,
      notes,
      marketer,
      source,
      paymentDueDate,
      paymentMethod,
    } = createOrderDto;

    if (!items || items.length === 0) {
      throw new BadRequestException('حداقل یک محصول باید انتخاب شود');
    }

    if (!customerPhone?.trim()) {
      throw new BadRequestException('شماره تماس الزامی است');
    }

    const isStorefront = source === 'storefront';

    // قوانین وزن صفحه اصلی: خرد < ۱ تن · عمده ≥ ۲ تن · بین ۱–۲ تن مجاز نیست
    if (isStorefront) {
      let totalKg = 0;
      let hasWeight = false;
      for (const item of items) {
        const product = await this.productsService.findOne(item.productId);
        const wpp = Number(product.weightPerPackage) || 0;
        if (wpp > 0) {
          hasWeight = true;
          totalKg += item.quantity * wpp;
        }
      }
      if (hasWeight) {
        if (totalKg >= 1000 && totalKg < 2000) {
          throw new BadRequestException(
            `وزن سفارش بین ۱ تا ۲ تن است (${Math.round(totalKg)} کیلو). خرد زیر ۱ تن و عمده از ۲ تن به بالاست.`,
          );
        }
        if (type === 'wholesale' && totalKg < 2000) {
          throw new BadRequestException(
            `برای خرید عمده حداقل ۲ تن (۲۰۰۰ کیلو) لازم است. وزن فعلی: ${Math.round(totalKg)} کیلو`,
          );
        }
        if (type === 'retail' && totalKg >= 1000) {
          throw new BadRequestException(
            `خرید خرد باید کمتر از ۱ تن (۱۰۰۰ کیلو) باشد. وزن فعلی: ${Math.round(totalKg)} کیلو`,
          );
        }
      }
    }

    let customer = await this.customersService.findByPhone(customerPhone);
    if (!customer) {
      customer = await this.customersService.create({
        name: customerName || customerPhone,
        phone: customerPhone,
        address: city || address,
        customerType: type === 'wholesale' ? 'wholesale' : 'retail',
      });
    }

    let marketerDoc = null;
    if (marketer) {
      marketerDoc = await this.marketersService.findOne(marketer);
    }

    const orderItems: OrderItem[] = [];
    let totalAmount = 0;
    let totalQuantity = 0;
    let totalCost = 0;
    const costByProduct = new Map<string, number>();

    for (const item of items) {
      const product = await this.productsService.findOne(item.productId);

      if (!isStorefront && product.stock < item.quantity) {
        throw new BadRequestException(`موجودی کافی نیست: ${product.name}`);
      }

      let unitPrice = calcUnitPrice(product, type, customer);
      unitPrice = applyDiscount(unitPrice, customer.discountPercent);
      const totalPrice = item.quantity * unitPrice;
      const unitCost = Number(product.purchasePrice) || 0;

      orderItems.push({
        product: product._id,
        productName: product.name,
        quantity: item.quantity,
        unitPrice,
        totalPrice,
      });
      costByProduct.set(String(product._id), unitCost);

      totalAmount += totalPrice;
      totalQuantity += item.quantity;
      totalCost += unitCost * item.quantity;
    }

    // فروشگاه عمومی: فقط درخواست — بدون کسر انبار و فاکتور
    if (isStorefront) {
      const order = new this.orderModel({
        orderNumber: `WEB-${Date.now()}`,
        customerPhone,
        customerName: customerName || customer.name,
        customer: customer._id,
        type: type === 'wholesale' ? OrderType.WHOLESALE : OrderType.RETAIL,
        items: orderItems,
        totalAmount,
        totalQuantity,
        status: OrderStatus.PENDING,
        address,
        city,
        notes,
        source: 'storefront',
        paymentStatus: PaymentStatus.UNPAID,
        paymentDueDate: paymentDueDate ? new Date(paymentDueDate) : undefined,
        paymentMethod,
        isConvertedToInvoice: false,
      });
      return order.save();
    }

    const session = await this.connection.startSession();
    session.startTransaction();

    try {
      for (const item of items) {
        await this.productsService.updateStock(item.productId, item.quantity, 'subtract');
      }

      const orderNumber = `ORD-${Date.now()}`;
      const order = new this.orderModel({
        orderNumber,
        customerPhone,
        customerName: customer.name,
        customer: customer._id,
        type: type === 'wholesale' ? OrderType.WHOLESALE : OrderType.RETAIL,
        items: orderItems,
        totalAmount,
        totalQuantity,
        status: OrderStatus.PENDING,
        address,
        city,
        notes,
        marketer: marketerDoc?._id,
        source: 'admin',
        paymentStatus: PaymentStatus.UNPAID,
        paymentDueDate: paymentDueDate ? new Date(paymentDueDate) : undefined,
        paymentMethod: paymentMethod || 'pos',
      });

      const savedOrder = await order.save({ session });

      const invoiceItems = orderItems.map((item) => {
        const unitCost = costByProduct.get(String(item.product)) || 0;
        return {
          product: item.product,
          productName: item.productName,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          totalPrice: item.totalPrice,
          unitCost,
          totalCost: unitCost * item.quantity,
        };
      });
      const profit = totalAmount - totalCost;
      const profitPercent = totalAmount > 0 ? Math.round((profit / totalAmount) * 1000) / 10 : 0;

      const saleInvoice = new this.saleInvoiceModel({
        invoiceNumber: `SAL-${Date.now()}`,
        customer: customer._id,
        saleType: type === 'wholesale' ? SaleType.WHOLESALE : SaleType.RETAIL,
        items: invoiceItems,
        totalAmount,
        totalQuantity,
        totalCost,
        profit,
        profitPercent,
        paymentMethod: paymentMethod || 'pos',
        paymentStatus: InvoicePaymentStatus.UNPAID,
        notes,
        marketer: marketerDoc?._id,
        order: savedOrder._id,
      });

      const savedInvoice = await saleInvoice.save({ session });
      savedOrder.isConvertedToInvoice = true;
      savedOrder.saleInvoice = savedInvoice._id;
      await savedOrder.save({ session });

      await session.commitTransaction();
      session.endSession();
      return savedOrder;
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      throw error;
    }
  }

  /** تبدیل سفارش سایت به فاکتور فروش + کسر موجودی */
  async convertToInvoice(id: string) {
    const order = await this.orderModel.findById(id).exec();
    if (!order) throw new NotFoundException('سفارش یافت نشد');
    if (order.isConvertedToInvoice && order.saleInvoice) {
      throw new BadRequestException('این سفارش قبلاً به فاکتور تبدیل شده است');
    }
    if (order.status === OrderStatus.CANCELLED) {
      throw new BadRequestException('سفارش لغوشده قابل تبدیل نیست');
    }

    const session = await this.connection.startSession();
    session.startTransaction();
    try {
      let totalCost = 0;
      const invoiceItems = [];

      for (const item of order.items) {
        const product = await this.productsService.findOne(String(item.product));
        if (product.stock < item.quantity) {
          throw new BadRequestException(`موجودی کافی نیست: ${product.name}`);
        }
        await this.productsService.updateStock(String(product._id), item.quantity, 'subtract');
        const unitCost = Number(product.purchasePrice) || 0;
        totalCost += unitCost * item.quantity;
        invoiceItems.push({
          product: item.product,
          productName: item.productName,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          totalPrice: item.totalPrice,
          unitCost,
          totalCost: unitCost * item.quantity,
        });
      }

      const profit = order.totalAmount - totalCost;
      const profitPercent =
        order.totalAmount > 0 ? Math.round((profit / order.totalAmount) * 1000) / 10 : 0;

      const saleInvoice = new this.saleInvoiceModel({
        invoiceNumber: `SAL-${Date.now()}`,
        customer: order.customer,
        saleType: order.type === OrderType.WHOLESALE ? SaleType.WHOLESALE : SaleType.RETAIL,
        items: invoiceItems,
        totalAmount: order.totalAmount,
        totalQuantity: order.totalQuantity,
        totalCost,
        profit,
        profitPercent,
        paymentMethod: order.paymentMethod || 'cash',
        paymentStatus:
          (order.paymentStatus as unknown as InvoicePaymentStatus) || InvoicePaymentStatus.UNPAID,
        paymentDueDate: order.paymentDueDate,
        notes: order.notes,
        marketer: order.marketer,
        order: order._id,
      });

      const savedInvoice = await saleInvoice.save({ session });
      order.isConvertedToInvoice = true;
      order.saleInvoice = savedInvoice._id;
      if (order.status === OrderStatus.PENDING) {
        order.status = OrderStatus.CONFIRMED;
      }
      await order.save({ session });

      await session.commitTransaction();
      session.endSession();
      return { order, invoice: savedInvoice };
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      throw error;
    }
  }

  async findAll(search?: string, source?: string) {
    const query: any = {};
    if (search) {
      query.$or = [
        { orderNumber: { $regex: search, $options: 'i' } },
        { customerPhone: { $regex: search, $options: 'i' } },
        { customerName: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } },
      ];
    }
    if (source) query.source = source;
    return this.orderModel.find(query).sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string) {
    const order = await this.orderModel.findById(id).exec();
    if (!order) throw new NotFoundException('سفارش یافت نشد');
    return order;
  }

  async findByPhone(phone: string) {
    return this.orderModel.find({ customerPhone: phone }).sort({ createdAt: -1 }).exec();
  }

  async update(id: string, dto: UpdateOrderDto) {
    const payload: any = { ...dto };
    if (dto.paymentDueDate) payload.paymentDueDate = new Date(dto.paymentDueDate);
    if (dto.paidAt) payload.paidAt = new Date(dto.paidAt);
    if (dto.paymentStatus === 'paid' && !dto.paidAt) payload.paidAt = new Date();

    const order = await this.orderModel.findByIdAndUpdate(id, payload, { new: true }).exec();
    if (!order) throw new NotFoundException('سفارش یافت نشد');
    return order;
  }

  /** سفارش‌هایی که سررسید پرداخت نزدیک است */
  async paymentReminders(days = 7) {
    const now = new Date();
    const until = new Date();
    until.setDate(until.getDate() + days);

    const upcoming = await this.orderModel
      .find({
        paymentStatus: { $in: [PaymentStatus.UNPAID, PaymentStatus.PARTIAL] },
        paymentDueDate: { $gte: now, $lte: until },
      })
      .sort({ paymentDueDate: 1 })
      .exec();

    const overdue = await this.orderModel
      .find({
        paymentStatus: { $in: [PaymentStatus.UNPAID, PaymentStatus.PARTIAL] },
        paymentDueDate: { $lt: now },
      })
      .sort({ paymentDueDate: 1 })
      .exec();

    return { upcoming, overdue };
  }

  async remove(id: string, password?: string) {
    const expected = process.env.ADMIN_DELETE_PASSWORD || 'ario-delete-2026';
    if (!password || password !== expected) {
      throw new ForbiddenException('رمز حذف نادرست است');
    }

    const order = await this.orderModel.findById(id).exec();
    if (!order) throw new NotFoundException('سفارش یافت نشد');

    // اگر به فاکتور تبدیل شده، فقط سفارش را پاک می‌کنیم (فاکتور جداست)
    await order.deleteOne();
    return { success: true, orderNumber: order.orderNumber };
  }
}
