import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CompanyProfileDocument = CompanyProfile & Document;

/** Single-document company master data for official invoices */
@Schema({ timestamps: true, collection: 'company_profile' })
export class CompanyProfile {
  @Prop({ required: true, trim: true, default: 'آریو قند' })
  name: string;

  @Prop({ trim: true })
  nameEn?: string;

  @Prop({ trim: true })
  nationalId?: string;

  @Prop({ trim: true })
  economicCode?: string;

  @Prop({ trim: true })
  registrationNumber?: string;

  @Prop({ trim: true })
  postalCode?: string;

  @Prop({ trim: true })
  address?: string;

  @Prop({ trim: true })
  phone?: string;

  @Prop({ trim: true })
  fax?: string;

  @Prop({ trim: true })
  email?: string;

  @Prop({ trim: true })
  website?: string;

  @Prop({ trim: true })
  logoUrl?: string;

  @Prop({ trim: true, default: 'IRR' })
  defaultCurrency: string;

  @Prop({ default: 10 })
  defaultVatPercent: number;

  @Prop({ trim: true })
  stampNote?: string;
}

export const CompanyProfileSchema = SchemaFactory.createForClass(CompanyProfile);
