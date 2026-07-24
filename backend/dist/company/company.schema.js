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
exports.CompanyProfileSchema = exports.CompanyProfile = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let CompanyProfile = class CompanyProfile {
    name;
    nameEn;
    nationalId;
    economicCode;
    registrationNumber;
    postalCode;
    address;
    phone;
    fax;
    email;
    website;
    logoUrl;
    defaultCurrency;
    defaultVatPercent;
    stampNote;
};
exports.CompanyProfile = CompanyProfile;
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true, default: 'آریو قند' }),
    __metadata("design:type", String)
], CompanyProfile.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], CompanyProfile.prototype, "nameEn", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], CompanyProfile.prototype, "nationalId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], CompanyProfile.prototype, "economicCode", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], CompanyProfile.prototype, "registrationNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], CompanyProfile.prototype, "postalCode", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], CompanyProfile.prototype, "address", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], CompanyProfile.prototype, "phone", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], CompanyProfile.prototype, "fax", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], CompanyProfile.prototype, "email", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], CompanyProfile.prototype, "website", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], CompanyProfile.prototype, "logoUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true, default: 'IRR' }),
    __metadata("design:type", String)
], CompanyProfile.prototype, "defaultCurrency", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 10 }),
    __metadata("design:type", Number)
], CompanyProfile.prototype, "defaultVatPercent", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], CompanyProfile.prototype, "stampNote", void 0);
exports.CompanyProfile = CompanyProfile = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'company_profile' })
], CompanyProfile);
exports.CompanyProfileSchema = mongoose_1.SchemaFactory.createForClass(CompanyProfile);
//# sourceMappingURL=company.schema.js.map