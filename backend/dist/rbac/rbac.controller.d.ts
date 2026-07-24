import { RbacService } from './rbac.service';
import { SystemRole } from '../common/permissions.constants';
declare class CreateUserDto {
    username: string;
    displayName: string;
    password: string;
    role: SystemRole;
    permissions?: string[];
}
declare class UpdateUserDto {
    displayName?: string;
    role?: SystemRole;
    permissions?: string[];
    isActive?: boolean;
    password?: string;
}
declare class LoginDto {
    username: string;
    password: string;
}
export declare class RbacController {
    private readonly rbacService;
    constructor(rbacService: RbacService);
    roles(): {
        role: SystemRole;
        permissions: import("../common/permissions.constants").PermissionKey[];
    }[];
    permissions(): {
        key: string;
        value: "invoice:read" | "invoice:write" | "invoice:issue" | "invoice:cancel" | "invoice:approve" | "proforma:read" | "proforma:write" | "tax:read" | "tax:write" | "tax:report" | "moodian:read" | "moodian:submit" | "moodian:admin" | "accounting:read" | "accounting:write" | "accounting:post" | "payment:read" | "payment:write" | "expense:read" | "expense:write" | "report:read" | "audit:read" | "settings:write" | "user:manage";
    }[];
    users(): Promise<(import("./schemas/admin-user.schema").AdminUser & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    createUser(dto: CreateUserDto): Promise<import("./schemas/admin-user.schema").AdminUser & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    updateUser(id: string, dto: UpdateUserDto): Promise<import("./schemas/admin-user.schema").AdminUser & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    login(dto: LoginDto): Promise<{
        ok: boolean;
        message: string;
        user?: undefined;
    } | {
        ok: boolean;
        user: {
            id: string;
            username: string;
            displayName: string;
            role: SystemRole;
            permissions: string[];
        };
        message?: undefined;
    }>;
}
export {};
