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
exports.CustomerSchema = exports.Customer = exports.CustomerGradeMode = exports.CustomerGrade = exports.CustomerType = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
var CustomerType;
(function (CustomerType) {
    CustomerType["RETAIL"] = "retail";
    CustomerType["WHOLESALE"] = "wholesale";
})(CustomerType || (exports.CustomerType = CustomerType = {}));
var CustomerGrade;
(function (CustomerGrade) {
    CustomerGrade["REGULAR"] = "regular";
    CustomerGrade["SILVER"] = "silver";
    CustomerGrade["GOLDEN"] = "golden";
})(CustomerGrade || (exports.CustomerGrade = CustomerGrade = {}));
var CustomerGradeMode;
(function (CustomerGradeMode) {
    CustomerGradeMode["AUTO"] = "auto";
    CustomerGradeMode["MANUAL"] = "manual";
})(CustomerGradeMode || (exports.CustomerGradeMode = CustomerGradeMode = {}));
let Customer = class Customer {
    name;
    phone;
    address;
    nationalId;
    economicCode;
    postalCode;
    companyName;
    customerType;
    discountPercent;
    planWholesalePercentage;
    planRetailPercentage;
    salesPlan;
    notes;
    isActive;
    creditLimit;
    grade;
    gradeMode;
    gradeUpdatedAt;
    totalInvoiceCount;
    totalPurchaseAmount;
    paidInvoiceCount;
};
exports.Customer = Customer;
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], Customer.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true, trim: true }),
    __metadata("design:type", String)
], Customer.prototype, "phone", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], Customer.prototype, "address", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], Customer.prototype, "nationalId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], Customer.prototype, "economicCode", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], Customer.prototype, "postalCode", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], Customer.prototype, "companyName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: CustomerType, default: CustomerType.RETAIL }),
    __metadata("design:type", String)
], Customer.prototype, "customerType", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, min: 0, max: 100 }),
    __metadata("design:type", Number)
], Customer.prototype, "discountPercent", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 0 }),
    __metadata("design:type", Number)
], Customer.prototype, "planWholesalePercentage", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 0 }),
    __metadata("design:type", Number)
], Customer.prototype, "planRetailPercentage", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'SalesPlan' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Customer.prototype, "salesPlan", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], Customer.prototype, "notes", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], Customer.prototype, "isActive", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, min: 0 }),
    __metadata("design:type", Number)
], Customer.prototype, "creditLimit", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: CustomerGrade, default: CustomerGrade.REGULAR, index: true }),
    __metadata("design:type", String)
], Customer.prototype, "grade", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: CustomerGradeMode, default: CustomerGradeMode.AUTO }),
    __metadata("design:type", String)
], Customer.prototype, "gradeMode", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date }),
    __metadata("design:type", Date)
], Customer.prototype, "gradeUpdatedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, min: 0 }),
    __metadata("design:type", Number)
], Customer.prototype, "totalInvoiceCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, min: 0 }),
    __metadata("design:type", Number)
], Customer.prototype, "totalPurchaseAmount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, min: 0 }),
    __metadata("design:type", Number)
], Customer.prototype, "paidInvoiceCount", void 0);
exports.Customer = Customer = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Customer);
exports.CustomerSchema = mongoose_1.SchemaFactory.createForClass(Customer);
//# sourceMappingURL=customer.schema.js.map