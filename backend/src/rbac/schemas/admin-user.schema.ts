import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { SystemRole } from '../../common/permissions.constants';

export type AdminUserDocument = AdminUser & Document;

@Schema({ timestamps: true, collection: 'admin_users' })
export class AdminUser {
  @Prop({ required: true, unique: true, trim: true, lowercase: true })
  username: string;

  @Prop({ required: true, trim: true })
  displayName: string;

  /** bcrypt hash — for phase 3 foundation; login wiring optional */
  @Prop({ required: true })
  passwordHash: string;

  @Prop({ enum: SystemRole, default: SystemRole.ACCOUNTANT })
  role: SystemRole;

  /** Extra granular permissions beyond role defaults */
  @Prop({ type: [String], default: [] })
  permissions: string[];

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ default: false })
  isDeleted: boolean;

  @Prop()
  deletedAt?: Date;

  @Prop()
  lastLoginAt?: Date;
}

export const AdminUserSchema = SchemaFactory.createForClass(AdminUser);
AdminUserSchema.index({ role: 1, isActive: 1 });
