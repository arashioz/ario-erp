import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ReminderDocument = Reminder & Document;

@Schema({ timestamps: true })
export class Reminder {
  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ trim: true, default: '' })
  body: string;

  /** تاریخ یادآوری */
  @Prop({ required: true, type: Date })
  remindAt: Date;

  @Prop({ default: false })
  done: boolean;

  @Prop()
  doneAt?: Date;

  @Prop({ type: Types.ObjectId, ref: 'Customer' })
  customer?: Types.ObjectId;

  @Prop({ trim: true })
  customerName?: string;

  @Prop({ trim: true })
  customerPhone?: string;

  /** general | call | payment | other */
  @Prop({ default: 'general' })
  kind: string;
}

export const ReminderSchema = SchemaFactory.createForClass(Reminder);
ReminderSchema.index({ remindAt: 1, done: 1 });
