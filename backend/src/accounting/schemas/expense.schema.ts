import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ExpenseDocument = Expense & Document;

export enum ExpenseCategory {
  SALARY = 'salary',
  TRANSPORTATION = 'transportation',
  PACKAGING = 'packaging',
  ELECTRICITY = 'electricity',
  WATER = 'water',
  GAS = 'gas',
  UTILITIES = 'utilities',
  OFFICE = 'office',
  PRODUCTION = 'production',
  MARKETING = 'marketing',
  MAINTENANCE = 'maintenance',
  INSURANCE = 'insurance',
  TAX = 'tax',
  OTHER = 'other',
}

export enum DocStatus {
  DRAFT = 'draft',
  POSTED = 'posted',
  CANCELLED = 'cancelled',
}

@Schema({ timestamps: true })
export class Expense {
  @Prop({ required: true, unique: true })
  expenseNumber: string;

  @Prop({ required: true, default: () => new Date() })
  date: Date;

  @Prop({ enum: ExpenseCategory, required: true })
  category: ExpenseCategory;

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

  @Prop({ type: Types.ObjectId, ref: 'Account' })
  expenseAccount?: Types.ObjectId;

  @Prop({ trim: true })
  payee?: string;
}

export const ExpenseSchema = SchemaFactory.createForClass(Expense);
