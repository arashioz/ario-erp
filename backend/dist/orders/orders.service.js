"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const order_schema_1 = require("./order.schema");
const products_service_1 = require("../products/products.service");
const customers_service_1 = require("../customers/customers.service");
const sale_invoice_schema_1 = require("../invoices/sale/sale-invoice.schema");
const mongoose_3 = require("@nestjs/mongoose");
const mongoose_4 = require("mongoose");
const marketers_service_1 = require("../marketers/marketers.service");
const pricing_util_1 = require("../common/pricing.util");
let OrdersService = class OrdersService {
    orderModel;
    saleInvoiceModel;
    productsService;
    customersService;
    marketersService;
    connection;
    constructor(orderModel, saleInvoiceModel, productsService, customersService, marketersService, connection) {
        this.orderModel = orderModel;
        this.saleInvoiceModel = saleInvoiceModel;
        this.productsService = productsService;
        this.customersService = customersService;
        this.marketersService = marketersService;
        this.connection = connection;
    }
    async create(createOrderDto) {
        const { items, customerPhone, customerName, type, address, city, notes, marketer, source, paymentDueDate, paymentMethod, } = createOrderDto;
        if (!items || items.length === 0) {
            throw new common_1.BadRequestException('حداقل یک محصول باید انتخاب شود');
        }
        if (!customerPhone?.trim()) {
            throw new common_1.BadRequestException('شماره تماس الزامی است');
        }
        const isStorefront = source === 'storefront';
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
                    throw new common_1.BadRequestException(`وزن سفارش بین ۱ تا ۲ تن است (${Math.round(totalKg)} کیلو). خرد زیر ۱ تن و عمده از ۲ تن به بالاست.`);
                }
                if (type === 'wholesale' && totalKg < 2000) {
                    throw new common_1.BadRequestException(`برای خرید عمده حداقل ۲ تن (۲۰۰۰ کیلو) لازم است. وزن فعلی: ${Math.round(totalKg)} کیلو`);
                }
                if (type === 'retail' && totalKg >= 1000) {
                    throw new common_1.BadRequestException(`خرید خرد باید کمتر از ۱ تن (۱۰۰۰ کیلو) باشد. وزن فعلی: ${Math.round(totalKg)} کیلو`);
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
        const orderItems = [];
        let totalAmount = 0;
        let totalQuantity = 0;
        let totalCost = 0;
        const costByProduct = new Map();
        for (const item of items) {
            const product = await this.productsService.findOne(item.productId);
            if (!isStorefront && product.stock < item.quantity) {
                throw new common_1.BadRequestException(`موجودی کافی نیست: ${product.name}`);
            }
            let unitPrice = (0, pricing_util_1.calcUnitPrice)(product, type, customer);
            unitPrice = (0, pricing_util_1.applyDiscount)(unitPrice, customer.discountPercent);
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
        if (isStorefront) {
            const order = new this.orderModel({
                orderNumber: `WEB-${Date.now()}`,
                customerPhone,
                customerName: customerName || customer.name,
                customer: customer._id,
                type: type === 'wholesale' ? order_schema_1.OrderType.WHOLESALE : order_schema_1.OrderType.RETAIL,
                items: orderItems,
                totalAmount,
                totalQuantity,
                status: order_schema_1.OrderStatus.PENDING,
                address,
                city,
                notes,
                source: 'storefront',
                paymentStatus: order_schema_1.PaymentStatus.UNPAID,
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
                type: type === 'wholesale' ? order_schema_1.OrderType.WHOLESALE : order_schema_1.OrderType.RETAIL,
                items: orderItems,
                totalAmount,
                totalQuantity,
                status: order_schema_1.OrderStatus.PENDING,
                address,
                city,
                notes,
                marketer: marketerDoc?._id,
                source: 'admin',
                paymentStatus: order_schema_1.PaymentStatus.UNPAID,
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
                saleType: type === 'wholesale' ? sale_invoice_schema_1.SaleType.WHOLESALE : sale_invoice_schema_1.SaleType.RETAIL,
                items: invoiceItems,
                totalAmount,
                totalQuantity,
                totalCost,
                profit,
                profitPercent,
                paymentMethod: paymentMethod || 'pos',
                paymentStatus: sale_invoice_schema_1.InvoicePaymentStatus.UNPAID,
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
        }
        catch (error) {
            await session.abortTransaction();
            session.endSession();
            throw error;
        }
    }
    async convertToInvoice(id) {
        const order = await this.orderModel.findById(id).exec();
        if (!order)
            throw new common_1.NotFoundException('سفارش یافت نشد');
        if (order.isConvertedToInvoice && order.saleInvoice) {
            throw new common_1.BadRequestException('این سفارش قبلاً به فاکتور تبدیل شده است');
        }
        if (order.status === order_schema_1.OrderStatus.CANCELLED) {
            throw new common_1.BadRequestException('سفارش لغوشده قابل تبدیل نیست');
        }
        const session = await this.connection.startSession();
        session.startTransaction();
        try {
            let totalCost = 0;
            const invoiceItems = [];
            for (const item of order.items) {
                const product = await this.productsService.findOne(String(item.product));
                if (product.stock < item.quantity) {
                    throw new common_1.BadRequestException(`موجودی کافی نیست: ${product.name}`);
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
            const profitPercent = order.totalAmount > 0 ? Math.round((profit / order.totalAmount) * 1000) / 10 : 0;
            const saleInvoice = new this.saleInvoiceModel({
                invoiceNumber: `SAL-${Date.now()}`,
                customer: order.customer,
                saleType: order.type === order_schema_1.OrderType.WHOLESALE ? sale_invoice_schema_1.SaleType.WHOLESALE : sale_invoice_schema_1.SaleType.RETAIL,
                items: invoiceItems,
                totalAmount: order.totalAmount,
                totalQuantity: order.totalQuantity,
                totalCost,
                profit,
                profitPercent,
                paymentMethod: order.paymentMethod || 'cash',
                paymentStatus: order.paymentStatus || sale_invoice_schema_1.InvoicePaymentStatus.UNPAID,
                paymentDueDate: order.paymentDueDate,
                notes: order.notes,
                marketer: order.marketer,
                order: order._id,
            });
            const savedInvoice = await saleInvoice.save({ session });
            order.isConvertedToInvoice = true;
            order.saleInvoice = savedInvoice._id;
            if (order.status === order_schema_1.OrderStatus.PENDING) {
                order.status = order_schema_1.OrderStatus.CONFIRMED;
            }
            await order.save({ session });
            await session.commitTransaction();
            session.endSession();
            return { order, invoice: savedInvoice };
        }
        catch (error) {
            await session.abortTransaction();
            session.endSession();
            throw error;
        }
    }
    async findAll(search, source) {
        const query = {};
        if (search) {
            query.$or = [
                { orderNumber: { $regex: search, $options: 'i' } },
                { customerPhone: { $regex: search, $options: 'i' } },
                { customerName: { $regex: search, $options: 'i' } },
                { city: { $regex: search, $options: 'i' } },
            ];
        }
        if (source)
            query.source = source;
        return this.orderModel.find(query).sort({ createdAt: -1 }).exec();
    }
    async findOne(id) {
        const order = await this.orderModel.findById(id).exec();
        if (!order)
            throw new common_1.NotFoundException('سفارش یافت نشد');
        return order;
    }
    async findByPhone(phone) {
        return this.orderModel.find({ customerPhone: phone }).sort({ createdAt: -1 }).exec();
    }
    async update(id, dto) {
        const payload = { ...dto };
        if (dto.paymentDueDate)
            payload.paymentDueDate = new Date(dto.paymentDueDate);
        if (dto.paidAt)
            payload.paidAt = new Date(dto.paidAt);
        if (dto.paymentStatus === 'paid' && !dto.paidAt)
            payload.paidAt = new Date();
        const order = await this.orderModel.findByIdAndUpdate(id, payload, { new: true }).exec();
        if (!order)
            throw new common_1.NotFoundException('سفارش یافت نشد');
        return order;
    }
    async paymentReminders(days = 7) {
        const now = new Date();
        const until = new Date();
        until.setDate(until.getDate() + days);
        const upcoming = await this.orderModel
            .find({
            paymentStatus: { $in: [order_schema_1.PaymentStatus.UNPAID, order_schema_1.PaymentStatus.PARTIAL] },
            paymentDueDate: { $gte: now, $lte: until },
        })
            .sort({ paymentDueDate: 1 })
            .exec();
        const overdue = await this.orderModel
            .find({
            paymentStatus: { $in: [order_schema_1.PaymentStatus.UNPAID, order_schema_1.PaymentStatus.PARTIAL] },
            paymentDueDate: { $lt: now },
        })
            .sort({ paymentDueDate: 1 })
            .exec();
        return { upcoming, overdue };
    }
    async remove(id, password) {
        const expected = process.env.ADMIN_DELETE_PASSWORD || 'ario-delete-2026';
        if (!password || password !== expected) {
            throw new common_1.ForbiddenException('رمز حذف نادرست است');
        }
        const order = await this.orderModel.findById(id).exec();
        if (!order)
            throw new common_1.NotFoundException('سفارش یافت نشد');
        await order.deleteOne();
        return { success: true, orderNumber: order.orderNumber };
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(order_schema_1.Order.name)),
    __param(1, (0, mongoose_1.InjectModel)(sale_invoice_schema_1.SaleInvoice.name)),
    __param(5, (0, mongoose_3.InjectConnection)()),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        products_service_1.ProductsService,
        customers_service_1.CustomersService,
        marketers_service_1.MarketersService,
        mongoose_4.Connection])
], OrdersService);
//# sourceMappingURL=orders.service.js.map