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
exports.AccPaymentSchema = exports.AccPayment = exports.PaymentStatus = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const ledger_entry_schema_1 = require("./ledger-entry.schema");
const expense_schema_1 = require("./expense.schema");
var PaymentStatus;
(function (PaymentStatus) {
    PaymentStatus["PENDING"] = "pending";
    PaymentStatus["PARTIAL"] = "partial";
    PaymentStatus["PAID"] = "paid";
    PaymentStatus["CANCELLED"] = "cancelled";
})(PaymentStatus || (exports.PaymentStatus = PaymentStatus = {}));
let AccPayment = class AccPayment {
    paymentNumber;
    date;
    kind;
    amount;
    method;
    status;
    customer;
    supplier;
    partyName;
    purchaseInvoiceId;
    cashbox;
    bankAccount;
    saleInvoiceId;
    description;
    docStatus;
    paidAmount;
    remainingAmount;
};
exports.AccPayment = AccPayment;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], AccPayment.prototype, "paymentNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, default: () => new Date() }),
    __metadata("design:type", Date)
], AccPayment.prototype, "date", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: ['payment', 'receipt'], required: true }),
    __metadata("design:type", String)
], AccPayment.prototype, "kind", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, min: 0 }),
    __metadata("design:type", Number)
], AccPayment.prototype, "amount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: ledger_entry_schema_1.PaymentMethodType, required: true }),
    __metadata("design:type", String)
], AccPayment.prototype, "method", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: PaymentStatus, default: PaymentStatus.PAID }),
    __metadata("design:type", String)
], AccPayment.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Customer' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], AccPayment.prototype, "customer", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Supplier' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], AccPayment.prototype, "supplier", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], AccPayment.prototype, "partyName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'PurchaseInvoice' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], AccPayment.prototype, "purchaseInvoiceId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Cashbox' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], AccPayment.prototype, "cashbox", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'BankAccount' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], AccPayment.prototype, "bankAccount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], AccPayment.prototype, "saleInvoiceId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], AccPayment.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: expense_schema_1.DocStatus, default: expense_schema_1.DocStatus.POSTED }),
    __metadata("design:type", String)
], AccPayment.prototype, "docStatus", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], AccPayment.prototype, "paidAmount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], AccPayment.prototype, "remainingAmount", void 0);
exports.AccPayment = AccPayment = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], AccPayment);
exports.AccPaymentSchema = mongoose_1.SchemaFactory.createForClass(AccPayment);
//# sourceMappingURL=payment.schema.js.map