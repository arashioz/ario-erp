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
exports.MoodianWebhookDto = exports.EnqueueMoodianDto = exports.UpdateMoodianCredentialsDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class UpdateMoodianCredentialsDto {
    clientId;
    clientSecret;
    apiToken;
    certificatePem;
    privateKey;
    apiBaseUrl;
    submitPath;
    inquiryPath;
    sandbox;
    enabled;
    notes;
}
exports.UpdateMoodianCredentialsDto = UpdateMoodianCredentialsDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Plain client id — stored encrypted' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateMoodianCredentialsDto.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Plain client secret — stored encrypted' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateMoodianCredentialsDto.prototype, "clientSecret", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'API bearer token — stored encrypted' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateMoodianCredentialsDto.prototype, "apiToken", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Certificate PEM — stored encrypted' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateMoodianCredentialsDto.prototype, "certificatePem", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Private key PEM — stored encrypted' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateMoodianCredentialsDto.prototype, "privateKey", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Configurable API base URL' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateMoodianCredentialsDto.prototype, "apiBaseUrl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateMoodianCredentialsDto.prototype, "submitPath", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateMoodianCredentialsDto.prototype, "inquiryPath", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateMoodianCredentialsDto.prototype, "sandbox", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateMoodianCredentialsDto.prototype, "enabled", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateMoodianCredentialsDto.prototype, "notes", void 0);
class EnqueueMoodianDto {
    officialInvoiceId;
}
exports.EnqueueMoodianDto = EnqueueMoodianDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EnqueueMoodianDto.prototype, "officialInvoiceId", void 0);
class MoodianWebhookDto {
    externalUid;
    status;
    payload;
}
exports.MoodianWebhookDto = MoodianWebhookDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MoodianWebhookDto.prototype, "externalUid", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MoodianWebhookDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], MoodianWebhookDto.prototype, "payload", void 0);
//# sourceMappingURL=moodian.dto.js.map