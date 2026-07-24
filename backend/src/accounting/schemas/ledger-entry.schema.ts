import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type LedgerEntryDocument = LedgerEntry & Document;

export enum LedgerDirection {
  DEBIT = 'debit',
  CREDIT = 'credit',
}

export enum PaymentMethodType {
  CASH = 'cash',
  CARD = 'card',
  BANK_TRANSFER = 'bank_transfer',
  CHEQUE = 'cheque',
  ONLINE = 'online',
  OTHER = 'other',
}

export enum LedgerRefType {
  MANUAL = 'manual',
  SALE_INVOICE = 'sale_invoice',
  PURCHASE_INVOICE = 'purchase_invoice',
  OFFICIAL_INVOICE = 'official_invoice',
  EXPENSE = 'expense',
  INCOME = 'income',
  PAYMENT = 'payment',
  RECEIPT = 'receipt',
  JOURNAL = 'journal',
  OPENING = 'opening',
  RETURN = 'return',
  WITHDRAWAL = 'withdrawal',
  SALARY = 'salary',
  INVENTORY_ADJUSTMENT = 'inventory_adjustment',
}

@Schema({ timestamps: true })
export class LedgerEntry {
  @Prop({ required: true, unique: true })
  entryNumber: string;

  @Prop({ required: true, default: () => new Date() })
  date: Date;

  @Prop({ type: Types.ObjectId, ref: 'Account', required: true })
  account: Types.ObjectId;

  @Prop({ enum: LedgerDirection, required: true })
  direction: LedgerDirection;

  @Prop({ required: true, min: 0 })
  amount: number;

  @Prop({ trim: true })
  description?: string;

  @Prop({ enum: LedgerRefType, default: LedgerRefType.MANUAL })
  refType: LedgerRefType;

  @Prop({ trim: true })
  refId?: string;

  @Prop({ type: Types.ObjectId, ref: 'Cashbox' })
  cashbox?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'BankAccount' })
  bankAccount?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Customer' })
  customer?: Types.ObjectId;

  @Prop({ enum: PaymentMethodType })
  paymentMethod?: PaymentMethodType;

  @Prop({ default: 0 })
  balanceAfter: number;

  @Prop({ trim: true })
  createdBy?: string;
}

export const LedgerEntrySchema = SchemaFactory.createForClass(LedgerEntry);
LedgerEntrySchema.index({ date: -1 });
LedgerEntrySchema.index({ account: 1, date: -1 });
LedgerEntrySchema.index({ cashbox: 1, date: -1 });
LedgerEntrySchema.index({ bankAccount: 1, date: -1 });
LedgerEntrySchema.index({ customer: 1, date: -1 });
