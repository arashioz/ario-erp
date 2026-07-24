export declare class SaleItemDto {
    productId: string;
    quantity: number;
    inputMode?: 'kilo' | 'package';
    quantityKg?: number;
    packageCount?: number;
}
export declare class InvoicePaymentsDto {
    cashAmount?: number;
    cardAmount?: number;
    checkAmount?: number;
    creditAmount?: number;
}
export declare class CreateSaleInvoiceDto {
    invoiceNumber: string;
    date?: Date;
    customer?: string;
    saleType: 'wholesale' | 'retail' | 'supermarket';
    items: SaleItemDto[];
    paymentMethod?: string;
    paymentStatus?: 'unpaid' | 'partial' | 'paid';
    paymentDueDate?: string;
    payments?: InvoicePaymentsDto;
    notes?: string;
    marketer?: string;
}
export declare class UpdateSaleInvoiceDto {
    paymentMethod?: string;
    paymentStatus?: 'unpaid' | 'partial' | 'paid';
    paymentDueDate?: string;
    payments?: InvoicePaymentsDto;
    notes?: string;
    paidAt?: string;
}
