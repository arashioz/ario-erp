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
exports.PurchaseInvoicesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const purchase_invoice_schema_1 = require("./purchase-invoice.schema");
const products_service_1 = require("../../products/products.service");
const accounting_service_1 = require("../../accounting/accounting.service");
const app_settings_service_1 = require("../../app-settings/app-settings.service");
const suppliers_service_1 = require("../../suppliers/suppliers.service");
const money_util_1 = require("../../common/money.util");
const mongoose_3 = require("mongoose");
let PurchaseInvoicesService = class PurchaseInvoicesService {
    purchaseInvoiceModel;
    productsService;
    accountingService;
    appSettingsService;
    suppliersService;
    constructor(purchaseInvoiceModel, productsService, accountingService, appSettingsService, suppliersService) {
        this.purchaseInvoiceModel = purchaseInvoiceModel;
        this.productsService = productsService;
        this.accountingService = accountingService;
        this.appSettingsService = appSettingsService;
        this.suppliersService = suppliersService;
    }
    async create(createPurchaseInvoiceDto) {
        const { items, costMode: invoiceCostMode, supplierId, supplier: supplierName, ...rest } = createPurchaseInvoiceDto;
        const defaultMode = invoiceCostMode === 'last' ? 'last' : 'weighted';
        if (!items || items.length === 0) {
            throw new common_1.BadRequestException('حداقل یک محصول باید وارد شود');
        }
        let resolvedSupplierId;
        let resolvedSupplierName = supplierName?.trim() || '';
        if (supplierId && mongoose_3.Types.ObjectId.isValid(supplierId)) {
            const sup = await this.suppliersService.findOne(supplierId);
            resolvedSupplierId = sup._id;
            resolvedSupplierName = sup.name;
        }
        else if (resolvedSupplierName) {
            const sup = await this.suppliersService.findByName(resolvedSupplierName);
            if (sup) {
                resolvedSupplierId = sup._id;
                resolvedSupplierName = sup.name;
            }
        }
        let totalAmount = 0;
        let totalQuantity = 0;
        const processedItems = [];
        for (const item of items) {
            const product = await this.productsService.findOne(item.productId);
            const quantity = Number(item.quantity);
            const unitPrice = (0, money_util_1.roundTo1000)(Number(item.unitPrice));
            if (quantity <= 0)
                throw new common_1.BadRequestException(`تعداد نامعتبر: ${product.name}`);
            if (unitPrice < 0)
                throw new common_1.BadRequestException(`قیمت نامعتبر: ${product.name}`);
            const totalPrice = (0, money_util_1.roundTo1000)(quantity * unitPrice);
            totalAmount += totalPrice;
            totalQuantity += quantity;
            processedItems.push({
                product: product._id,
                productName: product.name,
                quantity,
                unitPrice,
                totalPrice,
            });
            const mode = item.costMode === 'last' || item.costMode === 'weighted'
                ? item.costMode
                : defaultMode;
            await this.productsService.receivePurchase(item.productId, quantity, unitPrice, mode);
        }
        const invoice = new this.purchaseInvoiceModel({
            ...rest,
            supplier: resolvedSupplierName || undefined,
            supplierId: resolvedSupplierId,
            items: processedItems,
            totalAmount: (0, money_util_1.roundTo1000)(totalAmount),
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
        }
        catch (err) {
            console.error('accounting postPurchaseInvoice failed', err);
        }
        return saved;
    }
    async findAll(search) {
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
    async findOne(id) {
        const invoice = await this.purchaseInvoiceModel.findById(id).exec();
        if (!invoice)
            throw new common_1.NotFoundException('فاکتور خرید یافت نشد');
        return invoice;
    }
    async update(id, dto) {
        await this.appSettingsService.assertPassword('editPurchase', dto.password);
        const invoice = await this.purchaseInvoiceModel.findById(id).exec();
        if (!invoice)
            throw new common_1.NotFoundException('فاکتور خرید یافت نشد');
        const itemsChanged = Array.isArray(dto.items) && dto.items.length > 0;
        if (itemsChanged) {
            for (const item of invoice.items || []) {
                try {
                    await this.productsService.updateStock(String(item.product), item.quantity, 'subtract');
                }
                catch {
                    throw new common_1.BadRequestException(`موجودی کافی برای برگشت ویرایش نیست: ${item.productName}`);
                }
            }
            try {
                await this.accountingService.reverseByRef('purchase_invoice', String(invoice._id), `ویرایش فاکتور خرید ${invoice.invoiceNumber}`);
            }
            catch (err) {
                console.error('accounting reverse purchase edit failed', err);
            }
            const defaultMode = dto.costMode === 'last' ? 'last' : 'weighted';
            let totalAmount = 0;
            let totalQuantity = 0;
            const processedItems = [];
            for (const item of dto.items) {
                const product = await this.productsService.findOne(item.productId);
                const quantity = Number(item.quantity);
                const unitPrice = Number(item.unitPrice);
                if (quantity <= 0)
                    throw new common_1.BadRequestException(`تعداد نامعتبر: ${product.name}`);
                if (unitPrice < 0)
                    throw new common_1.BadRequestException(`قیمت نامعتبر: ${product.name}`);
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
                const mode = item.costMode === 'last' || item.costMode === 'weighted'
                    ? item.costMode
                    : defaultMode;
                await this.productsService.receivePurchase(item.productId, quantity, unitPrice, mode);
            }
            invoice.items = processedItems;
            invoice.totalAmount = totalAmount;
            invoice.totalQuantity = totalQuantity;
        }
        if (dto.supplier !== undefined)
            invoice.supplier = dto.supplier;
        if (dto.date)
            invoice.date = new Date(dto.date);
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
            }
            catch (err) {
                console.error('accounting postPurchaseInvoice edit failed', err);
            }
        }
        return saved;
    }
    async remove(id, password) {
        await this.appSettingsService.assertPassword('delete', password);
        const invoice = await this.purchaseInvoiceModel.findById(id).exec();
        if (!invoice)
            throw new common_1.NotFoundException('فاکتور خرید یافت نشد');
        for (const item of invoice.items || []) {
            try {
                await this.productsService.updateStock(String(item.product), item.quantity, 'subtract');
            }
            catch {
                throw new common_1.BadRequestException(`موجودی کافی برای برگشت از انبار نیست: ${item.productName}`);
            }
        }
        try {
            await this.accountingService.reverseByRef('purchase_invoice', String(invoice._id), `برگشت فاکتور خرید ${invoice.invoiceNumber}`);
        }
        catch (err) {
            console.error('accounting reverse purchase failed', err);
        }
        await invoice.deleteOne();
        return { success: true, invoiceNumber: invoice.invoiceNumber };
    }
};
exports.PurchaseInvoicesService = PurchaseInvoicesService;
exports.PurchaseInvoicesService = PurchaseInvoicesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(purchase_invoice_schema_1.PurchaseInvoice.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        products_service_1.ProductsService,
        accounting_service_1.AccountingService,
        app_settings_service_1.AppSettingsService,
        suppliers_service_1.SuppliersService])
], PurchaseInvoicesService);
//# sourceMappingURL=purchase-invoice.service.js.map