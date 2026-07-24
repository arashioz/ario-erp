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
exports.ProformaInvoicesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const proforma_invoice_schema_1 = require("./proforma-invoice.schema");
const tax_service_1 = require("../tax/tax.service");
const official_invoice_service_1 = require("../official-invoices/official-invoice.service");
const audit_service_1 = require("../audit/audit.service");
let ProformaInvoicesService = class ProformaInvoicesService {
    proformaModel;
    taxService;
    officialInvoicesService;
    auditService;
    constructor(proformaModel, taxService, officialInvoicesService, auditService) {
        this.proformaModel = proformaModel;
        this.taxService = taxService;
        this.officialInvoicesService = officialInvoicesService;
        this.auditService = auditService;
    }
    async nextNumber() {
        const count = await this.proformaModel.countDocuments();
        const fy = (await this.taxService.getCurrentFiscalYear())?.code || new Date().getFullYear();
        return `PRF-${fy}-${String(count + 1).padStart(5, '0')}`;
    }
    async buildItems(raw) {
        const settings = await this.taxService.getSettings();
        const items = [];
        let subtotal = 0;
        let discountTotal = 0;
        let vatTotal = 0;
        for (const row of raw) {
            const qty = Number(row.quantity || 0);
            const unitPrice = Number(row.unitPrice || 0);
            const discount = Number(row.discount || 0);
            const vatPercent = row.vatPercent !== undefined ? Number(row.vatPercent) : settings.vatEnabled ? settings.vatPercent : 0;
            const calc = this.taxService.calculate({
                amount: qty * unitPrice,
                discount,
                vatPercent,
                pricesIncludeVat: settings.pricesIncludeVat,
                vatEnabled: settings.vatEnabled,
            });
            items.push({
                product: row.product && mongoose_2.Types.ObjectId.isValid(row.product) ? new mongoose_2.Types.ObjectId(row.product) : undefined,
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
    async create(dto) {
        if (!dto.items?.length)
            throw new common_1.BadRequestException('حداقل یک قلم لازم است');
        const built = await this.buildItems(dto.items);
        const shippingCost = Number(dto.shippingCost || 0);
        const doc = await this.proformaModel.create({
            proformaNumber: await this.nextNumber(),
            date: dto.date ? new Date(dto.date) : new Date(),
            validUntil: dto.validUntil ? new Date(dto.validUntil) : undefined,
            status: proforma_invoice_schema_1.ProformaStatus.DRAFT,
            customer: dto.customer && mongoose_2.Types.ObjectId.isValid(dto.customer) ? new mongoose_2.Types.ObjectId(dto.customer) : undefined,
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
    async findAll(status) {
        const filter = { isDeleted: { $ne: true } };
        if (status)
            filter.status = status;
        return this.proformaModel.find(filter).sort({ date: -1 }).lean();
    }
    async findOne(id) {
        const doc = await this.proformaModel.findOne({ _id: id, isDeleted: { $ne: true } }).lean();
        if (!doc)
            throw new common_1.NotFoundException('پیش‌فاکتور یافت نشد');
        return doc;
    }
    async update(id, dto) {
        const doc = await this.proformaModel.findOne({ _id: id, isDeleted: { $ne: true } });
        if (!doc)
            throw new common_1.NotFoundException('پیش‌فاکتور یافت نشد');
        if (doc.status === proforma_invoice_schema_1.ProformaStatus.CONVERTED) {
            throw new common_1.BadRequestException('پیش‌فاکتور تبدیل‌شده قابل ویرایش نیست');
        }
        if (dto.items) {
            const built = await this.buildItems(dto.items);
            doc.items = built.items;
            doc.subtotal = built.subtotal;
            doc.discountTotal = built.discountTotal;
            doc.vatTotal = built.vatTotal;
        }
        if (dto.customerName !== undefined)
            doc.customerName = dto.customerName;
        if (dto.customerPhone !== undefined)
            doc.customerPhone = dto.customerPhone;
        if (dto.customerAddress !== undefined)
            doc.customerAddress = dto.customerAddress;
        if (dto.customerNationalId !== undefined)
            doc.customerNationalId = dto.customerNationalId;
        if (dto.customerEconomicCode !== undefined)
            doc.customerEconomicCode = dto.customerEconomicCode;
        if (dto.date)
            doc.date = new Date(dto.date);
        if (dto.validUntil)
            doc.validUntil = new Date(dto.validUntil);
        if (dto.shippingCost !== undefined)
            doc.shippingCost = Number(dto.shippingCost);
        if (dto.notes !== undefined)
            doc.notes = dto.notes;
        if (dto.currency !== undefined)
            doc.currency = dto.currency;
        doc.finalAmount =
            doc.subtotal - doc.discountTotal + doc.vatTotal + Number(doc.shippingCost || 0);
        await doc.save();
        return doc;
    }
    async changeStatus(id, dto) {
        const doc = await this.proformaModel.findOne({ _id: id, isDeleted: { $ne: true } });
        if (!doc)
            throw new common_1.NotFoundException('پیش‌فاکتور یافت نشد');
        if (doc.status === proforma_invoice_schema_1.ProformaStatus.CONVERTED) {
            throw new common_1.BadRequestException('پیش‌فاکتور قبلاً تبدیل شده است');
        }
        doc.status = dto.status;
        await doc.save();
        return doc;
    }
    async convertToOfficial(id) {
        const doc = await this.proformaModel.findOne({ _id: id, isDeleted: { $ne: true } });
        if (!doc)
            throw new common_1.NotFoundException('پیش‌فاکتور یافت نشد');
        if (doc.status === proforma_invoice_schema_1.ProformaStatus.CONVERTED) {
            throw new common_1.BadRequestException('قبلاً به فاکتور رسمی تبدیل شده است');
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
        doc.status = proforma_invoice_schema_1.ProformaStatus.CONVERTED;
        doc.convertedOfficialInvoiceId = official._id;
        await doc.save();
        await this.auditService.log({
            action: 'proforma.convert',
            entityType: 'ProformaInvoice',
            entityId: id,
            after: { officialInvoiceId: String(official._id), invoiceNumber: official.invoiceNumber },
        });
        return { proforma: doc, official };
    }
    async softDelete(id) {
        const doc = await this.proformaModel.findOne({ _id: id, isDeleted: { $ne: true } });
        if (!doc)
            throw new common_1.NotFoundException('پیش‌فاکتور یافت نشد');
        doc.isDeleted = true;
        doc.deletedAt = new Date();
        await doc.save();
        return { ok: true };
    }
};
exports.ProformaInvoicesService = ProformaInvoicesService;
exports.ProformaInvoicesService = ProformaInvoicesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(proforma_invoice_schema_1.ProformaInvoice.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        tax_service_1.TaxService,
        official_invoice_service_1.OfficialInvoicesService,
        audit_service_1.AuditService])
], ProformaInvoicesService);
//# sourceMappingURL=proforma-invoice.service.js.map