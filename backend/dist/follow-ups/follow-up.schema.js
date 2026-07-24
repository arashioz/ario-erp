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
exports.FollowUpSchema = exports.FollowUp = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let FollowUp = class FollowUp {
    customer;
    marketer;
    done;
    notes;
    doneAt;
    lastContactAt;
    remindAt;
};
exports.FollowUp = FollowUp;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Customer', required: true, unique: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], FollowUp.prototype, "customer", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Marketer' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], FollowUp.prototype, "marketer", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], FollowUp.prototype, "done", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true, default: '' }),
    __metadata("design:type", String)
], FollowUp.prototype, "notes", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], FollowUp.prototype, "doneAt", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], FollowUp.prototype, "lastContactAt", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], FollowUp.prototype, "remindAt", void 0);
exports.FollowUp = FollowUp = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], FollowUp);
exports.FollowUpSchema = mongoose_1.SchemaFactory.createForClass(FollowUp);
//# sourceMappingURL=follow-up.schema.js.map