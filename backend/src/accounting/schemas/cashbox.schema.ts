import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type CashboxDocument = Cashbox & Document;

@Schema({ timestamps: true })
export class Cashbox {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ trim: true })
  location?: string;

  @Prop({ default: 0 })
  openingBalance: number;

  @Prop({ default: 0 })
  currentBalance: number;

  @Prop({ default: 0 })
  closingBalance: number;

  @Prop({ type: Types.ObjectId, ref: 'Account' })
  account?: Types.ObjectId;

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ trim: true })
  notes?: string;
}

export const CashboxSchema = SchemaFactory.createForClass(Cashbox);
