import { PurchaseItemDto } from './create-purchase-invoice.dto';
export declare class UpdatePurchaseInvoiceDto {
    password: string;
    supplier?: string;
    date?: string;
    items?: PurchaseItemDto[];
    costMode?: 'weighted' | 'last';
}
