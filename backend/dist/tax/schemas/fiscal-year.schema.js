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
exports.FiscalYearSchema = exports.FiscalYear = exports.FiscalYearStatus = void 0;
const mongoose_1 = require("@nestjs/mongoose");
var FiscalYearStatus;
(function (FiscalYearStatus) {
    FiscalYearStatus["OPEN"] = "open";
    FiscalYearStatus["CLOSED"] = "closed";
})(FiscalYearStatus || (exports.FiscalYearStatus = FiscalYearStatus = {}));
let FiscalYear = class FiscalYear {
    code;
    title;
    startDate;
    endDate;
    status;
    isCurrent;
    isDeleted;
    deletedAt;
};
exports.FiscalYear = FiscalYear;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true, trim: true }),
    __metadata("design:type", String)
], FiscalYear.prototype, "code", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], FiscalYear.prototype, "title", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: Date }),
    __metadata("design:type", Date)
], FiscalYear.prototype, "startDate", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: Date }),
    __metadata("design:type", Date)
], FiscalYear.prototype, "endDate", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: FiscalYearStatus, default: FiscalYearStatus.OPEN }),
    __metadata("design:type", String)
], FiscalYear.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], FiscalYear.prototype, "isCurrent", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], FiscalYear.prototype, "isDeleted", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], FiscalYear.prototype, "deletedAt", void 0);
exports.FiscalYear = FiscalYear = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'fiscal_years' })
], FiscalYear);
exports.FiscalYearSchema = mongoose_1.SchemaFactory.createForClass(FiscalYear);
exports.FiscalYearSchema.index({ startDate: 1, endDate: 1 });
exports.FiscalYearSchema.index({ isCurrent: 1 });
//# sourceMappingURL=fiscal-year.schema.js.map