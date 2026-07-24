import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type MarketerDocument = Marketer & Document;

@Schema({ timestamps: true })
export class Marketer {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, unique: true, trim: true })
  phone: string;

  @Prop({ required: true, trim: true })
  password: string;

  @Prop({ default: true })
  isActive: boolean;

  /** تارگت فروش ماهانه (تومان) که ادمین تعیین می‌کند */
  @Prop({ min: 0, default: 0 })
  monthlyRevenueTarget: number;
}

export const MarketerSchema = SchemaFactory.createForClass(Marketer);
