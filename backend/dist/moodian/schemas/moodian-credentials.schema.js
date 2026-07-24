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
exports.MoodianCredentialsSchema = exports.MoodianCredentials = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let MoodianCredentials = class MoodianCredentials {
    key;
    clientIdEncrypted;
    clientSecretEncrypted;
    apiTokenEncrypted;
    certificatePemEncrypted;
    privateKeyEncrypted;
    apiBaseUrl;
    submitPath;
    inquiryPath;
    sandbox;
    enabled;
    notes;
};
exports.MoodianCredentials = MoodianCredentials;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true, default: 'default' }),
    __metadata("design:type", String)
], MoodianCredentials.prototype, "key", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], MoodianCredentials.prototype, "clientIdEncrypted", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], MoodianCredentials.prototype, "clientSecretEncrypted", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], MoodianCredentials.prototype, "apiTokenEncrypted", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], MoodianCredentials.prototype, "certificatePemEncrypted", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], MoodianCredentials.prototype, "privateKeyEncrypted", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true, default: '' }),
    __metadata("design:type", String)
], MoodianCredentials.prototype, "apiBaseUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true, default: '' }),
    __metadata("design:type", String)
], MoodianCredentials.prototype, "submitPath", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true, default: '' }),
    __metadata("design:type", String)
], MoodianCredentials.prototype, "inquiryPath", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], MoodianCredentials.prototype, "sandbox", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], MoodianCredentials.prototype, "enabled", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], MoodianCredentials.prototype, "notes", void 0);
exports.MoodianCredentials = MoodianCredentials = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'moodian_credentials' })
], MoodianCredentials);
exports.MoodianCredentialsSchema = mongoose_1.SchemaFactory.createForClass(MoodianCredentials);
//# sourceMappingURL=moodian-credentials.schema.js.map