import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type AccountDocument = Account & Document;

export enum AccountType {
  ASSET = 'asset',
  LIABILITY = 'liability',
  EQUITY = 'equity',
  REVENUE = 'revenue',
  EXPENSE = 'expense',
}

@Schema({ timestamps: true })
export class Account {
  @Prop({ required: true, unique: true, trim: true })
  code: string;

  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ enum: AccountType, required: true })
  type: AccountType;

  @Prop({ type: Types.ObjectId, ref: 'Account', default: null })
  parent?: Types.ObjectId | null;

  @Prop({ default: 1, min: 1, max: 5 })
  level: number;

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ trim: true })
  description?: string;

  @Prop({ default: 0 })
  balance: number;
}

export const AccountSchema = SchemaFactory.createForClass(Account);
AccountSchema.index({ type: 1, code: 1 });
