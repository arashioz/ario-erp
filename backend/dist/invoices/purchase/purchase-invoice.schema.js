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
exports.PurchaseInvoiceSchema = exports.PurchaseInvoice = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let PurchaseInvoice = class PurchaseInvoice {
    invoiceNumber;
    date;
    supplier;
    supplierId;
    totalAmount;
    paidAmount;
    paymentStatus;
    totalQuantity;
    items;
    isApplied;
};
exports.PurchaseInvoice = PurchaseInvoice;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true, trim: true }),
    __metadata("design:type", String)
], PurchaseInvoice.prototype, "invoiceNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: Date, default: Date.now }),
    __metadata("design:type", Date)
], PurchaseInvoice.prototype, "date", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], PurchaseInvoice.prototype, "supplier", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Supplier' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], PurchaseInvoice.prototype, "supplierId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, min: 0, default: 0 }),
    __metadata("design:type", Number)
], PurchaseInvoice.prototype, "totalAmount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 0, default: 0 }),
    __metadata("design:type", Number)
], PurchaseInvoice.prototype, "paidAmount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: ['unpaid', 'partial', 'paid'], default: 'unpaid' }),
    __metadata("design:type", String)
], PurchaseInvoice.prototype, "paymentStatus", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, min: 0, default: 0 }),
    __metadata("design:type", Number)
], PurchaseInvoice.prototype, "totalQuantity", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [Object], required: true, default: [] }),
    __metadata("design:type", Array)
], PurchaseInvoice.prototype, "items", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], PurchaseInvoice.prototype, "isApplied", void 0);
exports.PurchaseInvoice = PurchaseInvoice = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], PurchaseInvoice);
exports.PurchaseInvoiceSchema = mongoose_1.SchemaFactory.createForClass(PurchaseInvoice);
//# sourceMappingURL=purchase-invoice.schema.js.map