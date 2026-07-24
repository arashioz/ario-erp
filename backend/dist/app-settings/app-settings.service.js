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
exports.AppSettingsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const app_settings_schema_1 = require("./app-settings.schema");
let AppSettingsService = class AppSettingsService {
    settingsModel;
    constructor(settingsModel) {
        this.settingsModel = settingsModel;
    }
    async onModuleInit() {
        await this.ensureDefaults();
    }
    envFallback(kind) {
        if (kind === 'editPurchase') {
            return process.env.ADMIN_EDIT_PURCHASE_PASSWORD || process.env.ADMIN_DELETE_PASSWORD || 'ario-delete-2026';
        }
        return process.env.ADMIN_DELETE_PASSWORD || 'ario-delete-2026';
    }
    async ensureDefaults() {
        let doc = await this.settingsModel.findOne().exec();
        if (!doc) {
            doc = await this.settingsModel.create({
                deletePassword: this.envFallback('delete'),
                editPurchasePassword: this.envFallback('editPurchase'),
            });
        }
        return doc;
    }
    async getSettings() {
        const doc = await this.ensureDefaults();
        return doc.toObject();
    }
    async getPassword(kind) {
        const doc = await this.ensureDefaults();
        if (kind === 'editPurchase')
            return doc.editPurchasePassword || this.envFallback(kind);
        return doc.deletePassword || this.envFallback(kind);
    }
    async verifyPassword(kind, password) {
        if (!password)
            return false;
        const expected = await this.getPassword(kind);
        return password === expected;
    }
    assertPassword(kind, password) {
        if (!password) {
            throw new common_1.ForbiddenException('رمز الزامی است');
        }
        return this.verifyPassword(kind, password).then((ok) => {
            if (!ok)
                throw new common_1.ForbiddenException('رمز نادرست است');
        });
    }
    async updateSettings(dto) {
        const doc = await this.ensureDefaults();
        if (dto.deletePassword || dto.editPurchasePassword) {
            const current = dto.currentDeletePassword;
            const ok = await this.verifyPassword('delete', current);
            if (!ok)
                throw new common_1.ForbiddenException('رمز فعلی حذف/تنظیمات نادرست است');
        }
        if (dto.deletePassword)
            doc.deletePassword = dto.deletePassword.trim();
        if (dto.editPurchasePassword)
            doc.editPurchasePassword = dto.editPurchasePassword.trim();
        if (dto.autoGradeEnabled !== undefined)
            doc.autoGradeEnabled = dto.autoGradeEnabled;
        if (dto.goldenMinInvoiceCount !== undefined)
            doc.goldenMinInvoiceCount = dto.goldenMinInvoiceCount;
        if (dto.goldenMinTotalAmount !== undefined)
            doc.goldenMinTotalAmount = dto.goldenMinTotalAmount;
        if (dto.goldenMinPaidInvoices !== undefined)
            doc.goldenMinPaidInvoices = dto.goldenMinPaidInvoices;
        await doc.save();
        return doc.toObject();
    }
    async getGradingRules() {
        const doc = await this.ensureDefaults();
        return {
            autoGradeEnabled: doc.autoGradeEnabled,
            goldenMinInvoiceCount: doc.goldenMinInvoiceCount,
            goldenMinTotalAmount: doc.goldenMinTotalAmount,
            goldenMinPaidInvoices: doc.goldenMinPaidInvoices,
        };
    }
};
exports.AppSettingsService = AppSettingsService;
exports.AppSettingsService = AppSettingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(app_settings_schema_1.AppSettings.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], AppSettingsService);
//# sourceMappingURL=app-settings.service.js.map