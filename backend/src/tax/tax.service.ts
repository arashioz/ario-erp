import { BadRequestException, Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FiscalYear, FiscalYearDocument, FiscalYearStatus } from './schemas/fiscal-year.schema';
import { TaxSettings, TaxSettingsDocument } from './schemas/tax-settings.schema';
import { TaxHistory, TaxHistoryDocument, TaxHistoryKind } from './schemas/tax-history.schema';
import { CalculateTaxDto, CreateFiscalYearDto, UpdateTaxSettingsDto } from './dto/tax.dto';

export type TaxBreakdown = {
  subtotal: number;
  discount: number;
  taxableAmount: number;
  vatPercent: number;
  vatAmount: number;
  otherTaxPercent: number;
  otherTaxAmount: number;
  totalTax: number;
  grandTotal: number;
  pricesIncludeVat: boolean;
};

@Injectable()
export class TaxService implements OnModuleInit {
  constructor(
    @InjectModel(TaxSettings.name) private readonly settingsModel: Model<TaxSettingsDocument>,
    @InjectModel(FiscalYear.name) private readonly fiscalModel: Model<FiscalYearDocument>,
    @InjectModel(TaxHistory.name) private readonly historyModel: Model<TaxHistoryDocument>,
  ) {}

  async onModuleInit() {
    const count = await this.settingsModel.countDocuments();
    if (count === 0) {
      await this.settingsModel.create({});
    }
    const fyCount = await this.fiscalModel.countDocuments({ isDeleted: { $ne: true } });
    if (fyCount === 0) {
      const now = new Date();
      const year = now.getFullYear();
      await this.fiscalModel.create({
        code: String(year),
        title: `سال مالی ${year}`,
        startDate: new Date(`${year}-03-21`),
        endDate: new Date(`${year + 1}-03-20`),
        isCurrent: true,
        status: FiscalYearStatus.OPEN,
      });
    }
  }

  async getSettings() {
    let doc = await this.settingsModel.findOne().lean();
    if (!doc) {
      doc = (await this.settingsModel.create({})).toObject();
    }
    return doc;
  }

  async updateSettings(dto: UpdateTaxSettingsDto, actorName?: string) {
    const existing = await this.settingsModel.findOne();
    const before = existing ? existing.toObject() : {};
    let saved: TaxSettingsDocument;
    if (!existing) {
      saved = await this.settingsModel.create(dto);
    } else {
      Object.assign(existing, dto);
      saved = await existing.save();
    }
    await this.historyModel.create({
      kind: TaxHistoryKind.SETTINGS_CHANGE,
      title: 'به‌روزرسانی تنظیمات مالیاتی',
      payload: { before, after: saved.toObject() },
      actorName,
    });
    return saved;
  }

  calculate(input: {
    amount: number;
    discount?: number;
    vatPercent?: number;
    otherTaxPercent?: number;
    pricesIncludeVat?: boolean;
    vatEnabled?: boolean;
  }): TaxBreakdown {
    const discount = Math.max(0, Number(input.discount || 0));
    const vatEnabled = input.vatEnabled !== false;
    const vatPercent = vatEnabled ? Number(input.vatPercent ?? 10) : 0;
    const otherTaxPercent = Number(input.otherTaxPercent || 0);
    const pricesIncludeVat = Boolean(input.pricesIncludeVat);

    let subtotal = Math.max(0, Number(input.amount || 0));
    let taxableAmount = Math.max(0, subtotal - discount);
    let vatAmount = 0;
    let otherTaxAmount = 0;
    let grandTotal = taxableAmount;

    if (pricesIncludeVat && vatPercent > 0) {
      const net = taxableAmount / (1 + vatPercent / 100);
      vatAmount = Math.round(taxableAmount - net);
      taxableAmount = Math.round(net);
      otherTaxAmount = Math.round((taxableAmount * otherTaxPercent) / 100);
      grandTotal = taxableAmount + vatAmount + otherTaxAmount;
      subtotal = taxableAmount + discount;
    } else {
      vatAmount = Math.round((taxableAmount * vatPercent) / 100);
      otherTaxAmount = Math.round((taxableAmount * otherTaxPercent) / 100);
      grandTotal = taxableAmount + vatAmount + otherTaxAmount;
    }

    return {
      subtotal,
      discount,
      taxableAmount,
      vatPercent,
      vatAmount,
      otherTaxPercent,
      otherTaxAmount,
      totalTax: vatAmount + otherTaxAmount,
      grandTotal,
      pricesIncludeVat,
    };
  }

  async calculateWithSettings(dto: CalculateTaxDto): Promise<TaxBreakdown> {
    const settings = await this.getSettings();
    const result = this.calculate({
      amount: dto.amount,
      discount: dto.discount,
      vatPercent: dto.vatPercent ?? settings.vatPercent,
      otherTaxPercent: settings.otherTaxPercent,
      pricesIncludeVat: dto.pricesIncludeVat ?? settings.pricesIncludeVat,
      vatEnabled: settings.vatEnabled,
    });
    await this.historyModel.create({
      kind: TaxHistoryKind.CALCULATION,
      title: 'محاسبه مالیات',
      payload: { input: dto, result },
    });
    return result;
  }

  async listFiscalYears() {
    return this.fiscalModel
      .find({ isDeleted: { $ne: true } })
      .sort({ startDate: -1 })
      .lean();
  }

  async createFiscalYear(dto: CreateFiscalYearDto) {
    if (dto.isCurrent) {
      await this.fiscalModel.updateMany({}, { $set: { isCurrent: false } });
    }
    return this.fiscalModel.create({
      ...dto,
      startDate: new Date(dto.startDate),
      endDate: new Date(dto.endDate),
      status: FiscalYearStatus.OPEN,
    });
  }

  async setCurrentFiscalYear(id: string) {
    const fy = await this.fiscalModel.findById(id);
    if (!fy || fy.isDeleted) throw new NotFoundException('سال مالی یافت نشد');
    await this.fiscalModel.updateMany({}, { $set: { isCurrent: false } });
    fy.isCurrent = true;
    await fy.save();
    return fy;
  }

  async closeFiscalYear(id: string) {
    const fy = await this.fiscalModel.findById(id);
    if (!fy || fy.isDeleted) throw new NotFoundException('سال مالی یافت نشد');
    if (fy.status === FiscalYearStatus.CLOSED) {
      throw new BadRequestException('این سال مالی قبلاً بسته شده است');
    }
    fy.status = FiscalYearStatus.CLOSED;
    fy.isCurrent = false;
    await fy.save();
    await this.historyModel.create({
      kind: TaxHistoryKind.FISCAL_CLOSE,
      title: `بستن سال مالی ${fy.code}`,
      payload: { fiscalYearId: fy._id, code: fy.code },
    });
    return fy;
  }

  async getCurrentFiscalYear() {
    const current = await this.fiscalModel.findOne({ isCurrent: true, isDeleted: { $ne: true } }).lean();
    if (current) return current;
    return this.fiscalModel.findOne({ isDeleted: { $ne: true } }).sort({ startDate: -1 }).lean();
  }

  async history(limit = 50) {
    return this.historyModel
      .find({ isDeleted: { $ne: true } })
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();
  }

  /** Aggregate VAT from official invoices for tax report */
  async taxReportSummary(from?: Date, to?: Date) {
    return {
      from: from?.toISOString() || null,
      to: to?.toISOString() || null,
      note: 'گزارش کامل از OfficialInvoice در سرویس فاکتور رسمی تجمیع می‌شود',
    };
  }
}
