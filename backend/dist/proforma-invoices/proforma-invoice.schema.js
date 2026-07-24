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
exports.ProformaInvoiceSchema = exports.ProformaInvoice = exports.ProformaStatus = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
var ProformaStatus;
(function (ProformaStatus) {
    ProformaStatus["DRAFT"] = "draft";
    ProformaStatus["SENT"] = "sent";
    ProformaStatus["ACCEPTED"] = "accepted";
    ProformaStatus["REJECTED"] = "rejected";
    ProformaStatus["CONVERTED"] = "converted";
    ProformaStatus["EXPIRED"] = "expired";
    ProformaStatus["CANCELLED"] = "cancelled";
})(ProformaStatus || (exports.ProformaStatus = ProformaStatus = {}));
let ProformaInvoice = class ProformaInvoice {
    proformaNumber;
    date;
    validUntil;
    status;
    customer;
    customerName;
    customerPhone;
    customerAddress;
    customerNationalId;
    customerEconomicCode;
    items;
    subtotal;
    discountTotal;
    vatTotal;
    shippingCost;
    finalAmount;
    currency;
    notes;
    convertedOfficialInvoiceId;
    isDeleted;
    deletedAt;
};
exports.ProformaInvoice = ProformaInvoice;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true, trim: true }),
    __metadata("design:type", String)
], ProformaInvoice.prototype, "proformaNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: Date, default: Date.now }),
    __metadata("design:type", Date)
], ProformaInvoice.prototype, "date", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], ProformaInvoice.prototype, "validUntil", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: ProformaStatus, default: ProformaStatus.DRAFT }),
    __metadata("design:type", String)
], ProformaInvoice.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Customer' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], ProformaInvoice.prototype, "customer", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], ProformaInvoice.prototype, "customerName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], ProformaInvoice.prototype, "customerPhone", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], ProformaInvoice.prototype, "customerAddress", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], ProformaInvoice.prototype, "customerNationalId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], ProformaInvoice.prototype, "customerEconomicCode", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [Object], default: [] }),
    __metadata("design:type", Array)
], ProformaInvoice.prototype, "items", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], ProformaInvoice.prototype, "subtotal", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], ProformaInvoice.prototype, "discountTotal", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], ProformaInvoice.prototype, "vatTotal", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], ProformaInvoice.prototype, "shippingCost", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], ProformaInvoice.prototype, "finalAmount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true, default: 'IRR' }),
    __metadata("design:type", String)
], ProformaInvoice.prototype, "currency", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], ProformaInvoice.prototype, "notes", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'OfficialInvoice' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], ProformaInvoice.prototype, "convertedOfficialInvoiceId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], ProformaInvoice.prototype, "isDeleted", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], ProformaInvoice.prototype, "deletedAt", void 0);
exports.ProformaInvoice = ProformaInvoice = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'proforma_invoices' })
], ProformaInvoice);
exports.ProformaInvoiceSchema = mongoose_1.SchemaFactory.createForClass(ProformaInvoice);
exports.ProformaInvoiceSchema.index({ status: 1, date: -1 });
exports.ProformaInvoiceSchema.index({ isDeleted: 1 });
//# sourceMappingURL=proforma-invoice.schema.js.map