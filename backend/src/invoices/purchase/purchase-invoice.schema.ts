import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type PurchaseInvoiceDocument = PurchaseInvoice & Document;

export interface PurchaseItem {
  product: Types.ObjectId;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

@Schema({ timestamps: true })
export class PurchaseInvoice {
  @Prop({ required: true, unique: true, trim: true })
  invoiceNumber: string;

  @Prop({ required: true, type: Date, default: Date.now })
  date: Date;

  @Prop({ trim: true })
  supplier: string;

  @Prop({ type: Types.ObjectId, ref: 'Supplier' })
  supplierId?: Types.ObjectId;

  @Prop({ required: true, min: 0, default: 0 })
  totalAmount: number;

  @Prop({ min: 0, default: 0 })
  paidAmount: number;

  @Prop({ enum: ['unpaid', 'partial', 'paid'], default: 'unpaid' })
  paymentStatus: 'unpaid' | 'partial' | 'paid';

  @Prop({ required: true, min: 0, default: 0 })
  totalQuantity: number;

  @Prop({ type: [Object], required: true, default: [] })
  items: PurchaseItem[];

  @Prop({ default: false })
  isApplied: boolean;
}

export const PurchaseInvoiceSchema = SchemaFactory.createForClass(PurchaseInvoice);
