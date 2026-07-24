import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { AdminUser, AdminUserDocument } from './schemas/admin-user.schema';
import { SystemRole } from '../common/permissions.constants';
export declare class RbacService implements OnModuleInit {
    private readonly userModel;
    constructor(userModel: Model<AdminUserDocument>);
    onModuleInit(): Promise<void>;
    listRoles(): {
        role: SystemRole;
        permissions: import("../common/permissions.constants").PermissionKey[];
    }[];
    listPermissions(): {
        key: string;
        value: "invoice:read" | "invoice:write" | "invoice:issue" | "invoice:cancel" | "invoice:approve" | "proforma:read" | "proforma:write" | "tax:read" | "tax:write" | "tax:report" | "moodian:read" | "moodian:submit" | "moodian:admin" | "accounting:read" | "accounting:write" | "accounting:post" | "payment:read" | "payment:write" | "expense:read" | "expense:write" | "report:read" | "audit:read" | "settings:write" | "user:manage";
    }[];
    listUsers(): Promise<(AdminUser & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    createUser(input: {
        username: string;
        displayName: string;
        password: string;
        role: SystemRole;
        permissions?: string[];
    }): Promise<AdminUser & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    updateUser(id: string, input: Partial<{
        displayName: string;
        role: SystemRole;
        permissions: string[];
        isActive: boolean;
        password: string;
    }>): Promise<AdminUser & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    validateLogin(username: string, password: string): Promise<{
        id: string;
        username: string;
        displayName: string;
        role: SystemRole;
        permissions: string[];
    } | null>;
}
