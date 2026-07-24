import { Model, Types } from 'mongoose';
import { AuditLog, AuditLogDocument } from './audit-log.schema';
export type AuditInput = {
    action: string;
    entityType: string;
    entityId?: string;
    actorId?: string;
    actorName?: string;
    ipAddress?: string;
    before?: Record<string, unknown>;
    after?: Record<string, unknown>;
    meta?: Record<string, unknown>;
};
export declare class AuditService {
    private readonly auditModel;
    constructor(auditModel: Model<AuditLogDocument>);
    log(input: AuditInput): Promise<import("mongoose").Document<unknown, {}, AuditLogDocument, {}, import("mongoose").DefaultSchemaOptions> & AuditLog & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(query: {
        entityType?: string;
        entityId?: string;
        action?: string;
        limit?: number;
    }): Promise<(AuditLog & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
}
