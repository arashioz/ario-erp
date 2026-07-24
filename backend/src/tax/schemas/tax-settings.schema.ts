import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TaxSettingsDocument = TaxSettings & Document;

@Schema({ timestamps: true, collection: 'tax_settings' })
export class TaxSettings {
  @Prop({ default: 10, min: 0, max: 100 })
  vatPercent: number;

  @Prop({ default: 0, min: 0, max: 100 })
  otherTaxPercent: number;

  @Prop({ default: true })
  vatEnabled: boolean;

  @Prop({ default: false })
  pricesIncludeVat: boolean;

  @Prop({ trim: true, default: '2201' })
  vatPayableAccountCode: string;

  @Prop({ trim: true, default: '1401' })
  vatReceivableAccountCode: string;

  @Prop({ trim: true })
  taxOfficeCode?: string;

  @Prop({ trim: true })
  taxFileNumber?: string;

  @Prop({ trim: true })
  notes?: string;
}

export const TaxSettingsSchema = SchemaFactory.createForClass(TaxSettings);
