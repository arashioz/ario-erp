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
exports.OfficialInvoiceSchema = exports.OfficialInvoice = exports.OfficialInvoiceStatus = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
var OfficialInvoiceStatus;
(function (OfficialInvoiceStatus) {
    OfficialInvoiceStatus["DRAFT"] = "draft";
    OfficialInvoiceStatus["ISSUED"] = "issued";
    OfficialInvoiceStatus["PAID"] = "paid";
    OfficialInvoiceStatus["PENDING"] = "pending";
    OfficialInvoiceStatus["CANCELLED"] = "cancelled";
    OfficialInvoiceStatus["RETURNED"] = "returned";
    OfficialInvoiceStatus["ARCHIVED"] = "archived";
})(OfficialInvoiceStatus || (exports.OfficialInvoiceStatus = OfficialInvoiceStatus = {}));
let OfficialInvoice = class OfficialInvoice {
    invoiceNumber;
    sequentialNumber;
    fiscalYear;
    invoiceDate;
    dueDate;
    status;
    customer;
    customerName;
    customerNationalId;
    customerEconomicCode;
    customerPostalCode;
    customerAddress;
    customerPhone;
    companyName;
    companyNationalId;
    companyEconomicCode;
    companyPostalCode;
    companyAddress;
    companyPhone;
    items;
    subtotal;
    discountTotal;
    taxTotal;
    vatTotal;
    shippingCost;
    finalAmount;
    currency;
    notes;
    attachments;
    proformaId;
    saleInvoiceId;
    moodianSubmissionId;
    moodianStatus;
    qrPayload;
    accountingPosted;
    createdBy;
    issuedBy;
    cancelledBy;
    issuedAt;
    cancelledAt;
    isDeleted;
    deletedAt;
};
exports.OfficialInvoice = OfficialInvoice;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true, trim: true }),
    __metadata("design:type", String)
], OfficialInvoice.prototype, "invoiceNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], OfficialInvoice.prototype, "sequentialNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], OfficialInvoice.prototype, "fiscalYear", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: Date, default: Date.now }),
    __metadata("design:type", Date)
], OfficialInvoice.prototype, "invoiceDate", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], OfficialInvoice.prototype, "dueDate", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: OfficialInvoiceStatus, default: OfficialInvoiceStatus.DRAFT }),
    __metadata("design:type", String)
], OfficialInvoice.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Customer' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], OfficialInvoice.prototype, "customer", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true, required: true }),
    __metadata("design:type", String)
], OfficialInvoice.prototype, "customerName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], OfficialInvoice.prototype, "customerNationalId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], OfficialInvoice.prototype, "customerEconomicCode", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], OfficialInvoice.prototype, "customerPostalCode", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], OfficialInvoice.prototype, "customerAddress", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], OfficialInvoice.prototype, "customerPhone", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], OfficialInvoice.prototype, "companyName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], OfficialInvoice.prototype, "companyNationalId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], OfficialInvoice.prototype, "companyEconomicCode", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], OfficialInvoice.prototype, "companyPostalCode", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], OfficialInvoice.prototype, "companyAddress", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], OfficialInvoice.prototype, "companyPhone", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [Object], default: [] }),
    __metadata("design:type", Array)
], OfficialInvoice.prototype, "items", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, min: 0 }),
    __metadata("design:type", Number)
], OfficialInvoice.prototype, "subtotal", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, min: 0 }),
    __metadata("design:type", Number)
], OfficialInvoice.prototype, "discountTotal", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, min: 0 }),
    __metadata("design:type", Number)
], OfficialInvoice.prototype, "taxTotal", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, min: 0 }),
    __metadata("design:type", Number)
], OfficialInvoice.prototype, "vatTotal", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, min: 0 }),
    __metadata("design:type", Number)
], OfficialInvoice.prototype, "shippingCost", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, min: 0 }),
    __metadata("design:type", Number)
], OfficialInvoice.prototype, "finalAmount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true, default: 'IRR' }),
    __metadata("design:type", String)
], OfficialInvoice.prototype, "currency", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], OfficialInvoice.prototype, "notes", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [String], default: [] }),
    __metadata("design:type", Array)
], OfficialInvoice.prototype, "attachments", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'ProformaInvoice' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], OfficialInvoice.prototype, "proformaId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'SaleInvoice' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], OfficialInvoice.prototype, "saleInvoiceId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'MoodianSubmission' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], OfficialInvoice.prototype, "moodianSubmissionId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], OfficialInvoice.prototype, "moodianStatus", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], OfficialInvoice.prototype, "qrPayload", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], OfficialInvoice.prototype, "accountingPosted", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'AdminUser' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], OfficialInvoice.prototype, "createdBy", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'AdminUser' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], OfficialInvoice.prototype, "issuedBy", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'AdminUser' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], OfficialInvoice.prototype, "cancelledBy", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], OfficialInvoice.prototype, "issuedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], OfficialInvoice.prototype, "cancelledAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], OfficialInvoice.prototype, "isDeleted", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], OfficialInvoice.prototype, "deletedAt", void 0);
exports.OfficialInvoice = OfficialInvoice = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'official_invoices' })
], OfficialInvoice);
exports.OfficialInvoiceSchema = mongoose_1.SchemaFactory.createForClass(OfficialInvoice);
exports.OfficialInvoiceSchema.index({ status: 1, invoiceDate: -1 });
exports.OfficialInvoiceSchema.index({ fiscalYear: 1, sequentialNumber: 1 }, { unique: true });
exports.OfficialInvoiceSchema.index({ customer: 1 });
exports.OfficialInvoiceSchema.index({ isDeleted: 1 });
//# sourceMappingURL=official-invoice.schema.js.map