import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ProformaInvoiceDocument = ProformaInvoice & Document;

export enum ProformaStatus {
  DRAFT = 'draft',
  SENT = 'sent',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected',
  CONVERTED = 'converted',
  EXPIRED = 'expired',
  CANCELLED = 'cancelled',
}

export interface ProformaItem {
  product?: Types.ObjectId;
  productName: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  discount: number;
  vatPercent: number;
  vatAmount: number;
  lineTotal: number;
}

@Schema({ timestamps: true, collection: 'proforma_invoices' })
export class ProformaInvoice {
  @Prop({ required: true, unique: true, trim: true })
  proformaNumber: string;

  @Prop({ required: true, type: Date, default: Date.now })
  date: Date;

  @Prop()
  validUntil?: Date;

  @Prop({ enum: ProformaStatus, default: ProformaStatus.DRAFT })
  status: ProformaStatus;

  @Prop({ type: Types.ObjectId, ref: 'Customer' })
  customer?: Types.ObjectId;

  @Prop({ required: true, trim: true })
  customerName: string;

  @Prop({ trim: true })
  customerPhone?: string;

  @Prop({ trim: true })
  customerAddress?: string;

  @Prop({ trim: true })
  customerNationalId?: string;

  @Prop({ trim: true })
  customerEconomicCode?: string;

  @Prop({ type: [Object], default: [] })
  items: ProformaItem[];

  @Prop({ default: 0 })
  subtotal: number;

  @Prop({ default: 0 })
  discountTotal: number;

  @Prop({ default: 0 })
  vatTotal: number;

  @Prop({ default: 0 })
  shippingCost: number;

  @Prop({ default: 0 })
  finalAmount: number;

  @Prop({ trim: true, default: 'IRR' })
  currency: string;

  @Prop({ trim: true })
  notes?: string;

  @Prop({ type: Types.ObjectId, ref: 'OfficialInvoice' })
  convertedOfficialInvoiceId?: Types.ObjectId;

  @Prop({ default: false })
  isDeleted: boolean;

  @Prop()
  deletedAt?: Date;
}

export const ProformaInvoiceSchema = SchemaFactory.createForClass(ProformaInvoice);
ProformaInvoiceSchema.index({ status: 1, date: -1 });
ProformaInvoiceSchema.index({ isDeleted: 1 });
