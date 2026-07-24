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
exports.TargetsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const target_schema_1 = require("./target.schema");
const sale_invoice_schema_1 = require("../invoices/sale/sale-invoice.schema");
let TargetsService = class TargetsService {
    targetModel;
    saleInvoiceModel;
    constructor(targetModel, saleInvoiceModel) {
        this.targetModel = targetModel;
        this.saleInvoiceModel = saleInvoiceModel;
    }
    async upsert(dto) {
        if (dto.month < 0 || dto.month > 12) {
            throw new common_1.BadRequestException('ماه نامعتبر است');
        }
        return this.targetModel
            .findOneAndUpdate({ year: dto.year, month: dto.month }, {
            year: dto.year,
            month: dto.month,
            revenueTarget: dto.revenueTarget || 0,
            salesTarget: dto.salesTarget || 0,
            notes: dto.notes,
        }, { upsert: true, new: true })
            .exec();
    }
    async findAll(year) {
        const query = {};
        if (year)
            query.year = year;
        return this.targetModel.find(query).sort({ year: -1, month: 1 }).exec();
    }
    async getProgress(year, month) {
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
        const pct = (actual, target) => target > 0 ? Math.min(100, Math.round((actual / target) * 100)) : 0;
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
    async remove(id) {
        return this.targetModel.findByIdAndDelete(id).exec();
    }
};
exports.TargetsService = TargetsService;
exports.TargetsService = TargetsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(target_schema_1.Target.name)),
    __param(1, (0, mongoose_1.InjectModel)(sale_invoice_schema_1.SaleInvoice.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], TargetsService);
//# sourceMappingURL=targets.service.js.map