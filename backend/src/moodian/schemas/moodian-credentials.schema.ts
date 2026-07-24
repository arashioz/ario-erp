import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type MoodianCredentialsDocument = MoodianCredentials & Document;

/**
 * Encrypted credential store for سامانه مودیان.
 * Secrets are AES-encrypted with MOODIAN_ENCRYPTION_KEY — never plaintext in DB.
 */
@Schema({ timestamps: true, collection: 'moodian_credentials' })
export class MoodianCredentials {
  @Prop({ required: true, unique: true, default: 'default' })
  key: string;

  @Prop({ trim: true })
  clientIdEncrypted?: string;

  @Prop({ trim: true })
  clientSecretEncrypted?: string;

  @Prop({ trim: true })
  apiTokenEncrypted?: string;

  @Prop({ trim: true })
  certificatePemEncrypted?: string;

  @Prop({ trim: true })
  privateKeyEncrypted?: string;

  /** Base URL — configurable without code change */
  @Prop({ trim: true, default: '' })
  apiBaseUrl: string;

  @Prop({ trim: true, default: '' })
  submitPath: string;

  @Prop({ trim: true, default: '' })
  inquiryPath: string;

  @Prop({ default: true })
  sandbox: boolean;

  @Prop({ default: true })
  enabled: boolean;

  @Prop({ trim: true })
  notes?: string;
}

export const MoodianCredentialsSchema = SchemaFactory.createForClass(MoodianCredentials);
