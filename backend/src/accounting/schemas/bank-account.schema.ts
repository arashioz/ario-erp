import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type BankAccountDocument = BankAccount & Document;

@Schema({ timestamps: true })
export class BankAccount {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, trim: true })
  bankName: string;

  @Prop({ trim: true })
  iban?: string;

  @Prop({ trim: true })
  cardNumber?: string;

  @Prop({ trim: true })
  accountNumber?: string;

  @Prop({ default: 0 })
  openingBalance: number;

  @Prop({ default: 0 })
  currentBalance: number;

  @Prop({ type: Types.ObjectId, ref: 'Account' })
  account?: Types.ObjectId;

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ trim: true })
  notes?: string;
}

export const BankAccountSchema = SchemaFactory.createForClass(BankAccount);
