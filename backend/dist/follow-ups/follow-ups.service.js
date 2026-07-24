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
exports.FollowUpsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const follow_up_schema_1 = require("./follow-up.schema");
const customer_schema_1 = require("../customers/customer.schema");
const sale_invoice_schema_1 = require("../invoices/sale/sale-invoice.schema");
let FollowUpsService = class FollowUpsService {
    followUpModel;
    customerModel;
    saleInvoiceModel;
    constructor(followUpModel, customerModel, saleInvoiceModel) {
        this.followUpModel = followUpModel;
        this.customerModel = customerModel;
        this.saleInvoiceModel = saleInvoiceModel;
    }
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
        const lastMap = new Map();
        for (const row of lastSales) {
            if (row._id)
                lastMap.set(String(row._id), row);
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
        const due = [];
        for (const c of customers) {
            const id = String(c._id);
            const sale = lastMap.get(id);
            const lastSaleDate = sale?.lastSaleDate ? new Date(sale.lastSaleDate) : null;
            const daysSince = lastSaleDate
                ? Math.floor((Date.now() - lastSaleDate.getTime()) / 86400000)
                : null;
            const isDue = !lastSaleDate || lastSaleDate < cutoff;
            if (!isDue)
                continue;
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
                        remindAt: fu.remindAt,
                        marketer: fu.marketer,
                    }
                    : null,
            });
        }
        due.sort((a, b) => Number(b.daysSince) - Number(a.daysSince));
        return { days, cutoff, items: due };
    }
    async upsert(customerId, body) {
        if (!mongoose_2.Types.ObjectId.isValid(customerId)) {
            return null;
        }
        const update = {};
        if (body.notes !== undefined)
            update.notes = body.notes;
        if (body.marketer)
            update.marketer = new mongoose_2.Types.ObjectId(body.marketer);
        if (body.remindAt !== undefined) {
            update.remindAt = body.remindAt ? new Date(body.remindAt) : null;
        }
        if (body.done !== undefined) {
            update.done = body.done;
            update.doneAt = body.done ? new Date() : null;
            if (body.done)
                update.lastContactAt = new Date();
        }
        return this.followUpModel
            .findOneAndUpdate({ customer: new mongoose_2.Types.ObjectId(customerId) }, { $set: update, $setOnInsert: { customer: new mongoose_2.Types.ObjectId(customerId) } }, { new: true, upsert: true })
            .populate('marketer', 'name phone')
            .exec();
    }
};
exports.FollowUpsService = FollowUpsService;
exports.FollowUpsService = FollowUpsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(follow_up_schema_1.FollowUp.name)),
    __param(1, (0, mongoose_1.InjectModel)(customer_schema_1.Customer.name)),
    __param(2, (0, mongoose_1.InjectModel)(sale_invoice_schema_1.SaleInvoice.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], FollowUpsService);
//# sourceMappingURL=follow-ups.service.js.map