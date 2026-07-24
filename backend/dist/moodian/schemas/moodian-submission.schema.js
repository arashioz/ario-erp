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
exports.MoodianSubmissionSchema = exports.MoodianSubmission = exports.MoodianSubmissionStatus = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
var MoodianSubmissionStatus;
(function (MoodianSubmissionStatus) {
    MoodianSubmissionStatus["QUEUED"] = "queued";
    MoodianSubmissionStatus["PENDING"] = "pending";
    MoodianSubmissionStatus["SUBMITTED"] = "submitted";
    MoodianSubmissionStatus["ACCEPTED"] = "accepted";
    MoodianSubmissionStatus["REJECTED"] = "rejected";
    MoodianSubmissionStatus["FAILED"] = "failed";
})(MoodianSubmissionStatus || (exports.MoodianSubmissionStatus = MoodianSubmissionStatus = {}));
let MoodianSubmission = class MoodianSubmission {
    officialInvoiceId;
    invoiceNumber;
    status;
    attempts;
    maxAttempts;
    nextRetryAt;
    lastAttemptAt;
    externalUid;
    taxId;
    requestPayload;
    responsePayload;
    lastError;
    isDeleted;
    deletedAt;
};
exports.MoodianSubmission = MoodianSubmission;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'OfficialInvoice', required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], MoodianSubmission.prototype, "officialInvoiceId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], MoodianSubmission.prototype, "invoiceNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: MoodianSubmissionStatus, default: MoodianSubmissionStatus.QUEUED }),
    __metadata("design:type", String)
], MoodianSubmission.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], MoodianSubmission.prototype, "attempts", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 5 }),
    __metadata("design:type", Number)
], MoodianSubmission.prototype, "maxAttempts", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], MoodianSubmission.prototype, "nextRetryAt", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], MoodianSubmission.prototype, "lastAttemptAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], MoodianSubmission.prototype, "externalUid", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], MoodianSubmission.prototype, "taxId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], MoodianSubmission.prototype, "requestPayload", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], MoodianSubmission.prototype, "responsePayload", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], MoodianSubmission.prototype, "lastError", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], MoodianSubmission.prototype, "isDeleted", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], MoodianSubmission.prototype, "deletedAt", void 0);
exports.MoodianSubmission = MoodianSubmission = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'moodian_submissions' })
], MoodianSubmission);
exports.MoodianSubmissionSchema = mongoose_1.SchemaFactory.createForClass(MoodianSubmission);
exports.MoodianSubmissionSchema.index({ status: 1, nextRetryAt: 1 });
exports.MoodianSubmissionSchema.index({ officialInvoiceId: 1 });
//# sourceMappingURL=moodian-submission.schema.js.map