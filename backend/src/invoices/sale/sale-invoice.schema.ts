import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type SaleInvoiceDocument = SaleInvoice & Document;

export interface SaleItem {
  product: Types.ObjectId;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  unitCost?: number;
  totalCost?: number;
  /** ورودی کاربر: kilo | package */
  inputMode?: 'kilo' | 'package';
  quantityKg?: number;
  packageCount?: number;
  weightPerPackage?: number;
}

export enum SaleType {
  WHOLESALE = 'wholesale',
  RETAIL = 'retail',
  SUPERMARKET = 'supermarket',
}

export enum InvoicePaymentStatus {
  UNPAID = 'unpaid',
  PARTIAL = 'partial',
  PAID = 'paid',
}

export interface InvoicePayments {
  cashAmount: number;
  cardAmount: number;
  checkAmount: number;
  creditAmount: number;
}

@Schema({ timestamps: true })
export class SaleInvoice {
  @Prop({ required: true, unique: true, trim: true })
  invoiceNumber: string;

  @Prop({ required: true, type: Date, default: Date.now })
  date: Date;

  @Prop({ required: true, type: Types.ObjectId, ref: 'Customer' })
  customer: Types.ObjectId;

  @Prop({ required: true, enum: SaleType, default: SaleType.RETAIL })
  saleType: SaleType;

  @Prop({ required: true, min: 0, default: 0 })
  totalAmount: number;

  @Prop({ required: true, min: 0, default: 0 })
  totalQuantity: number;

  @Prop({ min: 0, default: 0 })
  totalCost: number;

  @Prop({ default: 0 })
  profit: number;

  @Prop({ default: 0 })
  profitPercent: number;

  @Prop({ type: [Object], required: true, default: [] })
  items: SaleItem[];

  /** سازگاری با قبل — روش غالب */
  @Prop({ trim: true })
  paymentMethod?: string;

  @Prop({ type: Object, default: () => ({ cashAmount: 0, cardAmount: 0, checkAmount: 0, creditAmount: 0 }) })
  payments: InvoicePayments;

  @Prop({ enum: InvoicePaymentStatus, default: InvoicePaymentStatus.UNPAID })
  paymentStatus: InvoicePaymentStatus;

  @Prop()
  paymentDueDate?: Date;

  @Prop()
  paidAt?: Date;

  @Prop({ trim: true })
  notes?: string;

  @Prop({ type: Types.ObjectId, ref: 'Marketer' })
  marketer?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Order' })
  order?: Types.ObjectId;
}

export const SaleInvoiceSchema = SchemaFactory.createForClass(SaleInvoice);
SaleInvoiceSchema.index({ paymentStatus: 1, paymentDueDate: 1 });
SaleInvoiceSchema.index({ date: -1 });
