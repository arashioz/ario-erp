import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { PaymentMethodType } from './ledger-entry.schema';
import { DocStatus } from './expense.schema';

export type AccPaymentDocument = AccPayment & Document;

export enum PaymentStatus {
  PENDING = 'pending',
  PARTIAL = 'partial',
  PAID = 'paid',
  CANCELLED = 'cancelled',
}

@Schema({ timestamps: true })
export class AccPayment {
  @Prop({ required: true, unique: true })
  paymentNumber: string;

  @Prop({ required: true, default: () => new Date() })
  date: Date;

  /** payment = پرداخت به تأمین‌کننده · receipt = دریافت از مشتری */
  @Prop({ enum: ['payment', 'receipt'], required: true })
  kind: 'payment' | 'receipt';

  @Prop({ required: true, min: 0 })
  amount: number;

  @Prop({ enum: PaymentMethodType, required: true })
  method: PaymentMethodType;

  @Prop({ enum: PaymentStatus, default: PaymentStatus.PAID })
  status: PaymentStatus;

  @Prop({ type: Types.ObjectId, ref: 'Customer' })
  customer?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Supplier' })
  supplier?: Types.ObjectId;

  @Prop({ trim: true })
  partyName?: string;

  @Prop({ type: Types.ObjectId, ref: 'PurchaseInvoice' })
  purchaseInvoiceId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Cashbox' })
  cashbox?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'BankAccount' })
  bankAccount?: Types.ObjectId;

  @Prop({ trim: true })
  saleInvoiceId?: string;

  @Prop({ trim: true })
  description?: string;

  @Prop({ enum: DocStatus, default: DocStatus.POSTED })
  docStatus: DocStatus;

  @Prop({ default: 0 })
  paidAmount: number;

  @Prop({ default: 0 })
  remainingAmount: number;
}

export const AccPaymentSchema = SchemaFactory.createForClass(AccPayment);
