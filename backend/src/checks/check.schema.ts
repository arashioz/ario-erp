import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type CheckDocument = Check & Document;

export enum CheckStatus {
  PENDING = 'pending',
  PAID = 'paid',
  BOUNCED = 'bounced',
  CANCELLED = 'cancelled',
}

@Schema({ timestamps: true })
export class Check {
  @Prop({ required: true, trim: true })
  checkNumber: string;

  @Prop({ required: true, min: 0 })
  amount: number;

  @Prop({ required: true })
  dueDate: Date;

  @Prop({ type: Types.ObjectId, ref: 'Customer' })
  customer?: Types.ObjectId;

  @Prop({ trim: true })
  customerName?: string;

  @Prop({ trim: true })
  customerPhone?: string;

  @Prop({ trim: true })
  bankName?: string;

  @Prop({ enum: CheckStatus, default: CheckStatus.PENDING })
  status: CheckStatus;

  @Prop({ type: Types.ObjectId, ref: 'SaleInvoice' })
  saleInvoice?: Types.ObjectId;

  @Prop({ trim: true })
  notes?: string;

  @Prop()
  paidAt?: Date;
}

export const CheckSchema = SchemaFactory.createForClass(Check);
