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
exports.CustomerGradingService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const customer_schema_1 = require("./customer.schema");
const sale_invoice_schema_1 = require("../invoices/sale/sale-invoice.schema");
const app_settings_service_1 = require("../app-settings/app-settings.service");
let CustomerGradingService = class CustomerGradingService {
    customerModel;
    saleInvoiceModel;
    appSettingsService;
    constructor(customerModel, saleInvoiceModel, appSettingsService) {
        this.customerModel = customerModel;
        this.saleInvoiceModel = saleInvoiceModel;
        this.appSettingsService = appSettingsService;
    }
    computeGrade(invoiceCount, totalAmount, paidCount, rules) {
        if (invoiceCount >= rules.goldenMinInvoiceCount &&
            totalAmount >= rules.goldenMinTotalAmount &&
            paidCount >= rules.goldenMinPaidInvoices) {
            return customer_schema_1.CustomerGrade.GOLDEN;
        }
        if (invoiceCount >= Math.max(2, Math.floor(rules.goldenMinInvoiceCount / 2)) || totalAmount >= rules.goldenMinTotalAmount / 2) {
            return customer_schema_1.CustomerGrade.SILVER;
        }
        return customer_schema_1.CustomerGrade.REGULAR;
    }
    async recalculateCustomer(customerId) {
        const customer = await this.customerModel.findById(customerId).exec();
        if (!customer)
            return null;
        const cid = new mongoose_2.Types.ObjectId(customerId);
        const [stats] = await this.saleInvoiceModel.aggregate([
            { $match: { customer: cid } },
            {
                $group: {
                    _id: null,
                    count: { $sum: 1 },
                    total: { $sum: '$totalAmount' },
                    paid: {
                        $sum: {
                            $cond: [{ $eq: ['$paymentStatus', sale_invoice_schema_1.InvoicePaymentStatus.PAID] }, 1, 0],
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
        if (customer.gradeMode === customer_schema_1.CustomerGradeMode.AUTO) {
            const rules = await this.appSettingsService.getGradingRules();
            if (rules.autoGradeEnabled) {
                customer.grade = this.computeGrade(invoiceCount, totalAmount, paidCount, rules);
                customer.gradeUpdatedAt = new Date();
            }
        }
        return customer.save();
    }
    async recalculateAll() {
        const customers = await this.customerModel.find({ gradeMode: customer_schema_1.CustomerGradeMode.AUTO }).exec();
        let updated = 0;
        for (const c of customers) {
            await this.recalculateCustomer(String(c._id));
            updated++;
        }
        return { updated };
    }
};
exports.CustomerGradingService = CustomerGradingService;
exports.CustomerGradingService = CustomerGradingService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(customer_schema_1.Customer.name)),
    __param(1, (0, mongoose_1.InjectModel)(sale_invoice_schema_1.SaleInvoice.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        app_settings_service_1.AppSettingsService])
], CustomerGradingService);
//# sourceMappingURL=customer-grading.service.js.map