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
exports.StatsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const sale_invoice_schema_1 = require("../invoices/sale/sale-invoice.schema");
const product_schema_1 = require("../products/product.schema");
const customer_schema_1 = require("../customers/customer.schema");
const marketer_schema_1 = require("../marketers/marketer.schema");
const order_schema_1 = require("../orders/order.schema");
let StatsService = class StatsService {
    saleInvoiceModel;
    productModel;
    customerModel;
    marketerModel;
    orderModel;
    constructor(saleInvoiceModel, productModel, customerModel, marketerModel, orderModel) {
        this.saleInvoiceModel = saleInvoiceModel;
        this.productModel = productModel;
        this.customerModel = customerModel;
        this.marketerModel = marketerModel;
        this.orderModel = orderModel;
    }
    async getDashboardStats() {
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const startOfYear = new Date(now.getFullYear(), 0, 1);
        const [monthlySales, dailySales, yearlySales, inventoryAgg, wholesaleSales, retailSales, monthlyProfit, marketerStats, lowStock] = await Promise.all([
            this.saleInvoiceModel.aggregate([
                { $match: { date: { $gte: startOfMonth } } },
                { $group: { _id: null, total: { $sum: '$totalAmount' }, count: { $sum: 1 } } },
            ]),
            this.saleInvoiceModel.aggregate([
                { $match: { date: { $gte: startOfDay } } },
                { $group: { _id: null, total: { $sum: '$totalAmount' }, count: { $sum: 1 } } },
            ]),
            this.saleInvoiceModel.aggregate([
                { $match: { date: { $gte: startOfYear } } },
                { $group: { _id: null, total: { $sum: '$totalAmount' }, count: { $sum: 1 } } },
            ]),
            this.productModel.aggregate([
                {
                    $group: {
                        _id: null,
                        totalValue: { $sum: { $multiply: ['$stock', '$purchasePrice'] } },
                        totalItems: { $sum: '$stock' },
                    },
                },
            ]),
            this.saleInvoiceModel.aggregate([
                { $match: { date: { $gte: startOfMonth }, saleType: sale_invoice_schema_1.SaleType.WHOLESALE } },
                { $group: { _id: null, total: { $sum: '$totalAmount' }, count: { $sum: 1 } } },
            ]),
            this.saleInvoiceModel.aggregate([
                { $match: { date: { $gte: startOfMonth }, saleType: sale_invoice_schema_1.SaleType.RETAIL } },
                { $group: { _id: null, total: { $sum: '$totalAmount' }, count: { $sum: 1 } } },
            ]),
            this.saleInvoiceModel.aggregate([
                { $match: { date: { $gte: startOfMonth } } },
                { $unwind: '$items' },
                {
                    $lookup: {
                        from: 'products',
                        localField: 'items.product',
                        foreignField: '_id',
                        as: 'product',
                    },
                },
                { $unwind: '$product' },
                {
                    $group: {
                        _id: null,
                        profit: {
                            $sum: {
                                $multiply: ['$items.quantity', { $subtract: ['$items.unitPrice', '$product.purchasePrice'] }],
                            },
                        },
                    },
                },
            ]),
            this.saleInvoiceModel.aggregate([
                { $match: { date: { $gte: startOfMonth }, marketer: { $ne: null } } },
                {
                    $group: {
                        _id: '$marketer',
                        totalSales: { $sum: '$totalAmount' },
                        invoiceCount: { $sum: 1 },
                    },
                },
                { $sort: { totalSales: -1 } },
                { $limit: 10 },
                {
                    $lookup: {
                        from: 'marketers',
                        localField: '_id',
                        foreignField: '_id',
                        as: 'marketer',
                    },
                },
                { $unwind: { path: '$marketer', preserveNullAndEmptyArrays: true } },
                {
                    $project: {
                        _id: 1,
                        totalSales: 1,
                        invoiceCount: 1,
                        name: '$marketer.name',
                        phone: '$marketer.phone',
                    },
                },
            ]),
            this.productModel.countDocuments({
                $expr: { $lte: ['$stock', '$minStock'] },
            }),
        ]);
        const marketerCount = await this.marketerModel.countDocuments({ isActive: true });
        const customerCount = await this.customerModel.countDocuments({ isActive: true });
        const twelveMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 11, 1);
        const [salesByMonth, recentInvoices, recentCustomers, topProducts, topCustomers, lowStockProducts, recentOrders, cityStats,] = await Promise.all([
            this.saleInvoiceModel.aggregate([
                { $match: { date: { $gte: twelveMonthsAgo } } },
                {
                    $group: {
                        _id: { year: { $year: '$date' }, month: { $month: '$date' } },
                        revenue: { $sum: '$totalAmount' },
                        count: { $sum: 1 },
                    },
                },
                { $sort: { '_id.year': 1, '_id.month': 1 } },
            ]),
            this.saleInvoiceModel
                .find()
                .populate('customer', 'name phone address customerType')
                .sort({ date: -1 })
                .limit(8)
                .select('invoiceNumber date totalAmount saleType paymentStatus customer')
                .lean()
                .exec(),
            this.customerModel.find().sort({ createdAt: -1 }).limit(6).lean().exec(),
            this.saleInvoiceModel.aggregate([
                { $match: { date: { $gte: startOfMonth } } },
                { $unwind: '$items' },
                {
                    $group: {
                        _id: '$items.product',
                        name: { $first: '$items.productName' },
                        sold: { $sum: '$items.quantity' },
                        revenue: { $sum: '$items.totalPrice' },
                    },
                },
                { $sort: { revenue: -1 } },
                { $limit: 5 },
            ]),
            this.saleInvoiceModel.aggregate([
                { $match: { date: { $gte: startOfMonth } } },
                {
                    $group: {
                        _id: '$customer',
                        total: { $sum: '$totalAmount' },
                        orders: { $sum: 1 },
                    },
                },
                { $sort: { total: -1 } },
                { $limit: 5 },
                {
                    $lookup: {
                        from: 'customers',
                        localField: '_id',
                        foreignField: '_id',
                        as: 'customer',
                    },
                },
                { $unwind: { path: '$customer', preserveNullAndEmptyArrays: true } },
                {
                    $project: {
                        name: { $ifNull: ['$customer.name', 'نامشخص'] },
                        orders: 1,
                        total: 1,
                    },
                },
            ]),
            this.productModel
                .find({ $expr: { $lte: ['$stock', '$minStock'] } })
                .sort({ stock: 1 })
                .limit(6)
                .select('name stock minStock unit')
                .lean()
                .exec(),
            this.orderModel
                .find()
                .sort({ createdAt: -1 })
                .limit(8)
                .select('orderNumber customerName customerPhone city totalAmount status source createdAt')
                .lean()
                .exec(),
            this.saleInvoiceModel.aggregate([
                { $match: { date: { $gte: startOfMonth } } },
                {
                    $lookup: {
                        from: 'customers',
                        localField: 'customer',
                        foreignField: '_id',
                        as: 'c',
                    },
                },
                { $unwind: { path: '$c', preserveNullAndEmptyArrays: true } },
                {
                    $group: {
                        _id: { $ifNull: ['$c.address', 'نامشخص'] },
                        total: { $sum: '$totalAmount' },
                        count: { $sum: 1 },
                    },
                },
                { $sort: { total: -1 } },
                { $limit: 5 },
            ]),
        ]);
        const monthMap = new Map();
        for (const row of salesByMonth) {
            const key = `${row._id.year}-${String(row._id.month).padStart(2, '0')}`;
            monthMap.set(key, { revenue: row.revenue, count: row.count });
        }
        const monthlyTrend = [];
        for (let i = 11; i >= 0; i--) {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
            const labels = ['فرو', 'ارد', 'خرد', 'تیر', 'مرد', 'شهر', 'مهر', 'آبا', 'آذر', 'دی', 'بهم', 'اسف'];
            const hit = monthMap.get(key) || { revenue: 0, count: 0 };
            monthlyTrend.push({
                key,
                label: labels[d.getMonth()],
                revenue: hit.revenue,
                count: hit.count,
            });
        }
        const cityTotal = cityStats.reduce((s, c) => s + (c.total || 0), 0) || 1;
        const topCities = cityStats.map((c) => ({
            name: String(c._id || 'نامشخص').slice(0, 40),
            pct: Math.round(((c.total || 0) / cityTotal) * 100),
            total: c.total || 0,
            count: c.count || 0,
        }));
        const activities = [];
        for (const inv of recentInvoices.slice(0, 4)) {
            const cust = inv.customer;
            activities.push({
                text: `فاکتور ${inv.invoiceNumber} · ${cust?.name || 'مشتری'} · ${(inv.totalAmount || 0).toLocaleString('fa-IR')} ت`,
                time: inv.date ? new Date(inv.date).toLocaleString('fa-IR') : '',
                tone: 'accent',
            });
        }
        for (const p of lowStockProducts.slice(0, 2)) {
            activities.push({
                text: `موجودی کم: ${p.name} (${p.stock}/${p.minStock})`,
                time: 'الان',
                tone: 'warning',
            });
        }
        return {
            monthlySales: monthlySales[0]?.total || 0,
            monthlySalesCount: monthlySales[0]?.count || 0,
            dailySales: dailySales[0]?.total || 0,
            dailySalesCount: dailySales[0]?.count || 0,
            yearlySales: yearlySales[0]?.total || 0,
            yearlySalesCount: yearlySales[0]?.count || 0,
            inventoryValue: inventoryAgg[0]?.totalValue || 0,
            totalItems: inventoryAgg[0]?.totalItems || 0,
            wholesaleSales: wholesaleSales[0]?.total || 0,
            wholesaleSalesCount: wholesaleSales[0]?.count || 0,
            retailSales: retailSales[0]?.total || 0,
            retailSalesCount: retailSales[0]?.count || 0,
            monthlyProfit: monthlyProfit[0]?.profit || 0,
            lowStockCount: lowStock,
            marketerCount,
            customerCount,
            topMarketers: marketerStats,
            monthlyTrend,
            recentInvoices,
            recentCustomers,
            recentOrders,
            topProducts,
            topCustomers,
            lowStockProducts,
            topCities,
            activities,
        };
    }
    async getCustomerInvoices(customerPhone) {
        const phone = String(customerPhone || '').trim();
        const customer = await this.customerModel.findOne({ phone }).exec();
        const invoices = await this.saleInvoiceModel
            .find({})
            .populate({
            path: 'customer',
            match: { phone },
        })
            .populate('marketer', 'name phone')
            .sort({ date: -1 })
            .exec();
        const filtered = invoices.filter((inv) => inv.customer !== null);
        const orders = await this.orderModel
            .find({ customerPhone: phone })
            .sort({ createdAt: -1 })
            .limit(50)
            .exec();
        const lastPrices = {};
        for (const inv of filtered) {
            for (const item of inv.items || []) {
                const pid = String(item.product);
                if (!lastPrices[pid]) {
                    lastPrices[pid] = {
                        productId: pid,
                        productName: item.productName,
                        unitPrice: item.unitPrice,
                        date: inv.date,
                        invoiceNumber: inv.invoiceNumber,
                    };
                }
            }
        }
        const totalProfit = filtered.reduce((s, inv) => s + (inv.profit || 0), 0);
        return {
            customer: customer
                ? {
                    _id: customer._id,
                    name: customer.name,
                    phone: customer.phone,
                    address: customer.address,
                    customerType: customer.customerType,
                    discountPercent: customer.discountPercent,
                }
                : filtered[0]?.customer || null,
            invoices: filtered,
            orders,
            lastPrices: Object.values(lastPrices),
            summary: {
                invoiceCount: filtered.length,
                totalAmount: filtered.reduce((s, inv) => s + (inv.totalAmount || 0), 0),
                totalProfit,
                avgProfitPercent: filtered.length > 0
                    ? Math.round((filtered.reduce((s, inv) => s + (inv.profitPercent || 0), 0) / filtered.length) * 10) / 10
                    : 0,
            },
        };
    }
    async getCustomerAnalytics(customerId) {
        if (!mongoose_2.Types.ObjectId.isValid(customerId)) {
            throw new common_1.NotFoundException('مشتری یافت نشد');
        }
        const customer = await this.customerModel.findById(customerId).exec();
        if (!customer)
            throw new common_1.NotFoundException('مشتری یافت نشد');
        const objectId = new mongoose_2.Types.ObjectId(customerId);
        const invoices = await this.saleInvoiceModel
            .find({ customer: objectId })
            .populate('marketer', 'name phone')
            .sort({ date: -1 })
            .exec();
        const summary = await this.saleInvoiceModel.aggregate([
            { $match: { customer: objectId } },
            {
                $group: {
                    _id: null,
                    totalSales: { $sum: '$totalAmount' },
                    totalQuantity: { $sum: '$totalQuantity' },
                    invoiceCount: { $sum: 1 },
                    wholesaleSales: {
                        $sum: { $cond: [{ $eq: ['$saleType', sale_invoice_schema_1.SaleType.WHOLESALE] }, '$totalAmount', 0] },
                    },
                    retailSales: {
                        $sum: { $cond: [{ $eq: ['$saleType', sale_invoice_schema_1.SaleType.RETAIL] }, '$totalAmount', 0] },
                    },
                },
            },
        ]);
        const topProducts = await this.saleInvoiceModel.aggregate([
            { $match: { customer: objectId } },
            { $unwind: '$items' },
            {
                $group: {
                    _id: '$items.product',
                    productName: { $first: '$items.productName' },
                    totalQuantity: { $sum: '$items.quantity' },
                    totalAmount: { $sum: '$items.totalPrice' },
                    orderCount: { $sum: 1 },
                },
            },
            { $sort: { totalQuantity: -1 } },
            { $limit: 10 },
        ]);
        const monthlyTrend = await this.saleInvoiceModel.aggregate([
            { $match: { customer: objectId } },
            {
                $group: {
                    _id: {
                        year: { $year: '$date' },
                        month: { $month: '$date' },
                    },
                    total: { $sum: '$totalAmount' },
                    count: { $sum: 1 },
                },
            },
            { $sort: { '_id.year': -1, '_id.month': -1 } },
            { $limit: 12 },
        ]);
        return {
            customer,
            invoices,
            summary: {
                totalSales: summary[0]?.totalSales || 0,
                totalQuantity: summary[0]?.totalQuantity || 0,
                invoiceCount: summary[0]?.invoiceCount || 0,
                wholesaleSales: summary[0]?.wholesaleSales || 0,
                retailSales: summary[0]?.retailSales || 0,
                avgOrderValue: summary[0]?.invoiceCount > 0
                    ? Math.round(summary[0].totalSales / summary[0].invoiceCount)
                    : 0,
                lastOrderDate: invoices[0]?.date || null,
            },
            topProducts,
            monthlyTrend,
        };
    }
    async getMarketerStats(marketerId) {
        const match = { marketer: { $ne: null } };
        if (marketerId && mongoose_2.Types.ObjectId.isValid(marketerId)) {
            match.marketer = new mongoose_2.Types.ObjectId(marketerId);
        }
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const startOfYear = new Date(now.getFullYear(), 0, 1);
        const [monthly, yearly, byMarketer] = await Promise.all([
            this.saleInvoiceModel.aggregate([
                { $match: { ...match, date: { $gte: startOfMonth } } },
                { $group: { _id: null, total: { $sum: '$totalAmount' }, count: { $sum: 1 } } },
            ]),
            this.saleInvoiceModel.aggregate([
                { $match: { ...match, date: { $gte: startOfYear } } },
                { $group: { _id: null, total: { $sum: '$totalAmount' }, count: { $sum: 1 } } },
            ]),
            this.saleInvoiceModel.aggregate([
                { $match: match },
                {
                    $group: {
                        _id: '$marketer',
                        totalSales: { $sum: '$totalAmount' },
                        invoiceCount: { $sum: 1 },
                        monthlySales: {
                            $sum: {
                                $cond: [{ $gte: ['$date', startOfMonth] }, '$totalAmount', 0],
                            },
                        },
                    },
                },
                { $sort: { totalSales: -1 } },
                {
                    $lookup: {
                        from: 'marketers',
                        localField: '_id',
                        foreignField: '_id',
                        as: 'marketer',
                    },
                },
                { $unwind: { path: '$marketer', preserveNullAndEmptyArrays: true } },
                {
                    $project: {
                        _id: 1,
                        totalSales: 1,
                        invoiceCount: 1,
                        monthlySales: 1,
                        name: '$marketer.name',
                        phone: '$marketer.phone',
                        isActive: '$marketer.isActive',
                    },
                },
            ]),
        ]);
        return {
            monthlySales: monthly[0]?.total || 0,
            monthlyCount: monthly[0]?.count || 0,
            yearlySales: yearly[0]?.total || 0,
            yearlyCount: yearly[0]?.count || 0,
            marketers: byMarketer,
        };
    }
    async getAccounting(from, to) {
        const now = new Date();
        const start = from
            ? new Date(from)
            : new Date(now.getFullYear(), now.getMonth(), 1);
        const end = to ? new Date(to) : now;
        if (to && !String(to).includes('T')) {
            end.setHours(23, 59, 59, 999);
        }
        const match = { date: { $gte: start, $lte: end } };
        const [agg, byDay, byType] = await Promise.all([
            this.saleInvoiceModel.aggregate([
                { $match: match },
                { $unwind: '$items' },
                {
                    $lookup: {
                        from: 'products',
                        localField: 'items.product',
                        foreignField: '_id',
                        as: 'product',
                    },
                },
                { $unwind: { path: '$product', preserveNullAndEmptyArrays: true } },
                {
                    $group: {
                        _id: null,
                        revenue: { $sum: '$items.totalPrice' },
                        cost: {
                            $sum: {
                                $ifNull: [
                                    '$items.totalCost',
                                    {
                                        $multiply: [
                                            '$items.quantity',
                                            { $ifNull: ['$product.purchasePrice', 0] },
                                        ],
                                    },
                                ],
                            },
                        },
                        quantity: { $sum: '$items.quantity' },
                        invoiceIds: { $addToSet: '$_id' },
                    },
                },
            ]),
            this.saleInvoiceModel.aggregate([
                { $match: match },
                {
                    $group: {
                        _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
                        revenue: { $sum: '$totalAmount' },
                        profit: {
                            $sum: {
                                $ifNull: [
                                    '$profit',
                                    {
                                        $subtract: [
                                            '$totalAmount',
                                            { $ifNull: ['$totalCost', 0] },
                                        ],
                                    },
                                ],
                            },
                        },
                        count: { $sum: 1 },
                    },
                },
                { $sort: { _id: 1 } },
            ]),
            this.saleInvoiceModel.aggregate([
                { $match: match },
                {
                    $group: {
                        _id: '$saleType',
                        revenue: { $sum: '$totalAmount' },
                        profit: { $sum: { $ifNull: ['$profit', 0] } },
                        count: { $sum: 1 },
                    },
                },
            ]),
        ]);
        const revenue = agg[0]?.revenue || 0;
        const cost = agg[0]?.cost || 0;
        const profit = revenue - cost;
        const profitPercent = revenue > 0 ? Math.round((profit / revenue) * 1000) / 10 : 0;
        const invoiceCount = agg[0]?.invoiceIds?.length || 0;
        return {
            from: start.toISOString(),
            to: end.toISOString(),
            revenue,
            cost,
            profit,
            profitPercent,
            quantity: agg[0]?.quantity || 0,
            invoiceCount,
            byDay,
            byType: byType.map((r) => ({
                saleType: r._id,
                revenue: r.revenue,
                profit: r.profit,
                count: r.count,
                profitPercent: r.revenue > 0 ? Math.round((r.profit / r.revenue) * 1000) / 10 : 0,
            })),
        };
    }
    async getTonnageSales(from, to) {
        const now = new Date();
        const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const startOfYear = new Date(now.getFullYear(), 0, 1);
        const kgExpr = {
            $sum: {
                $map: {
                    input: { $ifNull: ['$items', []] },
                    as: 'i',
                    in: {
                        $cond: [
                            { $gt: [{ $ifNull: ['$$i.quantityKg', 0] }, 0] },
                            '$$i.quantityKg',
                            {
                                $multiply: [
                                    { $ifNull: ['$$i.quantity', 0] },
                                    { $ifNull: ['$$i.weightPerPackage', 0] },
                                ],
                            },
                        ],
                    },
                },
            },
        };
        const sumFor = async (from) => {
            const rows = await this.saleInvoiceModel.aggregate([
                { $match: { date: { $gte: from } } },
                {
                    $group: {
                        _id: null,
                        kg: { $sum: kgExpr },
                        revenue: { $sum: '$totalAmount' },
                        count: { $sum: 1 },
                    },
                },
            ]);
            const kg = Math.round((rows[0]?.kg || 0) * 1000) / 1000;
            return {
                kg,
                tons: Math.round((kg / 1000) * 1000) / 1000,
                revenue: rows[0]?.revenue || 0,
                invoiceCount: rows[0]?.count || 0,
            };
        };
        const rangeStart = from ? new Date(from) : startOfMonth;
        const rangeEnd = to ? new Date(to) : now;
        if (to && !String(to).includes('T'))
            rangeEnd.setHours(23, 59, 59, 999);
        const [day, month, year, range, allTime, byDayRows, byMonthRows, byProductRows] = await Promise.all([
            sumFor(startOfDay),
            sumFor(startOfMonth),
            sumFor(startOfYear),
            sumFor(rangeStart),
            sumFor(new Date(0)),
            this.saleInvoiceModel.aggregate([
                { $match: { date: { $gte: startOfMonth } } },
                {
                    $group: {
                        _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
                        kg: { $sum: kgExpr },
                        revenue: { $sum: '$totalAmount' },
                        count: { $sum: 1 },
                    },
                },
                { $sort: { _id: 1 } },
            ]),
            this.saleInvoiceModel.aggregate([
                { $match: { date: { $gte: startOfYear } } },
                {
                    $group: {
                        _id: { $dateToString: { format: '%Y-%m', date: '$date' } },
                        kg: { $sum: kgExpr },
                        revenue: { $sum: '$totalAmount' },
                        count: { $sum: 1 },
                    },
                },
                { $sort: { _id: 1 } },
            ]),
            this.saleInvoiceModel.aggregate([
                { $match: { date: { $gte: rangeStart, $lte: rangeEnd } } },
                { $unwind: { path: '$items', preserveNullAndEmptyArrays: false } },
                {
                    $addFields: {
                        itemKg: {
                            $cond: [
                                { $gt: [{ $ifNull: ['$items.quantityKg', 0] }, 0] },
                                { $ifNull: ['$items.quantityKg', 0] },
                                {
                                    $multiply: [
                                        { $ifNull: ['$items.quantity', 0] },
                                        { $ifNull: ['$items.weightPerPackage', 0] },
                                    ],
                                },
                            ],
                        },
                    },
                },
                {
                    $group: {
                        _id: '$items.product',
                        productName: { $first: '$items.productName' },
                        kg: { $sum: '$itemKg' },
                        revenue: { $sum: { $ifNull: ['$items.totalPrice', 0] } },
                        packageCount: { $sum: { $ifNull: ['$items.quantity', 0] } },
                        lineCount: { $sum: 1 },
                    },
                },
                { $sort: { kg: -1, revenue: -1 } },
            ]),
        ]);
        return {
            day,
            month,
            year,
            range: {
                from: rangeStart.toISOString(),
                to: rangeEnd.toISOString(),
                ...range,
            },
            allTime,
            byDay: byDayRows.map((r) => ({
                date: r._id,
                kg: Math.round((r.kg || 0) * 1000) / 1000,
                tons: Math.round(((r.kg || 0) / 1000) * 1000) / 1000,
                revenue: r.revenue,
                invoiceCount: r.count,
            })),
            byMonth: byMonthRows.map((r) => ({
                month: r._id,
                kg: Math.round((r.kg || 0) * 1000) / 1000,
                tons: Math.round(((r.kg || 0) / 1000) * 1000) / 1000,
                revenue: r.revenue,
                invoiceCount: r.count,
            })),
            byProduct: byProductRows.map((r) => {
                const kg = Math.round((r.kg || 0) * 1000) / 1000;
                return {
                    productId: r._id,
                    productName: r.productName || 'نامشخص',
                    kg,
                    tons: Math.round((kg / 1000) * 1000) / 1000,
                    revenue: r.revenue || 0,
                    packageCount: r.packageCount || 0,
                    lineCount: r.lineCount || 0,
                };
            }),
        };
    }
};
exports.StatsService = StatsService;
exports.StatsService = StatsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(sale_invoice_schema_1.SaleInvoice.name)),
    __param(1, (0, mongoose_1.InjectModel)(product_schema_1.Product.name)),
    __param(2, (0, mongoose_1.InjectModel)(customer_schema_1.Customer.name)),
    __param(3, (0, mongoose_1.InjectModel)(marketer_schema_1.Marketer.name)),
    __param(4, (0, mongoose_1.InjectModel)(order_schema_1.Order.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], StatsService);
//# sourceMappingURL=stats.service.js.map