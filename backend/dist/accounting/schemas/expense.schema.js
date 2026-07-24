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
exports.ExpenseSchema = exports.Expense = exports.DocStatus = exports.ExpenseCategory = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
var ExpenseCategory;
(function (ExpenseCategory) {
    ExpenseCategory["SALARY"] = "salary";
    ExpenseCategory["TRANSPORTATION"] = "transportation";
    ExpenseCategory["PACKAGING"] = "packaging";
    ExpenseCategory["ELECTRICITY"] = "electricity";
    ExpenseCategory["WATER"] = "water";
    ExpenseCategory["GAS"] = "gas";
    ExpenseCategory["UTILITIES"] = "utilities";
    ExpenseCategory["OFFICE"] = "office";
    ExpenseCategory["PRODUCTION"] = "production";
    ExpenseCategory["MARKETING"] = "marketing";
    ExpenseCategory["MAINTENANCE"] = "maintenance";
    ExpenseCategory["INSURANCE"] = "insurance";
    ExpenseCategory["TAX"] = "tax";
    ExpenseCategory["OTHER"] = "other";
})(ExpenseCategory || (exports.ExpenseCategory = ExpenseCategory = {}));
var DocStatus;
(function (DocStatus) {
    DocStatus["DRAFT"] = "draft";
    DocStatus["POSTED"] = "posted";
    DocStatus["CANCELLED"] = "cancelled";
})(DocStatus || (exports.DocStatus = DocStatus = {}));
let Expense = class Expense {
    expenseNumber;
    date;
    category;
    amount;
    description;
    status;
    cashbox;
    bankAccount;
    expenseAccount;
    payee;
};
exports.Expense = Expense;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], Expense.prototype, "expenseNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, default: () => new Date() }),
    __metadata("design:type", Date)
], Expense.prototype, "date", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: ExpenseCategory, required: true }),
    __metadata("design:type", String)
], Expense.prototype, "category", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, min: 0 }),
    __metadata("design:type", Number)
], Expense.prototype, "amount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], Expense.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: DocStatus, default: DocStatus.POSTED }),
    __metadata("design:type", String)
], Expense.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Cashbox' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Expense.prototype, "cashbox", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'BankAccount' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Expense.prototype, "bankAccount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Account' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Expense.prototype, "expenseAccount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], Expense.prototype, "payee", void 0);
exports.Expense = Expense = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Expense);
exports.ExpenseSchema = mongoose_1.SchemaFactory.createForClass(Expense);
//# sourceMappingURL=expense.schema.js.map