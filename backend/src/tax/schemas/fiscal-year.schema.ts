import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type FiscalYearDocument = FiscalYear & Document;

export enum FiscalYearStatus {
  OPEN = 'open',
  CLOSED = 'closed',
}

@Schema({ timestamps: true, collection: 'fiscal_years' })
export class FiscalYear {
  @Prop({ required: true, unique: true, trim: true })
  code: string;

  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true, type: Date })
  startDate: Date;

  @Prop({ required: true, type: Date })
  endDate: Date;

  @Prop({ enum: FiscalYearStatus, default: FiscalYearStatus.OPEN })
  status: FiscalYearStatus;

  @Prop({ default: false })
  isCurrent: boolean;

  @Prop({ default: false })
  isDeleted: boolean;

  @Prop()
  deletedAt?: Date;
}

export const FiscalYearSchema = SchemaFactory.createForClass(FiscalYear);
FiscalYearSchema.index({ startDate: 1, endDate: 1 });
FiscalYearSchema.index({ isCurrent: 1 });
