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
exports.LedgerEntrySchema = exports.LedgerEntry = exports.LedgerRefType = exports.PaymentMethodType = exports.LedgerDirection = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
var LedgerDirection;
(function (LedgerDirection) {
    LedgerDirection["DEBIT"] = "debit";
    LedgerDirection["CREDIT"] = "credit";
})(LedgerDirection || (exports.LedgerDirection = LedgerDirection = {}));
var PaymentMethodType;
(function (PaymentMethodType) {
    PaymentMethodType["CASH"] = "cash";
    PaymentMethodType["CARD"] = "card";
    PaymentMethodType["BANK_TRANSFER"] = "bank_transfer";
    PaymentMethodType["CHEQUE"] = "cheque";
    PaymentMethodType["ONLINE"] = "online";
    PaymentMethodType["OTHER"] = "other";
})(PaymentMethodType || (exports.PaymentMethodType = PaymentMethodType = {}));
var LedgerRefType;
(function (LedgerRefType) {
    LedgerRefType["MANUAL"] = "manual";
    LedgerRefType["SALE_INVOICE"] = "sale_invoice";
    LedgerRefType["PURCHASE_INVOICE"] = "purchase_invoice";
    LedgerRefType["OFFICIAL_INVOICE"] = "official_invoice";
    LedgerRefType["EXPENSE"] = "expense";
    LedgerRefType["INCOME"] = "income";
    LedgerRefType["PAYMENT"] = "payment";
    LedgerRefType["RECEIPT"] = "receipt";
    LedgerRefType["JOURNAL"] = "journal";
    LedgerRefType["OPENING"] = "opening";
    LedgerRefType["RETURN"] = "return";
    LedgerRefType["WITHDRAWAL"] = "withdrawal";
    LedgerRefType["SALARY"] = "salary";
    LedgerRefType["INVENTORY_ADJUSTMENT"] = "inventory_adjustment";
})(LedgerRefType || (exports.LedgerRefType = LedgerRefType = {}));
let LedgerEntry = class LedgerEntry {
    entryNumber;
    date;
    account;
    direction;
    amount;
    description;
    refType;
    refId;
    cashbox;
    bankAccount;
    customer;
    paymentMethod;
    balanceAfter;
    createdBy;
};
exports.LedgerEntry = LedgerEntry;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], LedgerEntry.prototype, "entryNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, default: () => new Date() }),
    __metadata("design:type", Date)
], LedgerEntry.prototype, "date", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Account', required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], LedgerEntry.prototype, "account", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: LedgerDirection, required: true }),
    __metadata("design:type", String)
], LedgerEntry.prototype, "direction", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, min: 0 }),
    __metadata("design:type", Number)
], LedgerEntry.prototype, "amount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], LedgerEntry.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: LedgerRefType, default: LedgerRefType.MANUAL }),
    __metadata("design:type", String)
], LedgerEntry.prototype, "refType", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], LedgerEntry.prototype, "refId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Cashbox' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], LedgerEntry.prototype, "cashbox", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'BankAccount' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], LedgerEntry.prototype, "bankAccount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Customer' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], LedgerEntry.prototype, "customer", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: PaymentMethodType }),
    __metadata("design:type", String)
], LedgerEntry.prototype, "paymentMethod", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], LedgerEntry.prototype, "balanceAfter", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], LedgerEntry.prototype, "createdBy", void 0);
exports.LedgerEntry = LedgerEntry = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], LedgerEntry);
exports.LedgerEntrySchema = mongoose_1.SchemaFactory.createForClass(LedgerEntry);
exports.LedgerEntrySchema.index({ date: -1 });
exports.LedgerEntrySchema.index({ account: 1, date: -1 });
exports.LedgerEntrySchema.index({ cashbox: 1, date: -1 });
exports.LedgerEntrySchema.index({ bankAccount: 1, date: -1 });
exports.LedgerEntrySchema.index({ customer: 1, date: -1 });
//# sourceMappingURL=ledger-entry.schema.js.map