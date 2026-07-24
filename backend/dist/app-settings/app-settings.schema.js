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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppSettingsSchema = exports.AppSettings = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let AppSettings = class AppSettings {
    deletePassword;
    editPurchasePassword;
    autoGradeEnabled;
    goldenMinInvoiceCount;
    goldenMinTotalAmount;
    goldenMinPaidInvoices;
};
exports.AppSettings = AppSettings;
__decorate([
    (0, mongoose_1.Prop)({ trim: true, default: 'ario-delete-2026' }),
    __metadata("design:type", String)
], AppSettings.prototype, "deletePassword", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true, default: 'ario-delete-2026' }),
    __metadata("design:type", String)
], AppSettings.prototype, "editPurchasePassword", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], AppSettings.prototype, "autoGradeEnabled", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 5, min: 0 }),
    __metadata("design:type", Number)
], AppSettings.prototype, "goldenMinInvoiceCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 50_000_000, min: 0 }),
    __metadata("design:type", Number)
], AppSettings.prototype, "goldenMinTotalAmount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 3, min: 0 }),
    __metadata("design:type", Number)
], AppSettings.prototype, "goldenMinPaidInvoices", void 0);
exports.AppSettings = AppSettings = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'app_settings' })
], AppSettings);
exports.AppSettingsSchema = mongoose_1.SchemaFactory.createForClass(AppSettings);
//# sourceMappingURL=app-settings.schema.js.map