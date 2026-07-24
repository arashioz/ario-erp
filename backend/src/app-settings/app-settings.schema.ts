import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type AppSettingsDocument = AppSettings & Document;

@Schema({ timestamps: true, collection: 'app_settings' })
export class AppSettings {
  /** رمز حذف فاکتور/سفارش و ایمپورت بک‌آپ */
  @Prop({ trim: true, default: 'ario-delete-2026' })
  deletePassword: string;

  /** رمز ویرایش فاکتور خرید */
  @Prop({ trim: true, default: 'ario-delete-2026' })
  editPurchasePassword: string;

  /** گریدبندی خودکار مشتری فعال باشد */
  @Prop({ default: true })
  autoGradeEnabled: boolean;

  @Prop({ default: 5, min: 0 })
  goldenMinInvoiceCount: number;

  @Prop({ default: 50_000_000, min: 0 })
  goldenMinTotalAmount: number;

  @Prop({ default: 3, min: 0 })
  goldenMinPaidInvoices: number;

  /** درصد سود پیش‌فرض عمده (برای قیمت‌دهی کلی) */
  @Prop({ default: 10, min: 0 })
  defaultWholesalePercentage: number;

  /** درصد سود پیش‌فرض تکی */
  @Prop({ default: 20, min: 0 })
  defaultRetailPercentage: number;

  /** درصد سود پیش‌فرض سوپرمارکت */
  @Prop({ default: 15, min: 0 })
  defaultSupermarketPercentage: number;
}

export const AppSettingsSchema = SchemaFactory.createForClass(AppSettings);
