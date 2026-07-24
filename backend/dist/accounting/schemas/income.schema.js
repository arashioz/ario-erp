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
exports.IncomeSchema = exports.Income = exports.IncomeCategory = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const expense_schema_1 = require("./expense.schema");
var IncomeCategory;
(function (IncomeCategory) {
    IncomeCategory["SALES"] = "sales";
    IncomeCategory["SERVICES"] = "services";
    IncomeCategory["OTHER"] = "other";
})(IncomeCategory || (exports.IncomeCategory = IncomeCategory = {}));
let Income = class Income {
    incomeNumber;
    date;
    category;
    amount;
    description;
    status;
    cashbox;
    bankAccount;
    customer;
};
exports.Income = Income;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], Income.prototype, "incomeNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, default: () => new Date() }),
    __metadata("design:type", Date)
], Income.prototype, "date", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: IncomeCategory, required: true }),
    __metadata("design:type", String)
], Income.prototype, "category", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, min: 0 }),
    __metadata("design:type", Number)
], Income.prototype, "amount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], Income.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: expense_schema_1.DocStatus, default: expense_schema_1.DocStatus.POSTED }),
    __metadata("design:type", String)
], Income.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Cashbox' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Income.prototype, "cashbox", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'BankAccount' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Income.prototype, "bankAccount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Customer' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Income.prototype, "customer", void 0);
exports.Income = Income = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Income);
exports.IncomeSchema = mongoose_1.SchemaFactory.createForClass(Income);
//# sourceMappingURL=income.schema.js.map