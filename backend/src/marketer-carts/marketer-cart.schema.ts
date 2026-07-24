import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Marketer } from '../marketers/marketer.schema';
import { Customer } from '../customers/customer.schema';

export type MarketerCartDocument = MarketerCart & Document;

export enum MarketerCartStatus {
  ACTIVE = 'active',
  ABANDONED = 'abandoned',
  CONVERTED = 'converted',
}

export interface MarketerCartItem {
  productId: Types.ObjectId;
  productName: string;
  quantity: number;
  unitPrice?: number;
  image?: string;
}

@Schema({ timestamps: true, collection: 'marketer_carts' })
export class MarketerCart {
  @Prop({ type: Types.ObjectId, ref: Marketer.name, required: true, index: true })
  marketer: Types.ObjectId;

  @Prop({ trim: true, index: true })
  customerPhone?: string;

  @Prop({ trim: true })
  customerName?: string;

  @Prop({ type: Types.ObjectId, ref: Customer.name })
  customer?: Types.ObjectId;

  @Prop({ default: 'wholesale' })
  saleType: string;

  @Prop({ type: [Object], default: [] })
  items: MarketerCartItem[];

  @Prop({ default: 0, min: 0 })
  totalAmount: number;

  @Prop({ enum: MarketerCartStatus, default: MarketerCartStatus.ACTIVE, index: true })
  status: MarketerCartStatus;

  @Prop({ trim: true })
  notes?: string;

  @Prop({ trim: true })
  address?: string;

  @Prop({ type: Object })
  coords?: { lat: number; lng: number };

  @Prop({ trim: true })
  salesPlan?: string;

  @Prop({ default: 0, min: 0, max: 100 })
  discountPercent?: number;

  @Prop({ type: Date, default: Date.now })
  lastActivityAt: Date;
}

export const MarketerCartSchema = SchemaFactory.createForClass(MarketerCart);
MarketerCartSchema.index({ marketer: 1, customerPhone: 1, status: 1 });
