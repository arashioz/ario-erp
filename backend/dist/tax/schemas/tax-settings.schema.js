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
exports.TaxSettingsSchema = exports.TaxSettings = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let TaxSettings = class TaxSettings {
    vatPercent;
    otherTaxPercent;
    vatEnabled;
    pricesIncludeVat;
    vatPayableAccountCode;
    vatReceivableAccountCode;
    taxOfficeCode;
    taxFileNumber;
    notes;
};
exports.TaxSettings = TaxSettings;
__decorate([
    (0, mongoose_1.Prop)({ default: 10, min: 0, max: 100 }),
    __metadata("design:type", Number)
], TaxSettings.prototype, "vatPercent", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, min: 0, max: 100 }),
    __metadata("design:type", Number)
], TaxSettings.prototype, "otherTaxPercent", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], TaxSettings.prototype, "vatEnabled", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], TaxSettings.prototype, "pricesIncludeVat", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true, default: '2201' }),
    __metadata("design:type", String)
], TaxSettings.prototype, "vatPayableAccountCode", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true, default: '1401' }),
    __metadata("design:type", String)
], TaxSettings.prototype, "vatReceivableAccountCode", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], TaxSettings.prototype, "taxOfficeCode", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], TaxSettings.prototype, "taxFileNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], TaxSettings.prototype, "notes", void 0);
exports.TaxSettings = TaxSettings = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'tax_settings' })
], TaxSettings);
exports.TaxSettingsSchema = mongoose_1.SchemaFactory.createForClass(TaxSettings);
//# sourceMappingURL=tax-settings.schema.js.map