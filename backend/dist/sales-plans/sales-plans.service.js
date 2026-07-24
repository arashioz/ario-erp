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
exports.SalesPlansService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const sales_plan_schema_1 = require("./sales-plan.schema");
const sale_invoice_schema_1 = require("../invoices/sale/sale-invoice.schema");
const product_schema_1 = require("../products/product.schema");
const customer_schema_1 = require("../customers/customer.schema");
let SalesPlansService = class SalesPlansService {
    salesPlanModel;
    saleInvoiceModel;
    productModel;
    customerModel;
    constructor(salesPlanModel, saleInvoiceModel, productModel, customerModel) {
        this.salesPlanModel = salesPlanModel;
        this.saleInvoiceModel = saleInvoiceModel;
        this.productModel = productModel;
        this.customerModel = customerModel;
    }
    validateDto(dto) {
        const model = dto.pricingModel;
        if (model === 'package') {
            if (!dto.packageRules?.length) {
                throw new common_1.BadRequestException('برای مدل پکیج حداقل یک قانون پکیج لازم است');
            }
            for (const rule of dto.packageRules) {
                if (!rule.items?.length) {
                    throw new common_1.BadRequestException(`پکیج «${rule.name}» باید حداقل یک محصول داشته باشد`);
                }
                if (rule.discountPercent == null && rule.fixedPackagePrice == null) {
                    throw new common_1.BadRequestException(`پکیج «${rule.name}» باید تخفیف درصدی یا قیمت ثابت داشته باشد`);
                }
            }
        }
        if (model === 'fixed') {
            if (!dto.fixedPrices?.length) {
                throw new common_1.BadRequestException('برای مدل قیمت ثابت حداقل یک محصول لازم است');
            }
        }
    }
    async create(dto) {
        this.validateDto(dto);
        const plan = new this.salesPlanModel({
            ...dto,
            discountPercent: dto.discountPercent ?? 0,
            fixedPrices: dto.fixedPrices || [],
            packageRules: dto.packageRules || [],
            customerType: dto.customerType || 'both',
            isActive: dto.isActive ?? true,
        });
        return plan.save();
    }
    async findAll(activeOnly) {
        const query = {};
        if (activeOnly)
            query.isActive = true;
        return this.salesPlanModel
            .find(query)
            .populate('fixedPrices.product', 'name unit')
            .populate('packageRules.items.product', 'name unit')
            .sort({ createdAt: -1 })
            .exec();
    }
    async findOne(id) {
        const plan = await this.salesPlanModel
            .findById(id)
            .populate('fixedPrices.product', 'name unit purchasePrice')
            .populate('packageRules.items.product', 'name unit purchasePrice')
            .exec();
        if (!plan)
            throw new common_1.NotFoundException('پلن فروش یافت نشد');
        return plan;
    }
    async update(id, dto) {
        if (dto.pricingModel || dto.packageRules || dto.fixedPrices) {
            const existing = await this.findOne(id);
            this.validateDto({
                pricingModel: dto.pricingModel || existing.pricingModel,
                packageRules: dto.packageRules ?? existing.packageRules,
                fixedPrices: dto.fixedPrices ?? existing.fixedPrices,
            });
        }
        const plan = await this.salesPlanModel
            .findByIdAndUpdate(id, dto, { new: true })
            .populate('fixedPrices.product', 'name unit')
            .populate('packageRules.items.product', 'name unit')
            .exec();
        if (!plan)
            throw new common_1.NotFoundException('پلن فروش یافت نشد');
        return plan;
    }
    async remove(id) {
        const plan = await this.salesPlanModel.findByIdAndDelete(id).exec();
        if (!plan)
            throw new common_1.NotFoundException('پلن فروش یافت نشد');
        await this.customerModel.updateMany({ salesPlan: id }, { $unset: { salesPlan: 1 } }).exec();
        return { deleted: true };
    }
    async suggestPlans(customerId) {
        const match = {};
        if (customerId && mongoose_2.Types.ObjectId.isValid(customerId)) {
            match.customer = new mongoose_2.Types.ObjectId(customerId);
        }
        const topProducts = await this.saleInvoiceModel.aggregate([
            ...(Object.keys(match).length ? [{ $match: match }] : []),
            { $unwind: '$items' },
            {
                $group: {
                    _id: '$items.product',
                    productName: { $first: '$items.productName' },
                    totalQuantity: { $sum: '$items.quantity' },
                    totalAmount: { $sum: '$items.totalPrice' },
                    orderCount: { $sum: 1 },
                    avgQuantity: { $avg: '$items.quantity' },
                },
            },
            { $sort: { totalQuantity: -1 } },
            { $limit: 12 },
        ]);
        const coPurchase = await this.saleInvoiceModel.aggregate([
            ...(Object.keys(match).length ? [{ $match: match }] : []),
            { $match: { $expr: { $gte: [{ $size: '$items' }, 2] } } },
            { $unwind: '$items' },
            {
                $group: {
                    _id: '$_id',
                    products: {
                        $push: {
                            id: '$items.product',
                            name: '$items.productName',
                            qty: '$items.quantity',
                        },
                    },
                },
            },
            { $limit: 200 },
        ]);
        const pairMap = new Map();
        for (const inv of coPurchase) {
            const products = (inv.products || []).filter((p) => p?.id);
            for (let i = 0; i < products.length; i++) {
                for (let j = i + 1; j < products.length; j++) {
                    const a = products[i];
                    const b = products[j];
                    const aId = String(a.id);
                    const bId = String(b.id);
                    if (aId === bId)
                        continue;
                    const [left, right] = aId < bId ? [a, b] : [b, a];
                    const key = `${String(left.id)}::${String(right.id)}`;
                    const existing = pairMap.get(key);
                    if (existing) {
                        existing.count += 1;
                        existing.sumA += left.qty || 0;
                        existing.sumB += right.qty || 0;
                        existing.avgAQty = existing.sumA / existing.count;
                        existing.avgBQty = existing.sumB / existing.count;
                    }
                    else {
                        pairMap.set(key, {
                            a: String(left.id),
                            b: String(right.id),
                            aName: left.name,
                            bName: right.name,
                            count: 1,
                            sumA: left.qty || 0,
                            sumB: right.qty || 0,
                            avgAQty: left.qty || 0,
                            avgBQty: right.qty || 0,
                        });
                    }
                }
            }
        }
        const topPairs = Array.from(pairMap.values())
            .sort((x, y) => y.count - x.count)
            .slice(0, 5);
        const products = await this.productModel
            .find({ isActive: true })
            .select('name purchasePrice wholesalePercentage retailPercentage wholesalePrice retailPrice unit')
            .limit(20)
            .exec();
        const suggestions = [];
        if (products.length) {
            const avgW = products.reduce((s, p) => s + (p.wholesalePercentage || 15), 0) / products.length;
            const avgR = products.reduce((s, p) => s + (p.retailPercentage || 25), 0) / products.length;
            suggestions.push({
                name: 'پلن درصدی پیشنهادی',
                description: 'بر اساس میانگین حاشیه سود محصولات فعال',
                pricingModel: sales_plan_schema_1.PricingModel.PERCENTAGE,
                wholesalePercentage: Math.round(avgW),
                retailPercentage: Math.round(avgR),
                discountPercent: customerId ? 3 : 5,
                customerType: 'both',
                suggestionReason: `میانگین ٪ عمده ${Math.round(avgW)} و ٪ خرد ${Math.round(avgR)} از کاتالوگ`,
                isSuggested: true,
            });
        }
        if (topPairs.length > 0) {
            const pair = topPairs[0];
            const qtyA = Math.max(5, Math.round(pair.avgAQty / 5) * 5) || 10;
            const qtyB = Math.max(5, Math.round(pair.avgBQty / 5) * 5) || 10;
            suggestions.push({
                name: `پکیج ${pair.aName} + ${pair.bName}`,
                description: `خرید ترکیبی پرتکرار — ${pair.count} فاکتور مشترک`,
                pricingModel: sales_plan_schema_1.PricingModel.PACKAGE,
                packageRules: [
                    {
                        name: `${qtyA} ${pair.aName} + ${qtyB} ${pair.bName}`,
                        items: [
                            { product: pair.a, minQuantity: qtyA },
                            { product: pair.b, minQuantity: qtyB },
                        ],
                        discountPercent: 8,
                    },
                ],
                customerType: 'wholesale',
                suggestionReason: `این دو محصول ${pair.count} بار با هم خریداری شده‌اند`,
                isSuggested: true,
            });
        }
        else if (topProducts.length >= 2) {
            const a = topProducts[0];
            const b = topProducts[1];
            const qtyA = Math.max(10, Math.round((a.avgQuantity || 10) / 5) * 5);
            const qtyB = Math.max(5, Math.round((b.avgQuantity || 5) / 5) * 5);
            suggestions.push({
                name: `پکیج ${a.productName} + ${b.productName}`,
                description: 'پکیج از دو محصول پرفروش',
                pricingModel: sales_plan_schema_1.PricingModel.PACKAGE,
                packageRules: [
                    {
                        name: `${qtyA} ${a.productName} + ${qtyB} ${b.productName}`,
                        items: [
                            { product: String(a._id), minQuantity: qtyA },
                            { product: String(b._id), minQuantity: qtyB },
                        ],
                        discountPercent: 10,
                    },
                ],
                customerType: 'wholesale',
                suggestionReason: 'بر اساس محصولات پرفروش — نمونه: ۲۰ نایلون + ۱۰ کارتن',
                isSuggested: true,
            });
        }
        if (topProducts.length > 0) {
            const topIds = topProducts.slice(0, 5).map((t) => t._id).filter(Boolean);
            const topDocs = await this.productModel
                .find({ _id: { $in: topIds } })
                .select('name wholesalePrice retailPrice purchasePrice wholesalePercentage retailPercentage')
                .exec();
            if (topDocs.length) {
                suggestions.push({
                    name: 'پلن قیمت ثابت پرفروش‌ها',
                    description: 'قیمت ثابت با ۵٪ تخفیف نسبت به قیمت فعلی عمده',
                    pricingModel: sales_plan_schema_1.PricingModel.FIXED,
                    fixedPrices: topDocs.map((p) => {
                        const baseW = p.wholesalePrice ||
                            Math.round(p.purchasePrice * (1 + (p.wholesalePercentage || 0) / 100));
                        const baseR = p.retailPrice ||
                            Math.round(p.purchasePrice * (1 + (p.retailPercentage || 0) / 100));
                        return {
                            product: String(p._id),
                            wholesalePrice: Math.round(baseW * 0.95),
                            retailPrice: Math.round(baseR * 0.97),
                        };
                    }),
                    customerType: 'both',
                    suggestionReason: 'قیمت‌گذاری ثابت روی محصولات پرفروش با حاشیه رقابتی',
                    isSuggested: true,
                });
            }
        }
        return {
            basedOn: customerId ? 'customer' : 'all',
            customerId: customerId || null,
            topProducts,
            coPurchase: topPairs,
            suggestions,
        };
    }
    async acceptSuggestion(dto) {
        return this.create({ ...dto, isSuggested: true });
    }
};
exports.SalesPlansService = SalesPlansService;
exports.SalesPlansService = SalesPlansService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(sales_plan_schema_1.SalesPlan.name)),
    __param(1, (0, mongoose_1.InjectModel)(sale_invoice_schema_1.SaleInvoice.name)),
    __param(2, (0, mongoose_1.InjectModel)(product_schema_1.Product.name)),
    __param(3, (0, mongoose_1.InjectModel)(customer_schema_1.Customer.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], SalesPlansService);
//# sourceMappingURL=sales-plans.service.js.map