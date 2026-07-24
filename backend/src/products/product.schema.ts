import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Category } from '../categories/category.schema';

export type ProductDocument = Product & Document;

export enum ProductUnitMode {
  PACKAGE = 'package',
  KILO = 'kilo',
}

@Schema({ timestamps: true })
export class Product {
  @Prop({ required: true, unique: true, trim: true })
  name: string;

  @Prop({ unique: true, sparse: true, trim: true })
  barcode: string;

  @Prop({ required: true, type: Types.ObjectId, ref: Category.name })
  category: Category;

  /** میانگین موزون / قیمت تمام‌شده هر بسته (واحد پایه) */
  @Prop({ required: true, min: 0 })
  purchasePrice: number;

  /** آخرین قیمت خرید ثبت‌شده از فاکتور خرید (هر بسته) */
  @Prop({ min: 0 })
  lastPurchasePrice?: number;

  @Prop({ min: 0 })
  wholesalePrice: number;

  /** قیمت تکی */
  @Prop({ min: 0 })
  retailPrice: number;

  /** قیمت سوپرمارکتی */
  @Prop({ min: 0 })
  supermarketPrice: number;

  @Prop({ default: 0, min: 0 })
  wholesalePercentage: number;

  @Prop({ default: 0, min: 0 })
  retailPercentage: number;

  @Prop({ default: 0, min: 0 })
  supermarketPercentage: number;

  /** موجودی بر حسب واحد پایه (بسته یا کیلو — طبق unitMode) */
  @Prop({ required: true, default: 0, min: 0 })
  stock: number;

  @Prop({ default: 0, min: 0 })
  minStock: number;

  /** برچسب نمایش: کیسه، کارتن، کیلو، عدد */
  @Prop({ required: true, default: 'بسته' })
  unit: string;

  /** فروش بر اساس بسته یا کیلو */
  @Prop({ enum: ProductUnitMode, default: ProductUnitMode.PACKAGE })
  unitMode: ProductUnitMode;

  /** وزن هر بسته به کیلو (برای تبدیل کیلو ↔ بسته) */
  @Prop({ min: 0 })
  weightPerPackage?: number;

  @Prop({ default: true })
  isActive: boolean;

  /** مخفی از کاتالوگ و سایت — موجود در انبار ولی نمایش داده نمی‌شود */
  @Prop({ default: false })
  hideFromCatalog: boolean;

  @Prop({ trim: true })
  image: string;

  /** ترتیب نمایش دستی در لیست محصولات (کمتر = بالاتر) */
  @Prop({ default: 0, index: true })
  sortOrder: number;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
