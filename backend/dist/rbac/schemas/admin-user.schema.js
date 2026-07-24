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
exports.AdminUserSchema = exports.AdminUser = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const permissions_constants_1 = require("../../common/permissions.constants");
let AdminUser = class AdminUser {
    username;
    displayName;
    passwordHash;
    role;
    permissions;
    isActive;
    isDeleted;
    deletedAt;
    lastLoginAt;
};
exports.AdminUser = AdminUser;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true, trim: true, lowercase: true }),
    __metadata("design:type", String)
], AdminUser.prototype, "username", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], AdminUser.prototype, "displayName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], AdminUser.prototype, "passwordHash", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: permissions_constants_1.SystemRole, default: permissions_constants_1.SystemRole.ACCOUNTANT }),
    __metadata("design:type", String)
], AdminUser.prototype, "role", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [String], default: [] }),
    __metadata("design:type", Array)
], AdminUser.prototype, "permissions", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], AdminUser.prototype, "isActive", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], AdminUser.prototype, "isDeleted", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], AdminUser.prototype, "deletedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], AdminUser.prototype, "lastLoginAt", void 0);
exports.AdminUser = AdminUser = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'admin_users' })
], AdminUser);
exports.AdminUserSchema = mongoose_1.SchemaFactory.createForClass(AdminUser);
exports.AdminUserSchema.index({ role: 1, isActive: 1 });
//# sourceMappingURL=admin-user.schema.js.map