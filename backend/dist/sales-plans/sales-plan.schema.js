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
exports.SalesPlanSchema = exports.SalesPlan = exports.PackageRule = exports.PackageRuleItem = exports.FixedPriceItem = exports.PricingModel = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
var PricingModel;
(function (PricingModel) {
    PricingModel["FIXED"] = "fixed";
    PricingModel["PERCENTAGE"] = "percentage";
    PricingModel["PACKAGE"] = "package";
})(PricingModel || (exports.PricingModel = PricingModel = {}));
let FixedPriceItem = class FixedPriceItem {
    product;
    wholesalePrice;
    retailPrice;
};
exports.FixedPriceItem = FixedPriceItem;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Product', required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], FixedPriceItem.prototype, "product", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 0 }),
    __metadata("design:type", Number)
], FixedPriceItem.prototype, "wholesalePrice", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 0 }),
    __metadata("design:type", Number)
], FixedPriceItem.prototype, "retailPrice", void 0);
exports.FixedPriceItem = FixedPriceItem = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], FixedPriceItem);
let PackageRuleItem = class PackageRuleItem {
    product;
    minQuantity;
};
exports.PackageRuleItem = PackageRuleItem;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Product', required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], PackageRuleItem.prototype, "product", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, min: 1 }),
    __metadata("design:type", Number)
], PackageRuleItem.prototype, "minQuantity", void 0);
exports.PackageRuleItem = PackageRuleItem = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], PackageRuleItem);
let PackageRule = class PackageRule {
    name;
    items;
    discountPercent;
    fixedPackagePrice;
};
exports.PackageRule = PackageRule;
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], PackageRule.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [PackageRuleItem], default: [] }),
    __metadata("design:type", Array)
], PackageRule.prototype, "items", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 0, max: 100 }),
    __metadata("design:type", Number)
], PackageRule.prototype, "discountPercent", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 0 }),
    __metadata("design:type", Number)
], PackageRule.prototype, "fixedPackagePrice", void 0);
exports.PackageRule = PackageRule = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], PackageRule);
let SalesPlan = class SalesPlan {
    name;
    description;
    pricingModel;
    wholesalePercentage;
    retailPercentage;
    discountPercent;
    fixedPrices;
    packageRules;
    customerType;
    isActive;
    isSuggested;
    suggestionReason;
};
exports.SalesPlan = SalesPlan;
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], SalesPlan.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], SalesPlan.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: PricingModel, required: true }),
    __metadata("design:type", String)
], SalesPlan.prototype, "pricingModel", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 0 }),
    __metadata("design:type", Number)
], SalesPlan.prototype, "wholesalePercentage", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 0 }),
    __metadata("design:type", Number)
], SalesPlan.prototype, "retailPercentage", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 0, max: 100, default: 0 }),
    __metadata("design:type", Number)
], SalesPlan.prototype, "discountPercent", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [FixedPriceItem], default: [] }),
    __metadata("design:type", Array)
], SalesPlan.prototype, "fixedPrices", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [PackageRule], default: [] }),
    __metadata("design:type", Array)
], SalesPlan.prototype, "packageRules", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: ['retail', 'wholesale', 'both'], default: 'both' }),
    __metadata("design:type", String)
], SalesPlan.prototype, "customerType", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], SalesPlan.prototype, "isActive", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], SalesPlan.prototype, "isSuggested", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], SalesPlan.prototype, "suggestionReason", void 0);
exports.SalesPlan = SalesPlan = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], SalesPlan);
exports.SalesPlanSchema = mongoose_1.SchemaFactory.createForClass(SalesPlan);
//# sourceMappingURL=sales-plan.schema.js.map