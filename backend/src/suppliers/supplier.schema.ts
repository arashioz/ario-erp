import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type SupplierDocument = Supplier & Document;

@Schema({ timestamps: true })
export class Supplier {
  @Prop({ required: true, trim: true, unique: true })
  name: string;

  @Prop({ trim: true })
  phone?: string;

  @Prop({ trim: true })
  contactPerson?: string;

  @Prop({ trim: true })
  notes?: string;

  /** مانده اول دوره (بدهی به تأمین‌کننده) */
  @Prop({ default: 0, min: 0 })
  openingBalance: number;

  @Prop({ default: true })
  isActive: boolean;
}

export const SupplierSchema = SchemaFactory.createForClass(Supplier);
