import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type CustomerDocument = Customer & Document;

export enum CustomerType {
  RETAIL = 'retail',
  WHOLESALE = 'wholesale',
}

export enum CustomerGrade {
  REGULAR = 'regular',
  SILVER = 'silver',
  GOLDEN = 'golden',
}

export enum CustomerGradeMode {
  AUTO = 'auto',
  MANUAL = 'manual',
}

@Schema({ timestamps: true })
export class Customer {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, unique: true, trim: true })
  phone: string;

  @Prop({ trim: true })
  address: string;

  /** شناسه ملی / کد ملی */
  @Prop({ trim: true })
  nationalId?: string;

  /** کد اقتصادی */
  @Prop({ trim: true })
  economicCode?: string;

  @Prop({ trim: true })
  postalCode?: string;

  @Prop({ trim: true })
  companyName?: string;

  @Prop({ enum: CustomerType, default: CustomerType.RETAIL })
  customerType: CustomerType;

  /** تخفیف کلی مشتری (درصد) روی قیمت نهایی فاکتور */
  @Prop({ default: 0, min: 0, max: 100 })
  discountPercent: number;

  /** پلن فروش: درصد سود عمده روی قیمت پایه (اختیاری — جایگزین درصد محصول) */
  @Prop({ min: 0 })
  planWholesalePercentage?: number;

  /** پلن فروش: درصد سود خرد روی قیمت پایه (اختیاری — جایگزین درصد محصول) */
  @Prop({ min: 0 })
  planRetailPercentage?: number;

  /** ارجاع به پلن فروش تعریف‌شده */
  @Prop({ type: Types.ObjectId, ref: 'SalesPlan' })
  salesPlan?: Types.ObjectId;

  @Prop({ trim: true })
  notes?: string;

  @Prop({ default: true })
  isActive: boolean;

  /** سقف اعتبار مشتری (تومان) */
  @Prop({ default: 0, min: 0 })
  creditLimit: number;

  /** گرید مشتری: عادی / نقره‌ای / طلایی */
  @Prop({ enum: CustomerGrade, default: CustomerGrade.REGULAR, index: true })
  grade: CustomerGrade;

  /** auto = محاسبه خودکار · manual = دستی */
  @Prop({ enum: CustomerGradeMode, default: CustomerGradeMode.AUTO })
  gradeMode: CustomerGradeMode;

  @Prop({ type: Date })
  gradeUpdatedAt?: Date;

  /** آمار برای گرید خودکار */
  @Prop({ default: 0, min: 0 })
  totalInvoiceCount: number;

  @Prop({ default: 0, min: 0 })
  totalPurchaseAmount: number;

  @Prop({ default: 0, min: 0 })
  paidInvoiceCount: number;
}

export const CustomerSchema = SchemaFactory.createForClass(Customer);
