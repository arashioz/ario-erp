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
exports.MarketerCartSchema = exports.MarketerCart = exports.MarketerCartStatus = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const marketer_schema_1 = require("../marketers/marketer.schema");
const customer_schema_1 = require("../customers/customer.schema");
var MarketerCartStatus;
(function (MarketerCartStatus) {
    MarketerCartStatus["ACTIVE"] = "active";
    MarketerCartStatus["ABANDONED"] = "abandoned";
    MarketerCartStatus["CONVERTED"] = "converted";
})(MarketerCartStatus || (exports.MarketerCartStatus = MarketerCartStatus = {}));
let MarketerCart = class MarketerCart {
    marketer;
    customerPhone;
    customerName;
    customer;
    saleType;
    items;
    totalAmount;
    status;
    notes;
    address;
    coords;
    salesPlan;
    discountPercent;
    lastActivityAt;
};
exports.MarketerCart = MarketerCart;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: marketer_schema_1.Marketer.name, required: true, index: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], MarketerCart.prototype, "marketer", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true, index: true }),
    __metadata("design:type", String)
], MarketerCart.prototype, "customerPhone", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], MarketerCart.prototype, "customerName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: customer_schema_1.Customer.name }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], MarketerCart.prototype, "customer", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'wholesale' }),
    __metadata("design:type", String)
], MarketerCart.prototype, "saleType", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [Object], default: [] }),
    __metadata("design:type", Array)
], MarketerCart.prototype, "items", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, min: 0 }),
    __metadata("design:type", Number)
], MarketerCart.prototype, "totalAmount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: MarketerCartStatus, default: MarketerCartStatus.ACTIVE, index: true }),
    __metadata("design:type", String)
], MarketerCart.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], MarketerCart.prototype, "notes", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], MarketerCart.prototype, "address", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], MarketerCart.prototype, "coords", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], MarketerCart.prototype, "salesPlan", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, min: 0, max: 100 }),
    __metadata("design:type", Number)
], MarketerCart.prototype, "discountPercent", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: Date.now }),
    __metadata("design:type", Date)
], MarketerCart.prototype, "lastActivityAt", void 0);
exports.MarketerCart = MarketerCart = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'marketer_carts' })
], MarketerCart);
exports.MarketerCartSchema = mongoose_1.SchemaFactory.createForClass(MarketerCart);
exports.MarketerCartSchema.index({ marketer: 1, customerPhone: 1, status: 1 });
//# sourceMappingURL=marketer-cart.schema.js.map