import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Reminder, ReminderDocument } from './reminder.schema';
import { FollowUp, FollowUpDocument } from '../follow-ups/follow-up.schema';
import { SaleInvoice, SaleInvoiceDocument, InvoicePaymentStatus } from '../invoices/sale/sale-invoice.schema';
import { Check, CheckDocument, CheckStatus } from '../checks/check.schema';

@Injectable()
export class RemindersService {
  constructor(
    @InjectModel(Reminder.name) private reminderModel: Model<ReminderDocument>,
    @InjectModel(FollowUp.name) private followUpModel: Model<FollowUpDocument>,
    @InjectModel(SaleInvoice.name) private saleInvoiceModel: Model<SaleInvoiceDocument>,
    @InjectModel(Check.name) private checkModel: Model<CheckDocument>,
  ) {}

  list(includeDone = false) {
    const q: Record<string, unknown> = {};
    if (!includeDone) q.done = { $ne: true };
    return this.reminderModel
      .find(q)
      .populate('customer', 'name phone')
      .sort({ remindAt: 1 })
      .limit(200)
      .exec();
  }

  async create(body: {
    title: string;
    body?: string;
    remindAt: string;
    customerId?: string;
    customerName?: string;
    customerPhone?: string;
    kind?: string;
  }) {
    if (!body.title?.trim()) throw new BadRequestException('عنوان الزامی است');
    if (!body.remindAt) throw new BadRequestException('تاریخ یادآوری الزامی است');
    return this.reminderModel.create({
      title: body.title.trim(),
      body: body.body || '',
      remindAt: new Date(body.remindAt),
      customer: body.customerId ? new Types.ObjectId(body.customerId) : undefined,
      customerName: body.customerName,
      customerPhone: body.customerPhone,
      kind: body.kind || 'general',
      done: false,
    });
  }

  async update(
    id: string,
    body: Partial<{
      title: string;
      body: string;
      remindAt: string;
      done: boolean;
      kind: string;
    }>,
  ) {
    const update: Record<string, unknown> = {};
    if (body.title !== undefined) update.title = body.title;
    if (body.body !== undefined) update.body = body.body;
    if (body.remindAt !== undefined) update.remindAt = new Date(body.remindAt);
    if (body.kind !== undefined) update.kind = body.kind;
    if (body.done !== undefined) {
      update.done = body.done;
      update.doneAt = body.done ? new Date() : null;
    }
    const doc = await this.reminderModel
      .findByIdAndUpdate(id, update, { new: true })
      .populate('customer', 'name phone')
      .exec();
    if (!doc) throw new NotFoundException('یادآور یافت نشد');
    return doc;
  }

  async remove(id: string) {
    const doc = await this.reminderModel.findByIdAndDelete(id).exec();
    if (!doc) throw new NotFoundException('یادآور یافت نشد');
    return { success: true };
  }

  /**
   * همه یادآورها نسبت به تاریخ: نوت‌ها، نسیه، چک، پیگیری تماس با تاریخ
   */
  async dashboard(daysAhead = 14) {
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const endAhead = new Date(startOfDay);
    endAhead.setDate(endAhead.getDate() + daysAhead);
    endAhead.setHours(23, 59, 59, 999);

    const [notes, creditOpen, checks, scheduledFollowUps] = await Promise.all([
        this.reminderModel
          .find({
            done: { $ne: true },
            remindAt: { $lte: endAhead },
          })
          .populate('customer', 'name phone')
          .sort({ remindAt: 1 })
          .limit(50)
          .lean()
          .exec(),
        this.saleInvoiceModel
          .find({
            paymentStatus: {
              $in: [InvoicePaymentStatus.UNPAID, InvoicePaymentStatus.PARTIAL],
            },
            paymentDueDate: { $exists: true, $ne: null },
          })
          .populate('customer', 'name phone')
          .sort({ paymentDueDate: 1 })
          .limit(80)
          .lean()
          .exec(),
        this.checkModel
          .find({
            status: CheckStatus.PENDING,
            dueDate: { $lte: endAhead },
          })
          .sort({ dueDate: 1 })
          .limit(30)
          .lean()
          .exec(),
        this.followUpModel
          .find({
            done: { $ne: true },
            remindAt: { $exists: true, $ne: null, $lte: endAhead },
          })
          .populate('customer', 'name phone')
          .sort({ remindAt: 1 })
          .limit(30)
          .lean()
          .exec(),
      ]);

    const items: Array<{
      id: string;
      source: string;
      title: string;
      body: string;
      remindAt: Date | string;
      overdue: boolean;
      href: string;
      phone?: string;
      canMarkPaid?: boolean;
    }> = [];

    for (const n of notes) {
      const at = new Date(n.remindAt);
      items.push({
        id: String(n._id),
        source: 'note',
        title: n.title,
        body: n.body || '',
        remindAt: n.remindAt,
        overdue: at < startOfDay,
        href: '/admin/reminders',
        phone: (n as any).customer?.phone || n.customerPhone,
      });
    }

    for (const inv of creditOpen) {
      const cust = inv.customer as unknown as { name?: string; phone?: string } | null;
      const due = inv.paymentDueDate ? new Date(inv.paymentDueDate) : null;
      if (!due) continue;
      // فقط اگر سررسید رسیده/گذشته یا تا daysAhead آینده نزدیک شده
      if (due > endAhead) continue;
      const creditAmt =
        (inv.payments as { creditAmount?: number } | undefined)?.creditAmount || inv.totalAmount;
      items.push({
        id: String(inv._id),
        source: 'credit',
        title: `نسیه · ${inv.invoiceNumber}`,
        body: `${cust?.name || 'مشتری'} · ${creditAmt} ت`,
        remindAt: due,
        overdue: due < startOfDay,
        href: '/admin/sales-invoices',
        phone: cust?.phone,
        canMarkPaid: true,
      });
    }

    for (const ch of checks) {
      const at = new Date(ch.dueDate);
      items.push({
        id: String(ch._id),
        source: 'check',
        title: `چک ${ch.checkNumber}`,
        body: `${ch.customerName || ''} · ${ch.amount} ت`,
        remindAt: ch.dueDate,
        overdue: at < startOfDay,
        href: '/admin/checks',
        phone: ch.customerPhone,
      });
    }

    for (const fu of scheduledFollowUps) {
      const cust = fu.customer as unknown as {
        _id?: string;
        name?: string;
        phone?: string;
      } | null;
      items.push({
        id: String(fu._id),
        source: 'followup',
        title: `تماس با ${cust?.name || 'مشتری'}`,
        body: fu.notes || 'یادآور تماس فروش',
        remindAt: fu.remindAt as Date,
        overdue: new Date(fu.remindAt as Date) < startOfDay,
        href: '/admin/follow-ups',
        phone: cust?.phone,
      });
    }

    items.sort(
      (a, b) => new Date(a.remindAt).getTime() - new Date(b.remindAt).getTime(),
    );

    const overdueCount = items.filter((i) => i.overdue).length;
    const todayCount = items.filter((i) => {
      const d = new Date(i.remindAt);
      return (
        !i.overdue &&
        d >= startOfDay &&
        d < new Date(startOfDay.getTime() + 86400000)
      );
    }).length;

    return {
      daysAhead,
      overdueCount,
      todayCount,
      total: items.length,
      items,
    };
  }
}
