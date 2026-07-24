import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import {
  PricingModel,
  FixedPriceItem,
  PackageRule,
} from '../sales-plans/sales-plan.schema';

export type FestivalDocument = Festival & Document;

@Schema({ timestamps: true })
export class Festival {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ trim: true })
  description?: string;

  @Prop({ required: true })
  startDate: Date;

  @Prop({ required: true })
  endDate: Date;

  @Prop({ enum: PricingModel, required: true })
  pricingModel: PricingModel;

  @Prop({ min: 0 })
  wholesalePercentage?: number;

  @Prop({ min: 0 })
  retailPercentage?: number;

  @Prop({ min: 0, max: 100, default: 0 })
  discountPercent: number;

  @Prop({ type: [FixedPriceItem], default: [] })
  fixedPrices: FixedPriceItem[];

  @Prop({ type: [PackageRule], default: [] })
  packageRules: PackageRule[];

  @Prop({ enum: ['retail', 'wholesale', 'both'], default: 'both' })
  customerType: 'retail' | 'wholesale' | 'both';

  /** اولویت بالاتر = اعمال زودتر در صورت چند جشنواره همزمان */
  @Prop({ default: 0 })
  priority: number;

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ type: Types.ObjectId, ref: 'SalesPlan' })
  linkedSalesPlan?: Types.ObjectId;
}

export const FestivalSchema = SchemaFactory.createForClass(Festival);
FestivalSchema.index({ startDate: 1, endDate: 1, isActive: 1 });
