import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TargetDocument = Target & Document;

@Schema({ timestamps: true })
export class Target {
  @Prop({ required: true })
  year: number;

  /** 0 = سالانه، 1–12 = ماه */
  @Prop({ required: true, min: 0, max: 12 })
  month: number;

  /** تارگت درآمد (تومان) */
  @Prop({ required: true, min: 0, default: 0 })
  revenueTarget: number;

  /** تارگت فروش (تعداد واحد) */
  @Prop({ required: true, min: 0, default: 0 })
  salesTarget: number;

  @Prop({ trim: true })
  notes?: string;
}

export const TargetSchema = SchemaFactory.createForClass(Target);
TargetSchema.index({ year: 1, month: 1 }, { unique: true });
