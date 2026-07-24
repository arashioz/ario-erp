import { Model, Types } from 'mongoose';
import { SaleInvoice, SaleInvoiceDocument } from '../invoices/sale/sale-invoice.schema';
import { Product, ProductDocument } from '../products/product.schema';
import { Customer, CustomerDocument } from '../customers/customer.schema';
import { MarketerDocument } from '../marketers/marketer.schema';
import { Order, OrderDocument } from '../orders/order.schema';
export declare class StatsService {
    private saleInvoiceModel;
    private productModel;
    private customerModel;
    private marketerModel;
    private orderModel;
    constructor(saleInvoiceModel: Model<SaleInvoiceDocument>, productModel: Model<ProductDocument>, customerModel: Model<CustomerDocument>, marketerModel: Model<MarketerDocument>, orderModel: Model<OrderDocument>);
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
        recentInvoices: (SaleInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
        recentCustomers: (Customer & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
        recentOrders: (Order & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
        topProducts: any[];
        topCustomers: any[];
        lowStockProducts: (Product & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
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
    getCustomerInvoices(customerPhone: string): Promise<{
        customer: Types.ObjectId | {
            _id: Types.ObjectId;
            name: string;
            phone: string;
            address: string;
            customerType: import("../customers/customer.schema").CustomerType;
            discountPercent: number;
        };
        invoices: (import("mongoose").Document<unknown, {}, SaleInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & SaleInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        orders: (import("mongoose").Document<unknown, {}, OrderDocument, {}, import("mongoose").DefaultSchemaOptions> & Order & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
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
    getCustomerAnalytics(customerId: string): Promise<{
        customer: import("mongoose").Document<unknown, {}, CustomerDocument, {}, import("mongoose").DefaultSchemaOptions> & Customer & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        };
        invoices: (import("mongoose").Document<unknown, {}, SaleInvoiceDocument, {}, import("mongoose").DefaultSchemaOptions> & SaleInvoice & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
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
    getMarketerStats(marketerId?: string): Promise<{
        monthlySales: any;
        monthlyCount: any;
        yearlySales: any;
        yearlyCount: any;
        marketers: any[];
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
}
