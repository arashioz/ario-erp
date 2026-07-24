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
exports.SaleInvoiceSchema = exports.SaleInvoice = exports.InvoicePaymentStatus = exports.SaleType = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
var SaleType;
(function (SaleType) {
    SaleType["WHOLESALE"] = "wholesale";
    SaleType["RETAIL"] = "retail";
    SaleType["SUPERMARKET"] = "supermarket";
})(SaleType || (exports.SaleType = SaleType = {}));
var InvoicePaymentStatus;
(function (InvoicePaymentStatus) {
    InvoicePaymentStatus["UNPAID"] = "unpaid";
    InvoicePaymentStatus["PARTIAL"] = "partial";
    InvoicePaymentStatus["PAID"] = "paid";
})(InvoicePaymentStatus || (exports.InvoicePaymentStatus = InvoicePaymentStatus = {}));
let SaleInvoice = class SaleInvoice {
    invoiceNumber;
    date;
    customer;
    saleType;
    totalAmount;
    totalQuantity;
    totalCost;
    profit;
    profitPercent;
    items;
    paymentMethod;
    payments;
    paymentStatus;
    paymentDueDate;
    paidAt;
    notes;
    marketer;
    order;
};
exports.SaleInvoice = SaleInvoice;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true, trim: true }),
    __metadata("design:type", String)
], SaleInvoice.prototype, "invoiceNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: Date, default: Date.now }),
    __metadata("design:type", Date)
], SaleInvoice.prototype, "date", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: mongoose_2.Types.ObjectId, ref: 'Customer' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], SaleInvoice.prototype, "customer", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, enum: SaleType, default: SaleType.RETAIL }),
    __metadata("design:type", String)
], SaleInvoice.prototype, "saleType", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, min: 0, default: 0 }),
    __metadata("design:type", Number)
], SaleInvoice.prototype, "totalAmount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, min: 0, default: 0 }),
    __metadata("design:type", Number)
], SaleInvoice.prototype, "totalQuantity", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 0, default: 0 }),
    __metadata("design:type", Number)
], SaleInvoice.prototype, "totalCost", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], SaleInvoice.prototype, "profit", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], SaleInvoice.prototype, "profitPercent", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [Object], required: true, default: [] }),
    __metadata("design:type", Array)
], SaleInvoice.prototype, "items", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], SaleInvoice.prototype, "paymentMethod", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object, default: () => ({ cashAmount: 0, cardAmount: 0, checkAmount: 0, creditAmount: 0 }) }),
    __metadata("design:type", Object)
], SaleInvoice.prototype, "payments", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: InvoicePaymentStatus, default: InvoicePaymentStatus.UNPAID }),
    __metadata("design:type", String)
], SaleInvoice.prototype, "paymentStatus", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], SaleInvoice.prototype, "paymentDueDate", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], SaleInvoice.prototype, "paidAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], SaleInvoice.prototype, "notes", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Marketer' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], SaleInvoice.prototype, "marketer", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Order' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], SaleInvoice.prototype, "order", void 0);
exports.SaleInvoice = SaleInvoice = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], SaleInvoice);
exports.SaleInvoiceSchema = mongoose_1.SchemaFactory.createForClass(SaleInvoice);
exports.SaleInvoiceSchema.index({ paymentStatus: 1, paymentDueDate: 1 });
exports.SaleInvoiceSchema.index({ date: -1 });
//# sourceMappingURL=sale-invoice.schema.js.map