import { StatsService } from './stats.service';
export declare class StatsController {
    private readonly statsService;
    constructor(statsService: StatsService);
    getDashboardStats(): Promise<{
        monthlySales: any;
        monthlySalesCount: any;
        dailySales: any;
        dailySalesCount: any;
        yearlySales: any;
        yearlySalesCount: any;
        inventoryValue: any;
        totalItems: any;
        wholesaleSales: any;
        wholesaleSalesCount: any;
        retailSales: any;
        retailSalesCount: any;
        monthlyProfit: any;
        lowStockCount: number;
        marketerCount: number;
        customerCount: number;
        topMarketers: any[];
        monthlyTrend: {
            key: string;
            label: string;
            revenue: number;
            count: number;
        }[];
        recentInvoices: (import("../invoices/sale/sale-invoice.schema").SaleInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        recentCustomers: (import("../customers/customer.schema").Customer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        recentOrders: (import("../orders/order.schema").Order & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        topProducts: any[];
        topCustomers: any[];
        lowStockProducts: (import("../products/product.schema").Product & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        topCities: {
            name: string;
            pct: number;
            total: any;
            count: any;
        }[];
        activities: {
            text: string;
            time: string;
            tone: "accent" | "warning" | "success";
        }[];
    }>;
    getAccounting(from?: string, to?: string): Promise<{
        from: string;
        to: string;
        revenue: any;
        cost: any;
        profit: number;
        profitPercent: number;
        quantity: any;
        invoiceCount: any;
        byDay: any[];
        byType: {
            saleType: any;
            revenue: any;
            profit: any;
            count: any;
            profitPercent: number;
        }[];
    }>;
    getMarketerStats(marketerId?: string): Promise<{
        monthlySales: any;
        monthlyCount: any;
        yearlySales: any;
        yearlyCount: any;
        marketers: any[];
    }>;
    getTonnageSales(from?: string, to?: string): Promise<{
        day: {
            kg: number;
            tons: number;
            revenue: any;
            invoiceCount: any;
        };
        month: {
            kg: number;
            tons: number;
            revenue: any;
            invoiceCount: any;
        };
        year: {
            kg: number;
            tons: number;
            revenue: any;
            invoiceCount: any;
        };
        range: {
            kg: number;
            tons: number;
            revenue: any;
            invoiceCount: any;
            from: string;
            to: string;
        };
        allTime: {
            kg: number;
            tons: number;
            revenue: any;
            invoiceCount: any;
        };
        byDay: {
            date: any;
            kg: number;
            tons: number;
            revenue: any;
            invoiceCount: any;
        }[];
        byMonth: {
            month: any;
            kg: number;
            tons: number;
            revenue: any;
            invoiceCount: any;
        }[];
        byProduct: {
            productId: any;
            productName: any;
            kg: number;
            tons: number;
            revenue: any;
            packageCount: any;
            lineCount: any;
        }[];
    }>;
    getCustomerAnalytics(id: string): Promise<{
        customer: import("mongoose").Document<unknown, {}, import("../customers/customer.schema").CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../customers/customer.schema").Customer & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
        invoices: (import("mongoose").Document<unknown, {}, import("../invoices/sale/sale-invoice.schema").SaleInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../invoices/sale/sale-invoice.schema").SaleInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        summary: {
            totalSales: any;
            totalQuantity: any;
            invoiceCount: any;
            wholesaleSales: any;
            retailSales: any;
            avgOrderValue: number;
            lastOrderDate: Date;
        };
        topProducts: any[];
        monthlyTrend: any[];
    }>;
    getCustomerInvoices(phone: string): Promise<{
        customer: import("mongoose").Types.ObjectId | {
            _id: import("mongoose").Types.ObjectId;
            name: string;
            phone: string;
            address: string;
            customerType: import("../customers/customer.schema").CustomerType;
            discountPercent: number;
        };
        invoices: (import("mongoose").Document<unknown, {}, import("../invoices/sale/sale-invoice.schema").SaleInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../invoices/sale/sale-invoice.schema").SaleInvoice & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        orders: (import("mongoose").Document<unknown, {}, import("../orders/order.schema").OrderDocument, {}, import("mongoose").DefaultSchemaOptions> & import("../orders/order.schema").Order & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        lastPrices: {
            productId: string;
            productName: string;
            unitPrice: number;
            date: Date;
            invoiceNumber: string;
        }[];
        summary: {
            invoiceCount: number;
            totalAmount: number;
            totalProfit: number;
            avgProfitPercent: number;
        };
    }>;
}
