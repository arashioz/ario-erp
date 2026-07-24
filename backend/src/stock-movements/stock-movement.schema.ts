import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export enum MovementType {
  PURCHASE = 'purchase',
  SALE = 'sale',
  TRANSFER = 'transfer',
  ADJUSTMENT = 'adjustment',
  RETURN = 'return',
}

export type StockMovementDocument = StockMovement & Document;

@Schema({ timestamps: true })
export class StockMovement {
  @Prop({ required: true, type: Types.ObjectId, ref: 'Product' })
  product: Types.ObjectId;

  @Prop({ required: true, enum: MovementType })
  type: MovementType;

  @Prop({ required: true, min: 0 })
  quantity: number;

  @Prop({ required: true, default: 0 })
  remainingStock: number;

  @Prop({ type: Types.ObjectId, ref: 'Warehouse' })
  warehouse: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'PurchaseInvoice.name' })
  referenceId?: Types.ObjectId;

  @Prop({ trim: true })
  note: string;

  @Prop({ type: Types.ObjectId })
  createdBy?: Types.ObjectId;
}

export const StockMovementSchema = SchemaFactory.createForClass(StockMovement);
