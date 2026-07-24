import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type MoodianSubmissionDocument = MoodianSubmission & Document;

export enum MoodianSubmissionStatus {
  QUEUED = 'queued',
  PENDING = 'pending',
  SUBMITTED = 'submitted',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected',
  FAILED = 'failed',
}

@Schema({ timestamps: true, collection: 'moodian_submissions' })
export class MoodianSubmission {
  @Prop({ type: Types.ObjectId, ref: 'OfficialInvoice', required: true })
  officialInvoiceId: Types.ObjectId;

  @Prop({ trim: true })
  invoiceNumber?: string;

  @Prop({ enum: MoodianSubmissionStatus, default: MoodianSubmissionStatus.QUEUED })
  status: MoodianSubmissionStatus;

  @Prop({ default: 0 })
  attempts: number;

  @Prop({ default: 5 })
  maxAttempts: number;

  @Prop()
  nextRetryAt?: Date;

  @Prop()
  lastAttemptAt?: Date;

  @Prop({ trim: true })
  externalUid?: string;

  @Prop({ trim: true })
  taxId?: string;

  @Prop({ type: Object })
  requestPayload?: Record<string, unknown>;

  @Prop({ type: Object })
  responsePayload?: Record<string, unknown>;

  @Prop({ trim: true })
  lastError?: string;

  @Prop({ default: false })
  isDeleted: boolean;

  @Prop()
  deletedAt?: Date;
}

export const MoodianSubmissionSchema = SchemaFactory.createForClass(MoodianSubmission);
MoodianSubmissionSchema.index({ status: 1, nextRetryAt: 1 });
MoodianSubmissionSchema.index({ officialInvoiceId: 1 });
