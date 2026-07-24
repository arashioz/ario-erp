import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type TaxHistoryDocument = TaxHistory & Document;

export enum TaxHistoryKind {
  CALCULATION = 'calculation',
  SETTINGS_CHANGE = 'settings_change',
  REPORT = 'report',
  FISCAL_CLOSE = 'fiscal_close',
}

@Schema({ timestamps: true, collection: 'tax_history' })
export class TaxHistory {
  @Prop({ enum: TaxHistoryKind, required: true })
  kind: TaxHistoryKind;

  @Prop({ trim: true })
  title?: string;

  @Prop({ type: Object, default: {} })
  payload: Record<string, unknown>;

  @Prop({ type: Types.ObjectId, ref: 'AdminUser' })
  actorId?: Types.ObjectId;

  @Prop({ trim: true })
  actorName?: string;

  @Prop({ default: false })
  isDeleted: boolean;

  @Prop()
  deletedAt?: Date;
}

export const TaxHistorySchema = SchemaFactory.createForClass(TaxHistory);
TaxHistorySchema.index({ kind: 1, createdAt: -1 });
