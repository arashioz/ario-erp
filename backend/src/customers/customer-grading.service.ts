import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Customer, CustomerDocument, CustomerGrade, CustomerGradeMode } from './customer.schema';
import { SaleInvoice, SaleInvoiceDocument, InvoicePaymentStatus } from '../invoices/sale/sale-invoice.schema';
import { AppSettingsService } from '../app-settings/app-settings.service';

@Injectable()
export class CustomerGradingService {
  constructor(
    @InjectModel(Customer.name) private customerModel: Model<CustomerDocument>,
    @InjectModel(SaleInvoice.name) private saleInvoiceModel: Model<SaleInvoiceDocument>,
    private appSettingsService: AppSettingsService,
  ) {}

  private computeGrade(
    invoiceCount: number,
    totalAmount: number,
    paidCount: number,
    rules: {
      goldenMinInvoiceCount: number;
      goldenMinTotalAmount: number;
      goldenMinPaidInvoices: number;
    },
  ): CustomerGrade {
    if (
      invoiceCount >= rules.goldenMinInvoiceCount &&
      totalAmount >= rules.goldenMinTotalAmount &&
      paidCount >= rules.goldenMinPaidInvoices
    ) {
      return CustomerGrade.GOLDEN;
    }
    if (invoiceCount >= Math.max(2, Math.floor(rules.goldenMinInvoiceCount / 2)) || totalAmount >= rules.goldenMinTotalAmount / 2) {
      return CustomerGrade.SILVER;
    }
    return CustomerGrade.REGULAR;
  }

  async recalculateCustomer(customerId: string) {
    const customer = await this.customerModel.findById(customerId).exec();
    if (!customer) return null;

    const cid = new Types.ObjectId(customerId);
    const [stats] = await this.saleInvoiceModel.aggregate([
      { $match: { customer: cid } },
      {
        $group: {
          _id: null,
          count: { $sum: 1 },
          total: { $sum: '$totalAmount' },
          paid: {
            $sum: {
              $cond: [{ $eq: ['$paymentStatus', InvoicePaymentStatus.PAID] }, 1, 0],
            },
          },
        },
      },
    ]);

    const invoiceCount = stats?.count || 0;
    const totalAmount = stats?.total || 0;
    const paidCount = stats?.paid || 0;

    customer.totalInvoiceCount = invoiceCount;
    customer.totalPurchaseAmount = totalAmount;
    customer.paidInvoiceCount = paidCount;

    if (customer.gradeMode === CustomerGradeMode.AUTO) {
      const rules = await this.appSettingsService.getGradingRules();
      if (rules.autoGradeEnabled) {
        customer.grade = this.computeGrade(invoiceCount, totalAmount, paidCount, rules);
        customer.gradeUpdatedAt = new Date();
      }
    }

    return customer.save();
  }

  async recalculateAll() {
    const customers = await this.customerModel.find({ gradeMode: CustomerGradeMode.AUTO }).exec();
    let updated = 0;
    for (const c of customers) {
      await this.recalculateCustomer(String(c._id));
      updated++;
    }
    return { updated };
  }
}
