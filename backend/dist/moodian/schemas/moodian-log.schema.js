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
exports.MoodianLogSchema = exports.MoodianLog = exports.MoodianLogKind = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
var MoodianLogKind;
(function (MoodianLogKind) {
    MoodianLogKind["TRANSMISSION"] = "transmission";
    MoodianLogKind["ERROR"] = "error";
    MoodianLogKind["RETRY"] = "retry";
    MoodianLogKind["WEBHOOK"] = "webhook";
    MoodianLogKind["CONFIG"] = "config";
})(MoodianLogKind || (exports.MoodianLogKind = MoodianLogKind = {}));
let MoodianLog = class MoodianLog {
    kind;
    submissionId;
    message;
    details;
};
exports.MoodianLog = MoodianLog;
__decorate([
    (0, mongoose_1.Prop)({ enum: MoodianLogKind, required: true }),
    __metadata("design:type", String)
], MoodianLog.prototype, "kind", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'MoodianSubmission' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], MoodianLog.prototype, "submissionId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], MoodianLog.prototype, "message", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], MoodianLog.prototype, "details", void 0);
exports.MoodianLog = MoodianLog = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'moodian_logs' })
], MoodianLog);
exports.MoodianLogSchema = mongoose_1.SchemaFactory.createForClass(MoodianLog);
exports.MoodianLogSchema.index({ kind: 1, createdAt: -1 });
//# sourceMappingURL=moodian-log.schema.js.map