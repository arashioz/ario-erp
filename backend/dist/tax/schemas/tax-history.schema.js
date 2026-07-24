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
exports.TaxHistorySchema = exports.TaxHistory = exports.TaxHistoryKind = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
var TaxHistoryKind;
(function (TaxHistoryKind) {
    TaxHistoryKind["CALCULATION"] = "calculation";
    TaxHistoryKind["SETTINGS_CHANGE"] = "settings_change";
    TaxHistoryKind["REPORT"] = "report";
    TaxHistoryKind["FISCAL_CLOSE"] = "fiscal_close";
})(TaxHistoryKind || (exports.TaxHistoryKind = TaxHistoryKind = {}));
let TaxHistory = class TaxHistory {
    kind;
    title;
    payload;
    actorId;
    actorName;
    isDeleted;
    deletedAt;
};
exports.TaxHistory = TaxHistory;
__decorate([
    (0, mongoose_1.Prop)({ enum: TaxHistoryKind, required: true }),
    __metadata("design:type", String)
], TaxHistory.prototype, "kind", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], TaxHistory.prototype, "title", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object, default: {} }),
    __metadata("design:type", Object)
], TaxHistory.prototype, "payload", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'AdminUser' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], TaxHistory.prototype, "actorId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], TaxHistory.prototype, "actorName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], TaxHistory.prototype, "isDeleted", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], TaxHistory.prototype, "deletedAt", void 0);
exports.TaxHistory = TaxHistory = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'tax_history' })
], TaxHistory);
exports.TaxHistorySchema = mongoose_1.SchemaFactory.createForClass(TaxHistory);
exports.TaxHistorySchema.index({ kind: 1, createdAt: -1 });
//# sourceMappingURL=tax-history.schema.js.map