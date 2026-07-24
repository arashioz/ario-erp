import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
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

@Injectable()
export class AuditService {
  constructor(@InjectModel(AuditLog.name) private readonly auditModel: Model<AuditLogDocument>) {}

  async log(input: AuditInput) {
    return this.auditModel.create({
      action: input.action,
      entityType: input.entityType,
      entityId: input.entityId,
      actorId:
        input.actorId && Types.ObjectId.isValid(input.actorId)
          ? new Types.ObjectId(input.actorId)
          : undefined,
      actorName: input.actorName,
      ipAddress: input.ipAddress,
      before: input.before,
      after: input.after,
      meta: input.meta,
    });
  }

  async findAll(query: { entityType?: string; entityId?: string; action?: string; limit?: number }) {
    const filter: Record<string, unknown> = {};
    if (query.entityType) filter.entityType = query.entityType;
    if (query.entityId) filter.entityId = query.entityId;
    if (query.action) filter.action = query.action;
    return this.auditModel
      .find(filter)
      .sort({ createdAt: -1 })
      .limit(query.limit || 100)
      .lean();
  }
}
