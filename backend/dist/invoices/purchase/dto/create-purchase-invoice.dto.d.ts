export declare class PurchaseItemDto {
    productId: string;
    quantity: number;
    unitPrice: number;
    costMode?: 'weighted' | 'last';
}
export declare class CreatePurchaseInvoiceDto {
    invoiceNumber: string;
    date?: string;
    supplier?: string;
    supplierId?: string;
    items: PurchaseItemDto[];
    costMode?: 'weighted' | 'last';
}
