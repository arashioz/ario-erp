import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type OfficialInvoiceDocument = OfficialInvoice & Document;

export enum OfficialInvoiceStatus {
  DRAFT = 'draft',
  ISSUED = 'issued',
  PAID = 'paid',
  PENDING = 'pending',
  CANCELLED = 'cancelled',
  RETURNED = 'returned',
  ARCHIVED = 'archived',
}

export interface OfficialInvoiceItem {
  product?: Types.ObjectId;
  productName: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  discount: number;
  taxPercent: number;
  taxAmount: number;
  vatPercent: number;
  vatAmount: number;
  lineTotal: number;
}

@Schema({ timestamps: true, collection: 'official_invoices' })
export class OfficialInvoice {
  @Prop({ required: true, unique: true, trim: true })
  invoiceNumber: string;

  @Prop({ required: true })
  sequentialNumber: number;

  @Prop({ required: true, trim: true })
  fiscalYear: string;

  @Prop({ required: true, type: Date, default: Date.now })
  invoiceDate: Date;

  @Prop()
  dueDate?: Date;

  @Prop({ enum: OfficialInvoiceStatus, default: OfficialInvoiceStatus.DRAFT })
  status: OfficialInvoiceStatus;

  @Prop({ type: Types.ObjectId, ref: 'Customer' })
  customer?: Types.ObjectId;

  @Prop({ trim: true, required: true })
  customerName: string;

  @Prop({ trim: true })
  customerNationalId?: string;

  @Prop({ trim: true })
  customerEconomicCode?: string;

  @Prop({ trim: true })
  customerPostalCode?: string;

  @Prop({ trim: true })
  customerAddress?: string;

  @Prop({ trim: true })
  customerPhone?: string;

  @Prop({ trim: true })
  companyName?: string;

  @Prop({ trim: true })
  companyNationalId?: string;

  @Prop({ trim: true })
  companyEconomicCode?: string;

  @Prop({ trim: true })
  companyPostalCode?: string;

  @Prop({ trim: true })
  companyAddress?: string;

  @Prop({ trim: true })
  companyPhone?: string;

  @Prop({ type: [Object], default: [] })
  items: OfficialInvoiceItem[];

  @Prop({ default: 0, min: 0 })
  subtotal: number;

  @Prop({ default: 0, min: 0 })
  discountTotal: number;

  @Prop({ default: 0, min: 0 })
  taxTotal: number;

  @Prop({ default: 0, min: 0 })
  vatTotal: number;

  @Prop({ default: 0, min: 0 })
  shippingCost: number;

  @Prop({ default: 0, min: 0 })
  finalAmount: number;

  @Prop({ trim: true, default: 'IRR' })
  currency: string;

  @Prop({ trim: true })
  notes?: string;

  @Prop({ type: [String], default: [] })
  attachments: string[];

  @Prop({ type: Types.ObjectId, ref: 'ProformaInvoice' })
  proformaId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'SaleInvoice' })
  saleInvoiceId?: Types.ObjectId;

  /** سامانه مودیان linkage */
  @Prop({ type: Types.ObjectId, ref: 'MoodianSubmission' })
  moodianSubmissionId?: Types.ObjectId;

  @Prop({ trim: true })
  moodianStatus?: string;

  @Prop({ trim: true })
  qrPayload?: string;

  @Prop({ default: false })
  accountingPosted: boolean;

  @Prop({ type: Types.ObjectId, ref: 'AdminUser' })
  createdBy?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'AdminUser' })
  issuedBy?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'AdminUser' })
  cancelledBy?: Types.ObjectId;

  @Prop()
  issuedAt?: Date;

  @Prop()
  cancelledAt?: Date;

  @Prop({ default: false })
  isDeleted: boolean;

  @Prop()
  deletedAt?: Date;
}

export const OfficialInvoiceSchema = SchemaFactory.createForClass(OfficialInvoice);
OfficialInvoiceSchema.index({ status: 1, invoiceDate: -1 });
OfficialInvoiceSchema.index({ fiscalYear: 1, sequentialNumber: 1 }, { unique: true });
OfficialInvoiceSchema.index({ customer: 1 });
OfficialInvoiceSchema.index({ isDeleted: 1 });
