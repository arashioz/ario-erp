import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { FollowUp, FollowUpDocument } from './follow-up.schema';
import { Customer, CustomerDocument } from '../customers/customer.schema';
import { SaleInvoice, SaleInvoiceDocument } from '../invoices/sale/sale-invoice.schema';

@Injectable()
export class FollowUpsService {
  constructor(
    @InjectModel(FollowUp.name) private followUpModel: Model<FollowUpDocument>,
    @InjectModel(Customer.name) private customerModel: Model<CustomerDocument>,
    @InjectModel(SaleInvoice.name) private saleInvoiceModel: Model<SaleInvoiceDocument>,
  ) {}

  /**
   * مشتریانی که بیش از N روز از آخرین فاکتورشان گذشته (یا هرگز خرید نکرده‌اند)
   */
  async listDue(days = 30) {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);

    const lastSales = await this.saleInvoiceModel.aggregate([
      { $sort: { date: -1 } },
      {
        $group: {
          _id: '$customer',
          lastSaleDate: { $first: '$date' },
          lastAmount: { $first: '$totalAmount' },
          invoiceCount: { $sum: 1 },
          totalAmount: { $sum: '$totalAmount' },
        },
      },
    ]);

    const lastMap = new Map<string, (typeof lastSales)[0]>();
    for (const row of lastSales) {
      if (row._id) lastMap.set(String(row._id), row);
    }

    const customers = await this.customerModel
      .find({ isActive: { $ne: false } })
      .select('name phone address customerType')
      .lean()
      .exec();

    const followUps = await this.followUpModel
      .find()
      .populate('marketer', 'name phone')
      .lean()
      .exec();
    const fuMap = new Map(followUps.map((f) => [String(f.customer), f]));

    const due: Array<Record<string, unknown>> = [];

    for (const c of customers) {
      const id = String(c._id);
      const sale = lastMap.get(id);
      const lastSaleDate = sale?.lastSaleDate ? new Date(sale.lastSaleDate) : null;
      const daysSince = lastSaleDate
        ? Math.floor((Date.now() - lastSaleDate.getTime()) / 86400000)
        : null;

      const isDue = !lastSaleDate || lastSaleDate < cutoff;
      if (!isDue) continue;

      const fu = fuMap.get(id);
      due.push({
        customer: c,
        lastSaleDate,
        daysSince: daysSince ?? 999,
        invoiceCount: sale?.invoiceCount || 0,
        totalAmount: sale?.totalAmount || 0,
        followUp: fu
          ? {
              _id: fu._id,
              done: fu.done,
              notes: fu.notes,
              doneAt: fu.doneAt,
              lastContactAt: fu.lastContactAt,
              remindAt: (fu as { remindAt?: Date }).remindAt,
              marketer: fu.marketer,
            }
          : null,
      });
    }

    due.sort((a, b) => Number(b.daysSince) - Number(a.daysSince));
    return { days, cutoff, items: due };
  }

  async upsert(
    customerId: string,
    body: { done?: boolean; notes?: string; marketer?: string; remindAt?: string | null },
  ) {
    if (!Types.ObjectId.isValid(customerId)) {
      return null;
    }
    const update: Record<string, unknown> = {};
    if (body.notes !== undefined) update.notes = body.notes;
    if (body.marketer) update.marketer = new Types.ObjectId(body.marketer);
    if (body.remindAt !== undefined) {
      update.remindAt = body.remindAt ? new Date(body.remindAt) : null;
    }
    if (body.done !== undefined) {
      update.done = body.done;
      update.doneAt = body.done ? new Date() : null;
      if (body.done) update.lastContactAt = new Date();
    }

    return this.followUpModel
      .findOneAndUpdate(
        { customer: new Types.ObjectId(customerId) },
        { $set: update, $setOnInsert: { customer: new Types.ObjectId(customerId) } },
        { new: true, upsert: true },
      )
      .populate('marketer', 'name phone')
      .exec();
  }
}
