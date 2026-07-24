import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type SalesPlanDocument = SalesPlan & Document;

/** سه مدل قیمت‌گذاری */
export enum PricingModel {
  FIXED = 'fixed',
  PERCENTAGE = 'percentage',
  PACKAGE = 'package',
}

@Schema({ _id: false })
export class FixedPriceItem {
  @Prop({ type: Types.ObjectId, ref: 'Product', required: true })
  product: Types.ObjectId;

  @Prop({ min: 0 })
  wholesalePrice?: number;

  @Prop({ min: 0 })
  retailPrice?: number;
}

@Schema({ _id: false })
export class PackageRuleItem {
  @Prop({ type: Types.ObjectId, ref: 'Product', required: true })
  product: Types.ObjectId;

  /** حداقل تعداد برای فعال شدن پکیج — مثلاً ۲۰ نایلون */
  @Prop({ required: true, min: 1 })
  minQuantity: number;
}

@Schema({ _id: false })
export class PackageRule {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ type: [PackageRuleItem], default: [] })
  items: PackageRuleItem[];

  /** تخفیف درصدی روی سطرهای پکیج وقتی شرط برقرار شد */
  @Prop({ min: 0, max: 100 })
  discountPercent?: number;

  /** یا قیمت ثابت کل پکیج (تومان) */
  @Prop({ min: 0 })
  fixedPackagePrice?: number;
}

@Schema({ timestamps: true })
export class SalesPlan {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ trim: true })
  description?: string;

  @Prop({ enum: PricingModel, required: true })
  pricingModel: PricingModel;

  /** مدل درصدی */
  @Prop({ min: 0 })
  wholesalePercentage?: number;

  @Prop({ min: 0 })
  retailPercentage?: number;

  @Prop({ min: 0, max: 100, default: 0 })
  discountPercent: number;

  /** مدل قیمت ثابت — لیست محصول + قیمت */
  @Prop({ type: [FixedPriceItem], default: [] })
  fixedPrices: FixedPriceItem[];

  /** مدل پکیج — مثلاً ۲۰ نایلون + ۱۰ کارتن قند */
  @Prop({ type: [PackageRule], default: [] })
  packageRules: PackageRule[];

  @Prop({ enum: ['retail', 'wholesale', 'both'], default: 'both' })
  customerType: 'retail' | 'wholesale' | 'both';

  @Prop({ default: true })
  isActive: boolean;

  /** پیشنهاد خودکار سیستم */
  @Prop({ default: false })
  isSuggested: boolean;

  @Prop({ trim: true })
  suggestionReason?: string;
}

export const SalesPlanSchema = SchemaFactory.createForClass(SalesPlan);
