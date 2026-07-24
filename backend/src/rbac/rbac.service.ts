import { Injectable, OnModuleInit, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as crypto from 'crypto';
import { AdminUser, AdminUserDocument } from './schemas/admin-user.schema';
import { ROLE_PERMISSIONS, SystemRole, PERMISSIONS } from '../common/permissions.constants';

function hashPassword(password: string) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password: string, stored: string) {
  const [salt, hash] = stored.split(':');
  if (!salt || !hash) return false;
  const verify = crypto.scryptSync(password, salt, 64).toString('hex');
  if (hash.length !== verify.length) return false;
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(verify, 'hex'));
}

@Injectable()
export class RbacService implements OnModuleInit {
  constructor(@InjectModel(AdminUser.name) private readonly userModel: Model<AdminUserDocument>) {}

  async onModuleInit() {
    const count = await this.userModel.countDocuments({ isDeleted: { $ne: true } });
    if (count === 0) {
      const username = process.env.ADMIN_USERNAME || 'admin';
      const password = process.env.ADMIN_PASSWORD || 'ario-admin-2026';
      await this.userModel.create({
        username,
        displayName: 'مدیر سیستم',
        passwordHash: hashPassword(password),
        role: SystemRole.ADMIN,
        permissions: Object.values(PERMISSIONS),
        isActive: true,
      });
    }
  }

  listRoles() {
    return Object.values(SystemRole).map((role) => ({
      role,
      permissions: ROLE_PERMISSIONS[role],
    }));
  }

  listPermissions() {
    return Object.entries(PERMISSIONS).map(([key, value]) => ({ key, value }));
  }

  async listUsers() {
    return this.userModel
      .find({ isDeleted: { $ne: true } })
      .select('-passwordHash')
      .sort({ createdAt: -1 })
      .lean();
  }

  async createUser(input: {
    username: string;
    displayName: string;
    password: string;
    role: SystemRole;
    permissions?: string[];
  }) {
    const exists = await this.userModel.findOne({ username: input.username.toLowerCase() });
    if (exists) throw new ConflictException('نام کاربری تکراری است');
    const doc = await this.userModel.create({
      username: input.username.toLowerCase(),
      displayName: input.displayName,
      passwordHash: hashPassword(input.password),
      role: input.role,
      permissions: input.permissions || [],
      isActive: true,
    });
    const obj = doc.toObject();
    delete (obj as any).passwordHash;
    return obj;
  }

  async updateUser(
    id: string,
    input: Partial<{ displayName: string; role: SystemRole; permissions: string[]; isActive: boolean; password: string }>,
  ) {
    const doc = await this.userModel.findOne({ _id: id, isDeleted: { $ne: true } });
    if (!doc) throw new NotFoundException('کاربر یافت نشد');
    if (input.displayName !== undefined) doc.displayName = input.displayName;
    if (input.role !== undefined) doc.role = input.role;
    if (input.permissions !== undefined) doc.permissions = input.permissions;
    if (input.isActive !== undefined) doc.isActive = input.isActive;
    if (input.password) doc.passwordHash = hashPassword(input.password);
    await doc.save();
    const obj = doc.toObject();
    delete (obj as any).passwordHash;
    return obj;
  }

  async validateLogin(username: string, password: string) {
    const doc = await this.userModel.findOne({
      username: username.toLowerCase(),
      isDeleted: { $ne: true },
      isActive: true,
    });
    if (!doc) return null;
    if (!verifyPassword(password, doc.passwordHash)) return null;
    doc.lastLoginAt = new Date();
    await doc.save();
    const rolePerms = ROLE_PERMISSIONS[doc.role] || [];
    return {
      id: String(doc._id),
      username: doc.username,
      displayName: doc.displayName,
      role: doc.role,
      permissions: Array.from(new Set([...rolePerms, ...doc.permissions])),
    };
  }
}
