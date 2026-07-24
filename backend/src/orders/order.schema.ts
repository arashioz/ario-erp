import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type OrderDocument = Order & Document;

export interface OrderItem {
  product: Types.ObjectId;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  PREPARING = 'preparing',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
}

export enum OrderType {
  WHOLESALE = 'wholesale',
  RETAIL = 'retail',
}

export enum PaymentStatus {
  UNPAID = 'unpaid',
  PARTIAL = 'partial',
  PAID = 'paid',
}

@Schema({ timestamps: true })
export class Order {
  @Prop({ required: true, unique: true, trim: true })
  orderNumber: string;

  @Prop({ required: true, trim: true })
  customerPhone: string;

  @Prop({ trim: true })
  customerName?: string;

  @Prop({ required: true, enum: OrderType, default: OrderType.RETAIL })
  type: OrderType;

  @Prop({ required: true, enum: OrderStatus, default: OrderStatus.PENDING })
  status: OrderStatus;

  @Prop({ required: true, default: 0 })
  totalAmount: number;

  @Prop({ required: true, default: 0 })
  totalQuantity: number;

  @Prop({ type: [Object], required: true, default: [] })
  items: OrderItem[];

  @Prop({ type: Types.ObjectId, ref: 'Customer' })
  customer?: Types.ObjectId;

  @Prop({ trim: true })
  address?: string;

  /** شهر مقصد ارسال — برای سفارش فروشگاه عمومی */
  @Prop({ trim: true })
  city?: string;

  @Prop({ trim: true })
  notes?: string;

  @Prop({ type: Types.ObjectId, ref: 'Marketer' })
  marketer?: Types.ObjectId;

  @Prop({ default: false })
  isConvertedToInvoice: boolean;

  /** admin | storefront */
  @Prop({ default: 'admin' })
  source: string;

  @Prop({ enum: PaymentStatus, default: PaymentStatus.UNPAID })
  paymentStatus: PaymentStatus;

  @Prop()
  paymentDueDate?: Date;

  @Prop()
  paidAt?: Date;

  @Prop({ trim: true })
  paymentMethod?: string;

  @Prop({ trim: true })
  paymentNotes?: string;

  /** فاکتور فروش ساخته‌شده از این سفارش */
  @Prop({ type: Types.ObjectId, ref: 'SaleInvoice' })
  saleInvoice?: Types.ObjectId;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
