import { ForbiddenException, Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AppSettings, AppSettingsDocument } from './app-settings.schema';
import { UpdateAppSettingsDto } from './dto/update-app-settings.dto';

export type AppPasswordKind = 'delete' | 'editPurchase';

@Injectable()
export class AppSettingsService implements OnModuleInit {
  constructor(
    @InjectModel(AppSettings.name)
    private settingsModel: Model<AppSettingsDocument>,
  ) {}

  async onModuleInit() {
    await this.ensureDefaults();
  }

  private envFallback(kind: AppPasswordKind): string {
    if (kind === 'editPurchase') {
      return process.env.ADMIN_EDIT_PURCHASE_PASSWORD || process.env.ADMIN_DELETE_PASSWORD || 'ario-delete-2026';
    }
    return process.env.ADMIN_DELETE_PASSWORD || 'ario-delete-2026';
  }

  async ensureDefaults(): Promise<AppSettingsDocument> {
    let doc = await this.settingsModel.findOne().exec();
    if (!doc) {
      doc = await this.settingsModel.create({
        deletePassword: this.envFallback('delete'),
        editPurchasePassword: this.envFallback('editPurchase'),
      });
    }
    return doc;
  }

  async getSettings() {
    const doc = await this.ensureDefaults();
    return doc.toObject();
  }

  /** رمز را برای مقایسه برمی‌گرداند — env فقط اگر DB خالی باشد */
  async getPassword(kind: AppPasswordKind): Promise<string> {
    const doc = await this.ensureDefaults();
    if (kind === 'editPurchase') return doc.editPurchasePassword || this.envFallback(kind);
    return doc.deletePassword || this.envFallback(kind);
  }

  async verifyPassword(kind: AppPasswordKind, password?: string): Promise<boolean> {
    if (!password) return false;
    const expected = await this.getPassword(kind);
    return password === expected;
  }

  assertPassword(kind: AppPasswordKind, password?: string) {
    if (!password) {
      throw new ForbiddenException('رمز الزامی است');
    }
    return this.verifyPassword(kind, password).then((ok) => {
      if (!ok) throw new ForbiddenException('رمز نادرست است');
    });
  }

  async updateSettings(dto: UpdateAppSettingsDto) {
    const doc = await this.ensureDefaults();

    if (dto.deletePassword || dto.editPurchasePassword) {
      const current = dto.currentDeletePassword;
      const ok = await this.verifyPassword('delete', current);
      if (!ok) throw new ForbiddenException('رمز فعلی حذف/تنظیمات نادرست است');
    }

    if (dto.deletePassword) doc.deletePassword = dto.deletePassword.trim();
    if (dto.editPurchasePassword) doc.editPurchasePassword = dto.editPurchasePassword.trim();
    if (dto.autoGradeEnabled !== undefined) doc.autoGradeEnabled = dto.autoGradeEnabled;
    if (dto.goldenMinInvoiceCount !== undefined) doc.goldenMinInvoiceCount = dto.goldenMinInvoiceCount;
    if (dto.goldenMinTotalAmount !== undefined) doc.goldenMinTotalAmount = dto.goldenMinTotalAmount;
    if (dto.goldenMinPaidInvoices !== undefined) doc.goldenMinPaidInvoices = dto.goldenMinPaidInvoices;
    if (dto.defaultWholesalePercentage !== undefined) {
      doc.defaultWholesalePercentage = dto.defaultWholesalePercentage;
    }
    if (dto.defaultRetailPercentage !== undefined) {
      doc.defaultRetailPercentage = dto.defaultRetailPercentage;
    }
    if (dto.defaultSupermarketPercentage !== undefined) {
      doc.defaultSupermarketPercentage = dto.defaultSupermarketPercentage;
    }

    await doc.save();
    return doc.toObject();
  }

  async getGradingRules() {
    const doc = await this.ensureDefaults();
    return {
      autoGradeEnabled: doc.autoGradeEnabled,
      goldenMinInvoiceCount: doc.goldenMinInvoiceCount,
      goldenMinTotalAmount: doc.goldenMinTotalAmount,
      goldenMinPaidInvoices: doc.goldenMinPaidInvoices,
    };
  }
}
