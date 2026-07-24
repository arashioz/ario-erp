import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { DocStatus } from './expense.schema';

export type IncomeDocument = Income & Document;

export enum IncomeCategory {
  SALES = 'sales',
  SERVICES = 'services',
  OTHER = 'other',
}

@Schema({ timestamps: true })
export class Income {
  @Prop({ required: true, unique: true })
  incomeNumber: string;

  @Prop({ required: true, default: () => new Date() })
  date: Date;

  @Prop({ enum: IncomeCategory, required: true })
  category: IncomeCategory;

  @Prop({ required: true, min: 0 })
  amount: number;

  @Prop({ trim: true })
  description?: string;

  @Prop({ enum: DocStatus, default: DocStatus.POSTED })
  status: DocStatus;

  @Prop({ type: Types.ObjectId, ref: 'Cashbox' })
  cashbox?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'BankAccount' })
  bankAccount?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Customer' })
  customer?: Types.ObjectId;
}

export const IncomeSchema = SchemaFactory.createForClass(Income);
