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
exports.TargetSchema = exports.Target = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let Target = class Target {
    year;
    month;
    revenueTarget;
    salesTarget;
    notes;
};
exports.Target = Target;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Target.prototype, "year", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, min: 0, max: 12 }),
    __metadata("design:type", Number)
], Target.prototype, "month", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, min: 0, default: 0 }),
    __metadata("design:type", Number)
], Target.prototype, "revenueTarget", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, min: 0, default: 0 }),
    __metadata("design:type", Number)
], Target.prototype, "salesTarget", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], Target.prototype, "notes", void 0);
exports.Target = Target = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Target);
exports.TargetSchema = mongoose_1.SchemaFactory.createForClass(Target);
exports.TargetSchema.index({ year: 1, month: 1 }, { unique: true });
//# sourceMappingURL=target.schema.js.map