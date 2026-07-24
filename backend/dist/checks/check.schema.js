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
exports.CheckSchema = exports.Check = exports.CheckStatus = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
var CheckStatus;
(function (CheckStatus) {
    CheckStatus["PENDING"] = "pending";
    CheckStatus["PAID"] = "paid";
    CheckStatus["BOUNCED"] = "bounced";
    CheckStatus["CANCELLED"] = "cancelled";
})(CheckStatus || (exports.CheckStatus = CheckStatus = {}));
let Check = class Check {
    checkNumber;
    amount;
    dueDate;
    customer;
    customerName;
    customerPhone;
    bankName;
    status;
    saleInvoice;
    notes;
    paidAt;
};
exports.Check = Check;
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], Check.prototype, "checkNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, min: 0 }),
    __metadata("design:type", Number)
], Check.prototype, "amount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Date)
], Check.prototype, "dueDate", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Customer' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Check.prototype, "customer", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], Check.prototype, "customerName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], Check.prototype, "customerPhone", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], Check.prototype, "bankName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: CheckStatus, default: CheckStatus.PENDING }),
    __metadata("design:type", String)
], Check.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'SaleInvoice' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Check.prototype, "saleInvoice", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], Check.prototype, "notes", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], Check.prototype, "paidAt", void 0);
exports.Check = Check = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Check);
exports.CheckSchema = mongoose_1.SchemaFactory.createForClass(Check);
//# sourceMappingURL=check.schema.js.map