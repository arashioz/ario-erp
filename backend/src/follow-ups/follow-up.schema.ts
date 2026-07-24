import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type FollowUpDocument = FollowUp & Document;

@Schema({ timestamps: true })
export class FollowUp {
  @Prop({ type: Types.ObjectId, ref: 'Customer', required: true, unique: true })
  customer: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Marketer' })
  marketer?: Types.ObjectId;

  @Prop({ default: false })
  done: boolean;

  @Prop({ trim: true, default: '' })
  notes: string;

  @Prop()
  doneAt?: Date;

  @Prop()
  lastContactAt?: Date;

  /** تاریخ یادآوری مشخص (برای داشبورد) */
  @Prop()
  remindAt?: Date;
}

export const FollowUpSchema = SchemaFactory.createForClass(FollowUp);
