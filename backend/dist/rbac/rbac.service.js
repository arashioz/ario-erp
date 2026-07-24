"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RbacService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const crypto = __importStar(require("crypto"));
const admin_user_schema_1 = require("./schemas/admin-user.schema");
const permissions_constants_1 = require("../common/permissions.constants");
function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${hash}`;
}
function verifyPassword(password, stored) {
    const [salt, hash] = stored.split(':');
    if (!salt || !hash)
        return false;
    const verify = crypto.scryptSync(password, salt, 64).toString('hex');
    if (hash.length !== verify.length)
        return false;
    return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(verify, 'hex'));
}
let RbacService = class RbacService {
    userModel;
    constructor(userModel) {
        this.userModel = userModel;
    }
    async onModuleInit() {
        const count = await this.userModel.countDocuments({ isDeleted: { $ne: true } });
        if (count === 0) {
            const username = process.env.ADMIN_USERNAME || 'admin';
            const password = process.env.ADMIN_PASSWORD || 'ario-admin-2026';
            await this.userModel.create({
                username,
                displayName: 'مدیر سیستم',
                passwordHash: hashPassword(password),
                role: permissions_constants_1.SystemRole.ADMIN,
                permissions: Object.values(permissions_constants_1.PERMISSIONS),
                isActive: true,
            });
        }
    }
    listRoles() {
        return Object.values(permissions_constants_1.SystemRole).map((role) => ({
            role,
            permissions: permissions_constants_1.ROLE_PERMISSIONS[role],
        }));
    }
    listPermissions() {
        return Object.entries(permissions_constants_1.PERMISSIONS).map(([key, value]) => ({ key, value }));
    }
    async listUsers() {
        return this.userModel
            .find({ isDeleted: { $ne: true } })
            .select('-passwordHash')
            .sort({ createdAt: -1 })
            .lean();
    }
    async createUser(input) {
        const exists = await this.userModel.findOne({ username: input.username.toLowerCase() });
        if (exists)
            throw new common_1.ConflictException('نام کاربری تکراری است');
        const doc = await this.userModel.create({
            username: input.username.toLowerCase(),
            displayName: input.displayName,
            passwordHash: hashPassword(input.password),
            role: input.role,
            permissions: input.permissions || [],
            isActive: true,
        });
        const obj = doc.toObject();
        delete obj.passwordHash;
        return obj;
    }
    async updateUser(id, input) {
        const doc = await this.userModel.findOne({ _id: id, isDeleted: { $ne: true } });
        if (!doc)
            throw new common_1.NotFoundException('کاربر یافت نشد');
        if (input.displayName !== undefined)
            doc.displayName = input.displayName;
        if (input.role !== undefined)
            doc.role = input.role;
        if (input.permissions !== undefined)
            doc.permissions = input.permissions;
        if (input.isActive !== undefined)
            doc.isActive = input.isActive;
        if (input.password)
            doc.passwordHash = hashPassword(input.password);
        await doc.save();
        const obj = doc.toObject();
        delete obj.passwordHash;
        return obj;
    }
    async validateLogin(username, password) {
        const doc = await this.userModel.findOne({
            username: username.toLowerCase(),
            isDeleted: { $ne: true },
            isActive: true,
        });
        if (!doc)
            return null;
        if (!verifyPassword(password, doc.passwordHash))
            return null;
        doc.lastLoginAt = new Date();
        await doc.save();
        const rolePerms = permissions_constants_1.ROLE_PERMISSIONS[doc.role] || [];
        return {
            id: String(doc._id),
            username: doc.username,
            displayName: doc.displayName,
            role: doc.role,
            permissions: Array.from(new Set([...rolePerms, ...doc.permissions])),
        };
    }
};
exports.RbacService = RbacService;
exports.RbacService = RbacService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(admin_user_schema_1.AdminUser.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], RbacService);
//# sourceMappingURL=rbac.service.js.map