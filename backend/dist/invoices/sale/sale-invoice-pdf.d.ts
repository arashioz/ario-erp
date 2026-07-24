type PdfInvoice = {
    invoiceNumber: string;
    date: Date | string;
    saleType: string;
    totalAmount: number;
    totalQuantity: number;
    totalCost?: number;
    profit?: number;
    profitPercent?: number;
    paymentMethod?: string;
    paymentStatus?: string;
    paymentDueDate?: Date | string;
    notes?: string;
    customer?: {
        name?: string;
        phone?: string;
        address?: string;
    };
    marketer?: {
        name?: string;
        phone?: string;
    };
    items: Array<{
        productName: string;
        quantity: number;
        unitPrice: number;
        totalPrice: number;
        unitCost?: number;
    }>;
};
export declare function buildSaleInvoicePdf(invoice: PdfInvoice): Promise<Buffer>;
export {};
