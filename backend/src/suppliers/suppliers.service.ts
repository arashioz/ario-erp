import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Supplier, SupplierDocument } from './supplier.schema';
import { PurchaseInvoice, PurchaseInvoiceDocument } from '../invoices/purchase/purchase-invoice.schema';
import { AccPayment, AccPaymentDocument } from '../accounting/schemas/payment.schema';

@Injectable()
export class SuppliersService {
  constructor(
    @InjectModel(Supplier.name) private supplierModel: Model<SupplierDocument>,
    @InjectModel(PurchaseInvoice.name) private purchaseModel: Model<PurchaseInvoiceDocument>,
    @InjectModel(AccPayment.name) private paymentModel: Model<AccPaymentDocument>,
  ) {}

  async create(body: { name: string; phone?: string; contactPerson?: string; notes?: string; openingBalance?: number }) {
    const name = String(body.name || '').trim();
    if (!name) throw new BadRequestException('نام تأمین‌کننده الزامی است');
    const exists = await this.supplierModel.findOne({ name }).exec();
    if (exists) throw new BadRequestException('این تأمین‌کننده از قبل ثبت شده');
    return this.supplierModel.create({
      name,
      phone: body.phone?.trim() || undefined,
      contactPerson: body.contactPerson?.trim() || undefined,
      notes: body.notes?.trim() || undefined,
      openingBalance: Math.max(0, Number(body.openingBalance) || 0),
      isActive: true,
    });
  }

  findAll(search?: string) {
    const q: Record<string, unknown> = { isActive: true };
    if (search?.trim()) {
      q.name = { $regex: search.trim(), $options: 'i' };
    }
    return this.supplierModel.find(q).sort({ name: 1 }).exec();
  }

  async findOne(id: string) {
    if (!Types.ObjectId.isValid(id)) throw new NotFoundException('تأمین‌کننده یافت نشد');
    const doc = await this.supplierModel.findById(id).exec();
    if (!doc) throw new NotFoundException('تأمین‌کننده یافت نشد');
    return doc;
  }

  async update(id: string, body: Partial<Supplier>) {
    const doc = await this.supplierModel.findByIdAndUpdate(id, body, { new: true }).exec();
    if (!doc) throw new NotFoundException('تأمین‌کننده یافت نشد');
    return doc;
  }

  async remove(id: string) {
    const doc = await this.supplierModel.findByIdAndUpdate(id, { isActive: false }, { new: true }).exec();
    if (!doc) throw new NotFoundException('تأمین‌کننده یافت نشد');
    return doc;
  }

  /** مانده بدهی = مانده اول دوره + خریدها − پرداخت‌ها */
  async getBalance(supplierId: string) {
    const supplier = await this.findOne(supplierId);
    const oid = new Types.ObjectId(supplierId);

    const [purchases, payments] = await Promise.all([
      this.purchaseModel.aggregate([
        { $match: { supplierId: oid } },
        { $group: { _id: null, total: { $sum: '$totalAmount' }, count: { $sum: 1 } } },
      ]),
      this.paymentModel.aggregate([
        { $match: { supplier: oid, kind: 'payment', docStatus: 'posted' } },
        { $group: { _id: null, total: { $sum: '$amount' }, count: { $sum: 1 } } },
      ]),
    ]);

    const purchaseTotal = purchases[0]?.total || 0;
    const paidTotal = payments[0]?.total || 0;
    const opening = supplier.openingBalance || 0;
    const debt = Math.max(0, opening + purchaseTotal - paidTotal);

    return {
      supplierId,
      openingBalance: opening,
      purchaseTotal,
      purchaseCount: purchases[0]?.count || 0,
      paidTotal,
      paymentCount: payments[0]?.count || 0,
      currentDebt: debt,
    };
  }

  async listWithBalances() {
    const suppliers = await this.supplierModel.find({ isActive: true }).sort({ name: 1 }).lean().exec();
    const rows = await Promise.all(
      suppliers.map(async (s) => {
        const bal = await this.getBalance(String(s._id));
        return { ...s, ...bal };
      }),
    );
    return rows.sort((a, b) => b.currentDebt - a.currentDebt);
  }

  async financial(supplierId: string) {
    const supplier = await this.findOne(supplierId);
    const oid = new Types.ObjectId(supplierId);
    const balance = await this.getBalance(supplierId);

    const [invoices, payments] = await Promise.all([
      this.purchaseModel.find({ supplierId: oid }).sort({ date: -1 }).limit(50).lean().exec(),
      this.paymentModel.find({ supplier: oid, kind: 'payment' }).sort({ date: -1 }).limit(50).lean().exec(),
    ]);

    return { supplier, balance, purchaseHistory: invoices, paymentHistory: payments };
  }

  async findByName(name: string) {
    const n = String(name || '').trim();
    if (!n) return null;
    return this.supplierModel.findOne({ name: n, isActive: true }).exec();
  }
}
