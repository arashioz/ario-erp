import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { DocStatus } from './expense.schema';

export type JournalEntryDocument = JournalEntry & Document;

@Schema({ _id: false })
export class JournalLine {
  @Prop({ type: Types.ObjectId, ref: 'Account', required: true })
  account: Types.ObjectId;

  @Prop({ default: 0, min: 0 })
  debit: number;

  @Prop({ default: 0, min: 0 })
  credit: number;

  @Prop({ trim: true })
  description?: string;
}

@Schema({ timestamps: true })
export class JournalEntry {
  @Prop({ required: true, unique: true })
  journalNumber: string;

  @Prop({ required: true, default: () => new Date() })
  date: Date;

  @Prop({ trim: true })
  description?: string;

  @Prop({ type: [JournalLine], required: true })
  lines: JournalLine[];

  @Prop({ enum: DocStatus, default: DocStatus.DRAFT })
  status: DocStatus;

  @Prop({ default: 0 })
  totalDebit: number;

  @Prop({ default: 0 })
  totalCredit: number;
}

export const JournalEntrySchema = SchemaFactory.createForClass(JournalEntry);
