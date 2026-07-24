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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MoodianController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const moodian_service_1 = require("./moodian.service");
const moodian_dto_1 = require("./dto/moodian.dto");
let MoodianController = class MoodianController {
    moodianService;
    constructor(moodianService) {
        this.moodianService = moodianService;
    }
    getCredentials() {
        return this.moodianService.getCredentialsPublic();
    }
    updateCredentials(dto) {
        return this.moodianService.updateCredentials(dto);
    }
    enqueue(officialInvoiceId) {
        return this.moodianService.enqueue(officialInvoiceId);
    }
    enqueueBody(dto) {
        if (!dto.officialInvoiceId)
            throw new common_1.BadRequestException('officialInvoiceId required');
        return this.moodianService.enqueue(dto.officialInvoiceId);
    }
    processQueue(limit) {
        return this.moodianService.processQueue(limit ? Number(limit) : 10);
    }
    retry(id) {
        return this.moodianService.retry(id);
    }
    list(status) {
        return this.moodianService.listSubmissions(status);
    }
    logs(limit) {
        return this.moodianService.listLogs(limit ? Number(limit) : 100);
    }
    webhook(dto) {
        return this.moodianService.handleWebhook(dto);
    }
};
exports.MoodianController = MoodianController;
__decorate([
    (0, common_1.Get)('credentials'),
    (0, swagger_1.ApiOperation)({ summary: 'Get credentials metadata (no secrets)' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MoodianController.prototype, "getCredentials", null);
__decorate([
    (0, common_1.Put)('credentials'),
    (0, swagger_1.ApiOperation)({ summary: 'Update encrypted credentials & API endpoints' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [moodian_dto_1.UpdateMoodianCredentialsDto]),
    __metadata("design:returntype", void 0)
], MoodianController.prototype, "updateCredentials", null);
__decorate([
    (0, common_1.Post)('enqueue/:officialInvoiceId'),
    (0, swagger_1.ApiOperation)({ summary: 'Queue official invoice for Moodian submission' }),
    __param(0, (0, common_1.Param)('officialInvoiceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MoodianController.prototype, "enqueue", null);
__decorate([
    (0, common_1.Post)('enqueue'),
    (0, swagger_1.ApiOperation)({ summary: 'Queue by body' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [moodian_dto_1.EnqueueMoodianDto]),
    __metadata("design:returntype", void 0)
], MoodianController.prototype, "enqueueBody", null);
__decorate([
    (0, common_1.Post)('process-queue'),
    (0, swagger_1.ApiOperation)({ summary: 'Process pending/failed queue (retry mechanism)' }),
    __param(0, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MoodianController.prototype, "processQueue", null);
__decorate([
    (0, common_1.Post)('submissions/:id/retry'),
    (0, swagger_1.ApiOperation)({ summary: 'Retry a failed submission' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MoodianController.prototype, "retry", null);
__decorate([
    (0, common_1.Get)('submissions'),
    (0, swagger_1.ApiOperation)({ summary: 'List submissions / transmission history' }),
    __param(0, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MoodianController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('logs'),
    (0, swagger_1.ApiOperation)({ summary: 'Submission & error logs' }),
    __param(0, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MoodianController.prototype, "logs", null);
__decorate([
    (0, common_1.Post)('webhook'),
    (0, swagger_1.ApiOperation)({ summary: 'Webhook receiver for Moodian callbacks' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [moodian_dto_1.MoodianWebhookDto]),
    __metadata("design:returntype", void 0)
], MoodianController.prototype, "webhook", null);
exports.MoodianController = MoodianController = __decorate([
    (0, swagger_1.ApiTags)('Moodian (سامانه مودیان)'),
    (0, common_1.Controller)('moodian'),
    __metadata("design:paramtypes", [moodian_service_1.MoodianService])
], MoodianController);
//# sourceMappingURL=moodian.controller.js.map