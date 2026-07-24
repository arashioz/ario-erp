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
exports.FestivalSchema = exports.Festival = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const sales_plan_schema_1 = require("../sales-plans/sales-plan.schema");
let Festival = class Festival {
    name;
    description;
    startDate;
    endDate;
    pricingModel;
    wholesalePercentage;
    retailPercentage;
    discountPercent;
    fixedPrices;
    packageRules;
    customerType;
    priority;
    isActive;
    linkedSalesPlan;
};
exports.Festival = Festival;
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], Festival.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], Festival.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Date)
], Festival.prototype, "startDate", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Date)
], Festival.prototype, "endDate", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: sales_plan_schema_1.PricingModel, required: true }),
    __metadata("design:type", String)
], Festival.prototype, "pricingModel", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 0 }),
    __metadata("design:type", Number)
], Festival.prototype, "wholesalePercentage", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 0 }),
    __metadata("design:type", Number)
], Festival.prototype, "retailPercentage", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 0, max: 100, default: 0 }),
    __metadata("design:type", Number)
], Festival.prototype, "discountPercent", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [sales_plan_schema_1.FixedPriceItem], default: [] }),
    __metadata("design:type", Array)
], Festival.prototype, "fixedPrices", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [sales_plan_schema_1.PackageRule], default: [] }),
    __metadata("design:type", Array)
], Festival.prototype, "packageRules", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: ['retail', 'wholesale', 'both'], default: 'both' }),
    __metadata("design:type", String)
], Festival.prototype, "customerType", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], Festival.prototype, "priority", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], Festival.prototype, "isActive", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'SalesPlan' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Festival.prototype, "linkedSalesPlan", void 0);
exports.Festival = Festival = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Festival);
exports.FestivalSchema = mongoose_1.SchemaFactory.createForClass(Festival);
exports.FestivalSchema.index({ startDate: 1, endDate: 1, isActive: 1 });
//# sourceMappingURL=festival.schema.js.map