import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Target, TargetDocument } from './target.schema';
import { UpsertTargetDto } from './dto/upsert-target.dto';
import { SaleInvoice, SaleInvoiceDocument } from '../invoices/sale/sale-invoice.schema';

@Injectable()
export class TargetsService {
  constructor(
    @InjectModel(Target.name) private targetModel: Model<TargetDocument>,
    @InjectModel(SaleInvoice.name) private saleInvoiceModel: Model<SaleInvoiceDocument>,
  ) {}

  async upsert(dto: UpsertTargetDto) {
    if (dto.month < 0 || dto.month > 12) {
      throw new BadRequestException('ماه نامعتبر است');
    }
    return this.targetModel
      .findOneAndUpdate(
        { year: dto.year, month: dto.month },
        {
          year: dto.year,
          month: dto.month,
          revenueTarget: dto.revenueTarget || 0,
          salesTarget: dto.salesTarget || 0,
          notes: dto.notes,
        },
        { upsert: true, new: true },
      )
      .exec();
  }

  async findAll(year?: number) {
    const query: any = {};
    if (year) query.year = year;
    return this.targetModel.find(query).sort({ year: -1, month: 1 }).exec();
  }

  async getProgress(year?: number, month?: number) {
    const now = new Date();
    const y = year || now.getFullYear();
    const m = month != null ? month : now.getMonth() + 1;

    const monthlyTarget = await this.targetModel.findOne({ year: y, month: m }).exec();
    const yearlyTarget = await this.targetModel.findOne({ year: y, month: 0 }).exec();

    const startOfMonth = new Date(y, m - 1, 1);
    const endOfMonth = new Date(y, m, 0, 23, 59, 59, 999);
    const startOfYear = new Date(y, 0, 1);
    const endOfYear = new Date(y, 11, 31, 23, 59, 59, 999);

    const [monthAgg, yearAgg] = await Promise.all([
      this.saleInvoiceModel.aggregate([
        { $match: { date: { $gte: startOfMonth, $lte: endOfMonth } } },
        {
          $group: {
            _id: null,
            revenue: { $sum: '$totalAmount' },
            sales: { $sum: '$totalQuantity' },
            invoices: { $sum: 1 },
          },
        },
      ]),
      this.saleInvoiceModel.aggregate([
        { $match: { date: { $gte: startOfYear, $lte: endOfYear } } },
        {
          $group: {
            _id: null,
            revenue: { $sum: '$totalAmount' },
            sales: { $sum: '$totalQuantity' },
            invoices: { $sum: 1 },
          },
        },
      ]),
    ]);

    const monthActual = {
      revenue: monthAgg[0]?.revenue || 0,
      sales: monthAgg[0]?.sales || 0,
      invoices: monthAgg[0]?.invoices || 0,
    };
    const yearActual = {
      revenue: yearAgg[0]?.revenue || 0,
      sales: yearAgg[0]?.sales || 0,
      invoices: yearAgg[0]?.invoices || 0,
    };

    const pct = (actual: number, target: number) =>
      target > 0 ? Math.min(100, Math.round((actual / target) * 100)) : 0;

    return {
      year: y,
      month: m,
      monthly: {
        target: monthlyTarget || { revenueTarget: 0, salesTarget: 0 },
        actual: monthActual,
        revenuePercent: pct(monthActual.revenue, monthlyTarget?.revenueTarget || 0),
        salesPercent: pct(monthActual.sales, monthlyTarget?.salesTarget || 0),
      },
      yearly: {
        target: yearlyTarget || { revenueTarget: 0, salesTarget: 0 },
        actual: yearActual,
        revenuePercent: pct(yearActual.revenue, yearlyTarget?.revenueTarget || 0),
        salesPercent: pct(yearActual.sales, yearlyTarget?.salesTarget || 0),
      },
    };
  }

  async remove(id: string) {
    return this.targetModel.findByIdAndDelete(id).exec();
  }
}
