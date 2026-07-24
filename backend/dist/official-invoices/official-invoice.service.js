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
exports.OfficialInvoicesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const official_invoice_schema_1 = require("./official-invoice.schema");
const tax_service_1 = require("../tax/tax.service");
const company_service_1 = require("../company/company.service");
const accounting_service_1 = require("../accounting/accounting.service");
const audit_service_1 = require("../audit/audit.service");
const official_invoice_pdf_1 = require("./official-invoice-pdf");
const EDITABLE = [official_invoice_schema_1.OfficialInvoiceStatus.DRAFT, official_invoice_schema_1.OfficialInvoiceStatus.PENDING];
let OfficialInvoicesService = class OfficialInvoicesService {
    invoiceModel;
    taxService;
    companyService;
    accountingService;
    auditService;
    constructor(invoiceModel, taxService, companyService, accountingService, auditService) {
        this.invoiceModel = invoiceModel;
        this.taxService = taxService;
        this.companyService = companyService;
        this.accountingService = accountingService;
        this.auditService = auditService;
    }
    async nextSequential(fiscalYear) {
        const last = await this.invoiceModel
            .findOne({ fiscalYear, isDeleted: { $ne: true } })
            .sort({ sequentialNumber: -1 })
            .select('sequentialNumber')
            .lean();
        return (last?.sequentialNumber || 0) + 1;
    }
    async buildItems(raw) {
        const settings = await this.taxService.getSettings();
        const items = [];
        let subtotal = 0;
        let discountTotal = 0;
        let taxTotal = 0;
        let vatTotal = 0;
        for (const row of raw) {
            const qty = Number(row.quantity || 0);
            const unitPrice = Number(row.unitPrice || 0);
            const discount = Number(row.discount || 0);
            const lineGross = qty * unitPrice;
            const vatPercent = row.vatPercent !== undefined ? Number(row.vatPercent) : settings.vatEnabled ? settings.vatPercent : 0;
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
                product: row.product && mongoose_2.Types.ObjectId.isValid(row.product) ? new mongoose_2.Types.ObjectId(row.product) : undefined,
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
    async create(dto, meta) {
        if (!dto.items?.length)
            throw new common_1.BadRequestException('حداقل یک قلم کالا لازم است');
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
            status: official_invoice_schema_1.OfficialInvoiceStatus.DRAFT,
            customer: dto.customer && mongoose_2.Types.ObjectId.isValid(dto.customer) ? new mongoose_2.Types.ObjectId(dto.customer) : undefined,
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
            proformaId: dto.proformaId && mongoose_2.Types.ObjectId.isValid(dto.proformaId)
                ? new mongoose_2.Types.ObjectId(dto.proformaId)
                : undefined,
            saleInvoiceId: dto.saleInvoiceId && mongoose_2.Types.ObjectId.isValid(dto.saleInvoiceId)
                ? new mongoose_2.Types.ObjectId(dto.saleInvoiceId)
                : undefined,
            qrPayload: invoiceNumber,
            createdBy: meta?.actorId && mongoose_2.Types.ObjectId.isValid(meta.actorId) ? new mongoose_2.Types.ObjectId(meta.actorId) : undefined,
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
    async findAll(query) {
        const filter = { isDeleted: { $ne: true } };
        if (query.status)
            filter.status = query.status;
        if (query.fiscalYear)
            filter.fiscalYear = query.fiscalYear;
        if (query.search) {
            filter.$or = [
                { invoiceNumber: { $regex: query.search, $options: 'i' } },
                { customerName: { $regex: query.search, $options: 'i' } },
                { customerNationalId: { $regex: query.search, $options: 'i' } },
            ];
        }
        return this.invoiceModel.find(filter).sort({ invoiceDate: -1, sequentialNumber: -1 }).lean();
    }
    async findOne(id) {
        const doc = await this.invoiceModel.findOne({ _id: id, isDeleted: { $ne: true } }).lean();
        if (!doc)
            throw new common_1.NotFoundException('فاکتور رسمی یافت نشد');
        return doc;
    }
    async update(id, dto, meta) {
        const doc = await this.invoiceModel.findOne({ _id: id, isDeleted: { $ne: true } });
        if (!doc)
            throw new common_1.NotFoundException('فاکتور رسمی یافت نشد');
        if (!EDITABLE.includes(doc.status)) {
            throw new common_1.BadRequestException('فقط پیش‌نویس / در انتظار قابل ویرایش است');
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
        if (dto.customerName !== undefined)
            doc.customerName = dto.customerName;
        if (dto.customerNationalId !== undefined)
            doc.customerNationalId = dto.customerNationalId;
        if (dto.customerEconomicCode !== undefined)
            doc.customerEconomicCode = dto.customerEconomicCode;
        if (dto.customerPostalCode !== undefined)
            doc.customerPostalCode = dto.customerPostalCode;
        if (dto.customerAddress !== undefined)
            doc.customerAddress = dto.customerAddress;
        if (dto.customerPhone !== undefined)
            doc.customerPhone = dto.customerPhone;
        if (dto.customer !== undefined) {
            doc.customer =
                dto.customer && mongoose_2.Types.ObjectId.isValid(dto.customer) ? new mongoose_2.Types.ObjectId(dto.customer) : undefined;
        }
        if (dto.invoiceDate)
            doc.invoiceDate = new Date(dto.invoiceDate);
        if (dto.dueDate)
            doc.dueDate = new Date(dto.dueDate);
        if (dto.shippingCost !== undefined)
            doc.shippingCost = Number(dto.shippingCost);
        if (dto.currency !== undefined)
            doc.currency = dto.currency;
        if (dto.notes !== undefined)
            doc.notes = dto.notes;
        if (dto.attachments !== undefined)
            doc.attachments = dto.attachments;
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
    async changeStatus(id, dto, meta) {
        const doc = await this.invoiceModel.findOne({ _id: id, isDeleted: { $ne: true } });
        if (!doc)
            throw new common_1.NotFoundException('فاکتور رسمی یافت نشد');
        const from = doc.status;
        const to = dto.status;
        const allowed = {
            [official_invoice_schema_1.OfficialInvoiceStatus.DRAFT]: [
                official_invoice_schema_1.OfficialInvoiceStatus.ISSUED,
                official_invoice_schema_1.OfficialInvoiceStatus.PENDING,
                official_invoice_schema_1.OfficialInvoiceStatus.CANCELLED,
            ],
            [official_invoice_schema_1.OfficialInvoiceStatus.PENDING]: [
                official_invoice_schema_1.OfficialInvoiceStatus.ISSUED,
                official_invoice_schema_1.OfficialInvoiceStatus.CANCELLED,
                official_invoice_schema_1.OfficialInvoiceStatus.DRAFT,
            ],
            [official_invoice_schema_1.OfficialInvoiceStatus.ISSUED]: [
                official_invoice_schema_1.OfficialInvoiceStatus.PAID,
                official_invoice_schema_1.OfficialInvoiceStatus.RETURNED,
                official_invoice_schema_1.OfficialInvoiceStatus.CANCELLED,
                official_invoice_schema_1.OfficialInvoiceStatus.ARCHIVED,
            ],
            [official_invoice_schema_1.OfficialInvoiceStatus.PAID]: [official_invoice_schema_1.OfficialInvoiceStatus.RETURNED, official_invoice_schema_1.OfficialInvoiceStatus.ARCHIVED],
            [official_invoice_schema_1.OfficialInvoiceStatus.CANCELLED]: [official_invoice_schema_1.OfficialInvoiceStatus.ARCHIVED],
            [official_invoice_schema_1.OfficialInvoiceStatus.RETURNED]: [official_invoice_schema_1.OfficialInvoiceStatus.ARCHIVED],
            [official_invoice_schema_1.OfficialInvoiceStatus.ARCHIVED]: [],
        };
        if (!allowed[from]?.includes(to)) {
            throw new common_1.BadRequestException(`تغییر وضعیت از ${from} به ${to} مجاز نیست`);
        }
        doc.status = to;
        if (to === official_invoice_schema_1.OfficialInvoiceStatus.ISSUED) {
            doc.issuedAt = new Date();
            if (meta?.actorId && mongoose_2.Types.ObjectId.isValid(meta.actorId)) {
                doc.issuedBy = new mongoose_2.Types.ObjectId(meta.actorId);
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
                }
                catch (e) {
                    await this.auditService.log({
                        action: 'official_invoice.gl_failed',
                        entityType: 'OfficialInvoice',
                        entityId: id,
                        meta: { error: e instanceof Error ? e.message : String(e) },
                    });
                }
            }
        }
        if (to === official_invoice_schema_1.OfficialInvoiceStatus.CANCELLED) {
            doc.cancelledAt = new Date();
            if (meta?.actorId && mongoose_2.Types.ObjectId.isValid(meta.actorId)) {
                doc.cancelledBy = new mongoose_2.Types.ObjectId(meta.actorId);
            }
            if (doc.accountingPosted) {
                await this.accountingService.reverseByRef('official_invoice', String(doc._id), 'لغو فاکتور رسمی');
                doc.accountingPosted = false;
            }
        }
        if (to === official_invoice_schema_1.OfficialInvoiceStatus.RETURNED && doc.accountingPosted) {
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
    async softDelete(id, password, meta) {
        const expected = process.env.ADMIN_DELETE_PASSWORD || 'ario-delete-2026';
        if (password !== expected)
            throw new common_1.ForbiddenException('رمز حذف نادرست است');
        const doc = await this.invoiceModel.findOne({ _id: id, isDeleted: { $ne: true } });
        if (!doc)
            throw new common_1.NotFoundException('فاکتور رسمی یافت نشد');
        if (doc.status === official_invoice_schema_1.OfficialInvoiceStatus.ISSUED || doc.status === official_invoice_schema_1.OfficialInvoiceStatus.PAID) {
            throw new common_1.BadRequestException('فاکتور صادر/پرداخت‌شده را ابتدا لغو یا آرشیو کنید');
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
    async taxReport(from, to) {
        const filter = {
            isDeleted: { $ne: true },
            status: { $in: [official_invoice_schema_1.OfficialInvoiceStatus.ISSUED, official_invoice_schema_1.OfficialInvoiceStatus.PAID, official_invoice_schema_1.OfficialInvoiceStatus.ARCHIVED] },
        };
        if (from || to) {
            filter.invoiceDate = {};
            if (from)
                filter.invoiceDate.$gte = from;
            if (to)
                filter.invoiceDate.$lte = to;
        }
        const rows = await this.invoiceModel.find(filter).lean();
        const summary = rows.reduce((acc, r) => {
            acc.count += 1;
            acc.subtotal += r.subtotal || 0;
            acc.vatTotal += r.vatTotal || 0;
            acc.taxTotal += r.taxTotal || 0;
            acc.finalAmount += r.finalAmount || 0;
            return acc;
        }, { count: 0, subtotal: 0, vatTotal: 0, taxTotal: 0, finalAmount: 0 });
        return { summary, invoices: rows };
    }
    async generatePdf(id) {
        const invoice = await this.findOne(id);
        const company = await this.companyService.get();
        const buffer = await (0, official_invoice_pdf_1.buildOfficialInvoicePdf)(invoice, company);
        return { buffer, filename: `${invoice.invoiceNumber}.pdf` };
    }
};
exports.OfficialInvoicesService = OfficialInvoicesService;
exports.OfficialInvoicesService = OfficialInvoicesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(official_invoice_schema_1.OfficialInvoice.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        tax_service_1.TaxService,
        company_service_1.CompanyService,
        accounting_service_1.AccountingService,
        audit_service_1.AuditService])
], OfficialInvoicesService);
//# sourceMappingURL=official-invoice.service.js.map