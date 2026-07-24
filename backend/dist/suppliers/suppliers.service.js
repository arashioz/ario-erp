"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SuppliersService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const supplier_schema_1 = require("./supplier.schema");
const purchase_invoice_schema_1 = require("../invoices/purchase/purchase-invoice.schema");
const payment_schema_1 = require("../accounting/schemas/payment.schema");
let SuppliersService = class SuppliersService {
    supplierModel;
    purchaseModel;
    paymentModel;
    constructor(supplierModel, purchaseModel, paymentModel) {
        this.supplierModel = supplierModel;
        this.purchaseModel = purchaseModel;
        this.paymentModel = paymentModel;
    }
    async create(body) {
        const name = String(body.name || '').trim();
        if (!name)
            throw new common_1.BadRequestException('نام تأمین‌کننده الزامی است');
        const exists = await this.supplierModel.findOne({ name }).exec();
        if (exists)
            throw new common_1.BadRequestException('این تأمین‌کننده از قبل ثبت شده');
        return this.supplierModel.create({
            name,
            phone: body.phone?.trim() || undefined,
            contactPerson: body.contactPerson?.trim() || undefined,
            notes: body.notes?.trim() || undefined,
            openingBalance: Math.max(0, Number(body.openingBalance) || 0),
            isActive: true,
        });
    }
    findAll(search) {
        const q = { isActive: true };
        if (search?.trim()) {
            q.name = { $regex: search.trim(), $options: 'i' };
        }
        return this.supplierModel.find(q).sort({ name: 1 }).exec();
    }
    async findOne(id) {
        if (!mongoose_2.Types.ObjectId.isValid(id))
            throw new common_1.NotFoundException('تأمین‌کننده یافت نشد');
        const doc = await this.supplierModel.findById(id).exec();
        if (!doc)
            throw new common_1.NotFoundException('تأمین‌کننده یافت نشد');
        return doc;
    }
    async update(id, body) {
        const doc = await this.supplierModel.findByIdAndUpdate(id, body, { new: true }).exec();
        if (!doc)
            throw new common_1.NotFoundException('تأمین‌کننده یافت نشد');
        return doc;
    }
    async remove(id) {
        const doc = await this.supplierModel.findByIdAndUpdate(id, { isActive: false }, { new: true }).exec();
        if (!doc)
            throw new common_1.NotFoundException('تأمین‌کننده یافت نشد');
        return doc;
    }
    async getBalance(supplierId) {
        const supplier = await this.findOne(supplierId);
        const oid = new mongoose_2.Types.ObjectId(supplierId);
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
        const rows = await Promise.all(suppliers.map(async (s) => {
            const bal = await this.getBalance(String(s._id));
            return { ...s, ...bal };
        }));
        return rows.sort((a, b) => b.currentDebt - a.currentDebt);
    }
    async financial(supplierId) {
        const supplier = await this.findOne(supplierId);
        const oid = new mongoose_2.Types.ObjectId(supplierId);
        const balance = await this.getBalance(supplierId);
        const [invoices, payments] = await Promise.all([
            this.purchaseModel.find({ supplierId: oid }).sort({ date: -1 }).limit(50).lean().exec(),
            this.paymentModel.find({ supplier: oid, kind: 'payment' }).sort({ date: -1 }).limit(50).lean().exec(),
        ]);
        return { supplier, balance, purchaseHistory: invoices, paymentHistory: payments };
    }
    async findByName(name) {
        const n = String(name || '').trim();
        if (!n)
            return null;
        return this.supplierModel.findOne({ name: n, isActive: true }).exec();
    }
};
exports.SuppliersService = SuppliersService;
exports.SuppliersService = SuppliersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(supplier_schema_1.Supplier.name)),
    __param(1, (0, mongoose_1.InjectModel)(purchase_invoice_schema_1.PurchaseInvoice.name)),
    __param(2, (0, mongoose_1.InjectModel)(payment_schema_1.AccPayment.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], SuppliersService);
//# sourceMappingURL=suppliers.service.js.map