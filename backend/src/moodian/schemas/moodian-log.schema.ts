import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type MoodianLogDocument = MoodianLog & Document;

export enum MoodianLogKind {
  TRANSMISSION = 'transmission',
  ERROR = 'error',
  RETRY = 'retry',
  WEBHOOK = 'webhook',
  CONFIG = 'config',
}

@Schema({ timestamps: true, collection: 'moodian_logs' })
export class MoodianLog {
  @Prop({ enum: MoodianLogKind, required: true })
  kind: MoodianLogKind;

  @Prop({ type: Types.ObjectId, ref: 'MoodianSubmission' })
  submissionId?: Types.ObjectId;

  @Prop({ trim: true })
  message: string;

  @Prop({ type: Object })
  details?: Record<string, unknown>;
}

export const MoodianLogSchema = SchemaFactory.createForClass(MoodianLog);
MoodianLogSchema.index({ kind: 1, createdAt: -1 });
