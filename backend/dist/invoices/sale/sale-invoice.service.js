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
exports.SaleInvoicesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const sale_invoice_schema_1 = require("./sale-invoice.schema");
const products_service_1 = require("../../products/products.service");
const customers_service_1 = require("../../customers/customers.service");
const marketers_service_1 = require("../../marketers/marketers.service");
const festivals_service_1 = require("../../festivals/festivals.service");
const accounting_service_1 = require("../../accounting/accounting.service");
const pricing_util_1 = require("../../common/pricing.util");
const money_util_1 = require("../../common/money.util");
const customer_grading_service_1 = require("../../customers/customer-grading.service");
const sale_invoice_pdf_1 = require("./sale-invoice-pdf");
let SaleInvoicesService = class SaleInvoicesService {
    saleInvoiceModel;
    productsService;
    customersService;
    marketersService;
    festivalsService;
    accountingService;
    customerGradingService;
    constructor(saleInvoiceModel, productsService, customersService, marketersService, festivalsService, accountingService, customerGradingService) {
        this.saleInvoiceModel = saleInvoiceModel;
        this.productsService = productsService;
        this.customersService = customersService;
        this.marketersService = marketersService;
        this.festivalsService = festivalsService;
        this.accountingService = accountingService;
        this.customerGradingService = customerGradingService;
    }
    async create(createSaleInvoiceDto) {
        const { items, customer, saleType, paymentMethod, paymentStatus, paymentDueDate, payments, notes, marketer, ...rest } = createSaleInvoiceDto;
        if (!items || items.length === 0) {
            throw new common_1.BadRequestException('حداقل یک محصول باید وارد شود');
        }
        let customerId = customer;
        if (!customerId) {
            if (saleType !== 'retail') {
                throw new common_1.BadRequestException('مشتری برای فروش عمده/سوپرمارکتی الزامی است');
            }
            const walkIn = await this.customersService.ensureWalkInRetail();
            customerId = String(walkIn._id);
        }
        const customerDoc = await this.customersService.findOne(customerId);
        const customerType = String(customerDoc.customerType) === 'wholesale' ? 'wholesale' : 'retail';
        const activeFestivals = await this.festivalsService.getActiveAt(new Date(), customerType);
        const festival = activeFestivals[0] || null;
        const pricingCustomer = {
            discountPercent: customerDoc.discountPercent,
            planWholesalePercentage: customerDoc.planWholesalePercentage,
            planRetailPercentage: customerDoc.planRetailPercentage,
            salesPlan: customerDoc.salesPlan || null,
        };
        let marketerDoc = null;
        if (marketer) {
            marketerDoc = await this.marketersService.findOne(marketer);
        }
        const rawLines = [];
        for (const item of items) {
            const product = await this.productsService.findOne(item.productId);
            const wpp = Number(product.weightPerPackage) || 0;
            const inputMode = item.inputMode === 'kilo' ? 'kilo' : 'package';
            let packageCount = 0;
            let quantityKg = 0;
            if (wpp > 0) {
                if (inputMode === 'kilo') {
                    quantityKg = Number(item.quantityKg ?? item.quantity) || 0;
                    if (quantityKg <= 0)
                        throw new common_1.BadRequestException(`مقدار کیلو نامعتبر: ${product.name}`);
                    packageCount = Math.round((quantityKg / wpp) * 1000) / 1000;
                }
                else {
                    packageCount = Number(item.packageCount ?? item.quantity) || 0;
                    if (packageCount <= 0)
                        throw new common_1.BadRequestException(`تعداد بسته نامعتبر: ${product.name}`);
                    quantityKg = Math.round(packageCount * wpp * 1000) / 1000;
                }
            }
            else {
                packageCount = Number(item.quantity) || 0;
                quantityKg = undefined;
                if (packageCount <= 0)
                    throw new common_1.BadRequestException(`تعداد نامعتبر: ${product.name}`);
            }
            if (product.stock < packageCount) {
                throw new common_1.BadRequestException(`موجودی کافی نیست: ${product.name} (موجودی ${product.stock}، نیاز ${packageCount})`);
            }
            let unitPrice = (0, pricing_util_1.calcUnitPrice)(product, saleType, pricingCustomer, festival);
            unitPrice = (0, pricing_util_1.applyDiscount)(unitPrice, customerDoc.discountPercent);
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
        const packageRules = (0, pricing_util_1.collectPackageRules)(pricingCustomer, festival);
        const priced = (0, pricing_util_1.applyPackageDiscounts)(rawLines.map((l) => ({
            productId: l.productId,
            quantity: l.quantity,
            unitPrice: l.unitPrice,
        })), packageRules);
        let totalAmount = 0;
        let totalQuantity = 0;
        let totalCost = 0;
        const processedItems = [];
        for (let i = 0; i < rawLines.length; i++) {
            const raw = rawLines[i];
            const pricedLine = priced[i];
            const unitPrice = pricedLine.unitPrice;
            const totalPrice = (0, money_util_1.roundTo1000)(raw.quantity * unitPrice);
            const unitCost = (0, money_util_1.roundTo1000)(Number(raw.product.purchasePrice) || 0);
            const lineCost = (0, money_util_1.roundTo1000)(unitCost * raw.quantity);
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
        if (payTotal === 0 && !payments) {
            if (paymentMethod === 'credit') {
                pay.creditAmount = totalAmount;
            }
            else if (paymentMethod === 'card' || paymentMethod === 'pos') {
                pay.cardAmount = totalAmount;
            }
            else {
                pay.cashAmount = totalAmount;
            }
        }
        else if (pay.creditAmount === 0 && payTotal < totalAmount) {
            pay.creditAmount = totalAmount - paidSum;
        }
        else if (payTotal === 0) {
            pay.cashAmount = totalAmount;
        }
        let resolvedStatus;
        if (paymentStatus) {
            resolvedStatus = paymentStatus;
        }
        else if (pay.creditAmount > 0 && paidSum === 0) {
            resolvedStatus = sale_invoice_schema_1.InvoicePaymentStatus.UNPAID;
        }
        else if (pay.creditAmount > 0) {
            resolvedStatus = sale_invoice_schema_1.InvoicePaymentStatus.PARTIAL;
        }
        else {
            resolvedStatus = sale_invoice_schema_1.InvoicePaymentStatus.PAID;
        }
        const hasCredit = pay.creditAmount > 0;
        const resolvedDue = paymentDueDate
            ? new Date(paymentDueDate)
            : hasCredit
                ? (() => {
                    const d = new Date();
                    d.setDate(d.getDate() + 14);
                    return d;
                })()
                : undefined;
        const dominantMethod = paymentMethod ||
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
            paidAt: resolvedStatus === sale_invoice_schema_1.InvoicePaymentStatus.PAID ? new Date() : undefined,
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
        }
        catch (err) {
            console.error('accounting postSaleInvoice failed', err);
        }
        this.customerGradingService.recalculateCustomer(String(customerId)).catch(() => undefined);
        return saved;
    }
    async findAll(search, saleType, marketerId) {
        const query = {};
        if (search) {
            query.$or = [{ invoiceNumber: { $regex: search, $options: 'i' } }];
        }
        if (saleType) {
            query.saleType = saleType;
        }
        if (marketerId && mongoose_2.Types.ObjectId.isValid(marketerId)) {
            query.marketer = new mongoose_2.Types.ObjectId(marketerId);
        }
        return this.saleInvoiceModel
            .find(query)
            .populate('customer', 'name phone customerType discountPercent address')
            .populate('marketer', 'name phone')
            .sort({ date: -1 })
            .exec();
    }
    async findOne(id) {
        const invoice = await this.saleInvoiceModel
            .findById(id)
            .populate('customer', 'name phone address customerType discountPercent')
            .populate('marketer', 'name phone')
            .exec();
        if (!invoice)
            throw new common_1.NotFoundException('فاکتور فروش یافت نشد');
        return invoice;
    }
    async update(id, dto) {
        const invoice = await this.saleInvoiceModel.findById(id).exec();
        if (!invoice)
            throw new common_1.NotFoundException('فاکتور فروش یافت نشد');
        if (dto.paymentMethod !== undefined)
            invoice.paymentMethod = dto.paymentMethod;
        if (dto.payments) {
            invoice.payments = {
                cashAmount: Number(dto.payments.cashAmount) || 0,
                cardAmount: Number(dto.payments.cardAmount) || 0,
                checkAmount: Number(dto.payments.checkAmount) || 0,
                creditAmount: Number(dto.payments.creditAmount) || 0,
            };
        }
        if (dto.paymentStatus !== undefined) {
            invoice.paymentStatus = dto.paymentStatus;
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
        if (dto.notes !== undefined)
            invoice.notes = dto.notes;
        return invoice.save();
    }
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
            paymentStatus: { $in: [sale_invoice_schema_1.InvoicePaymentStatus.UNPAID, sale_invoice_schema_1.InvoicePaymentStatus.PARTIAL] },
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
    async markPaid(id) {
        const invoice = await this.saleInvoiceModel.findById(id).exec();
        if (!invoice)
            throw new common_1.NotFoundException('فاکتور فروش یافت نشد');
        const total = Number(invoice.totalAmount) || 0;
        const pay = invoice.payments || {
            cashAmount: 0,
            cardAmount: 0,
            checkAmount: 0,
            creditAmount: 0,
        };
        const already = (Number(pay.cashAmount) || 0) +
            (Number(pay.cardAmount) || 0) +
            (Number(pay.checkAmount) || 0);
        const creditLeft = Math.max(0, total - already);
        invoice.payments = {
            cashAmount: Number(pay.cashAmount) || 0,
            cardAmount: (Number(pay.cardAmount) || 0) + creditLeft,
            checkAmount: Number(pay.checkAmount) || 0,
            creditAmount: 0,
        };
        invoice.paymentStatus = sale_invoice_schema_1.InvoicePaymentStatus.PAID;
        invoice.paidAt = new Date();
        invoice.paymentMethod = 'card';
        return invoice.save();
    }
    async generatePdf(id) {
        const invoice = await this.findOne(id);
        const plain = invoice.toObject();
        const buffer = await (0, sale_invoice_pdf_1.buildSaleInvoicePdf)(plain);
        return { buffer, filename: `${invoice.invoiceNumber}.pdf` };
    }
    async remove(id, password) {
        const expected = process.env.ADMIN_DELETE_PASSWORD || 'ario-delete-2026';
        if (!password || password !== expected) {
            throw new common_1.ForbiddenException('رمز حذف نادرست است');
        }
        const invoice = await this.saleInvoiceModel.findById(id).exec();
        if (!invoice)
            throw new common_1.NotFoundException('فاکتور فروش یافت نشد');
        for (const item of invoice.items || []) {
            await this.productsService.updateStock(String(item.product), item.quantity, 'add');
        }
        try {
            await this.accountingService.reverseByRef('sale_invoice', String(invoice._id), `برگشت فاکتور فروش ${invoice.invoiceNumber}`);
        }
        catch (err) {
            console.error('accounting reverse sale failed', err);
        }
        await invoice.deleteOne();
        return { success: true, invoiceNumber: invoice.invoiceNumber };
    }
};
exports.SaleInvoicesService = SaleInvoicesService;
exports.SaleInvoicesService = SaleInvoicesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(sale_invoice_schema_1.SaleInvoice.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        products_service_1.ProductsService,
        customers_service_1.CustomersService,
        marketers_service_1.MarketersService,
        festivals_service_1.FestivalsService,
        accounting_service_1.AccountingService,
        customer_grading_service_1.CustomerGradingService])
], SaleInvoicesService);
//# sourceMappingURL=sale-invoice.service.js.map