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
exports.TaxService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const fiscal_year_schema_1 = require("./schemas/fiscal-year.schema");
const tax_settings_schema_1 = require("./schemas/tax-settings.schema");
const tax_history_schema_1 = require("./schemas/tax-history.schema");
let TaxService = class TaxService {
    settingsModel;
    fiscalModel;
    historyModel;
    constructor(settingsModel, fiscalModel, historyModel) {
        this.settingsModel = settingsModel;
        this.fiscalModel = fiscalModel;
        this.historyModel = historyModel;
    }
    async onModuleInit() {
        const count = await this.settingsModel.countDocuments();
        if (count === 0) {
            await this.settingsModel.create({});
        }
        const fyCount = await this.fiscalModel.countDocuments({ isDeleted: { $ne: true } });
        if (fyCount === 0) {
            const now = new Date();
            const year = now.getFullYear();
            await this.fiscalModel.create({
                code: String(year),
                title: `سال مالی ${year}`,
                startDate: new Date(`${year}-03-21`),
                endDate: new Date(`${year + 1}-03-20`),
                isCurrent: true,
                status: fiscal_year_schema_1.FiscalYearStatus.OPEN,
            });
        }
    }
    async getSettings() {
        let doc = await this.settingsModel.findOne().lean();
        if (!doc) {
            doc = (await this.settingsModel.create({})).toObject();
        }
        return doc;
    }
    async updateSettings(dto, actorName) {
        const existing = await this.settingsModel.findOne();
        const before = existing ? existing.toObject() : {};
        let saved;
        if (!existing) {
            saved = await this.settingsModel.create(dto);
        }
        else {
            Object.assign(existing, dto);
            saved = await existing.save();
        }
        await this.historyModel.create({
            kind: tax_history_schema_1.TaxHistoryKind.SETTINGS_CHANGE,
            title: 'به‌روزرسانی تنظیمات مالیاتی',
            payload: { before, after: saved.toObject() },
            actorName,
        });
        return saved;
    }
    calculate(input) {
        const discount = Math.max(0, Number(input.discount || 0));
        const vatEnabled = input.vatEnabled !== false;
        const vatPercent = vatEnabled ? Number(input.vatPercent ?? 10) : 0;
        const otherTaxPercent = Number(input.otherTaxPercent || 0);
        const pricesIncludeVat = Boolean(input.pricesIncludeVat);
        let subtotal = Math.max(0, Number(input.amount || 0));
        let taxableAmount = Math.max(0, subtotal - discount);
        let vatAmount = 0;
        let otherTaxAmount = 0;
        let grandTotal = taxableAmount;
        if (pricesIncludeVat && vatPercent > 0) {
            const net = taxableAmount / (1 + vatPercent / 100);
            vatAmount = Math.round(taxableAmount - net);
            taxableAmount = Math.round(net);
            otherTaxAmount = Math.round((taxableAmount * otherTaxPercent) / 100);
            grandTotal = taxableAmount + vatAmount + otherTaxAmount;
            subtotal = taxableAmount + discount;
        }
        else {
            vatAmount = Math.round((taxableAmount * vatPercent) / 100);
            otherTaxAmount = Math.round((taxableAmount * otherTaxPercent) / 100);
            grandTotal = taxableAmount + vatAmount + otherTaxAmount;
        }
        return {
            subtotal,
            discount,
            taxableAmount,
            vatPercent,
            vatAmount,
            otherTaxPercent,
            otherTaxAmount,
            totalTax: vatAmount + otherTaxAmount,
            grandTotal,
            pricesIncludeVat,
        };
    }
    async calculateWithSettings(dto) {
        const settings = await this.getSettings();
        const result = this.calculate({
            amount: dto.amount,
            discount: dto.discount,
            vatPercent: dto.vatPercent ?? settings.vatPercent,
            otherTaxPercent: settings.otherTaxPercent,
            pricesIncludeVat: dto.pricesIncludeVat ?? settings.pricesIncludeVat,
            vatEnabled: settings.vatEnabled,
        });
        await this.historyModel.create({
            kind: tax_history_schema_1.TaxHistoryKind.CALCULATION,
            title: 'محاسبه مالیات',
            payload: { input: dto, result },
        });
        return result;
    }
    async listFiscalYears() {
        return this.fiscalModel
            .find({ isDeleted: { $ne: true } })
            .sort({ startDate: -1 })
            .lean();
    }
    async createFiscalYear(dto) {
        if (dto.isCurrent) {
            await this.fiscalModel.updateMany({}, { $set: { isCurrent: false } });
        }
        return this.fiscalModel.create({
            ...dto,
            startDate: new Date(dto.startDate),
            endDate: new Date(dto.endDate),
            status: fiscal_year_schema_1.FiscalYearStatus.OPEN,
        });
    }
    async setCurrentFiscalYear(id) {
        const fy = await this.fiscalModel.findById(id);
        if (!fy || fy.isDeleted)
            throw new common_1.NotFoundException('سال مالی یافت نشد');
        await this.fiscalModel.updateMany({}, { $set: { isCurrent: false } });
        fy.isCurrent = true;
        await fy.save();
        return fy;
    }
    async closeFiscalYear(id) {
        const fy = await this.fiscalModel.findById(id);
        if (!fy || fy.isDeleted)
            throw new common_1.NotFoundException('سال مالی یافت نشد');
        if (fy.status === fiscal_year_schema_1.FiscalYearStatus.CLOSED) {
            throw new common_1.BadRequestException('این سال مالی قبلاً بسته شده است');
        }
        fy.status = fiscal_year_schema_1.FiscalYearStatus.CLOSED;
        fy.isCurrent = false;
        await fy.save();
        await this.historyModel.create({
            kind: tax_history_schema_1.TaxHistoryKind.FISCAL_CLOSE,
            title: `بستن سال مالی ${fy.code}`,
            payload: { fiscalYearId: fy._id, code: fy.code },
        });
        return fy;
    }
    async getCurrentFiscalYear() {
        const current = await this.fiscalModel.findOne({ isCurrent: true, isDeleted: { $ne: true } }).lean();
        if (current)
            return current;
        return this.fiscalModel.findOne({ isDeleted: { $ne: true } }).sort({ startDate: -1 }).lean();
    }
    async history(limit = 50) {
        return this.historyModel
            .find({ isDeleted: { $ne: true } })
            .sort({ createdAt: -1 })
            .limit(limit)
            .lean();
    }
    async taxReportSummary(from, to) {
        return {
            from: from?.toISOString() || null,
            to: to?.toISOString() || null,
            note: 'گزارش کامل از OfficialInvoice در سرویس فاکتور رسمی تجمیع می‌شود',
        };
    }
};
exports.TaxService = TaxService;
exports.TaxService = TaxService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(tax_settings_schema_1.TaxSettings.name)),
    __param(1, (0, mongoose_1.InjectModel)(fiscal_year_schema_1.FiscalYear.name)),
    __param(2, (0, mongoose_1.InjectModel)(tax_history_schema_1.TaxHistory.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], TaxService);
//# sourceMappingURL=tax.service.js.map