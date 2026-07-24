import { OfficialInvoiceStatus } from '../official-invoice.schema';
export declare class OfficialInvoiceItemDto {
    product?: string;
    productName: string;
    quantity: number;
    unit?: string;
    unitPrice: number;
    discount?: number;
    taxPercent?: number;
    vatPercent?: number;
}
export declare class CreateOfficialInvoiceDto {
    invoiceDate?: string;
    dueDate?: string;
    customer?: string;
    customerName: string;
    customerNationalId?: string;
    customerEconomicCode?: string;
    customerPostalCode?: string;
    customerAddress?: string;
    customerPhone?: string;
    items: OfficialInvoiceItemDto[];
    shippingCost?: number;
    currency?: string;
    notes?: string;
    attachments?: string[];
    proformaId?: string;
    saleInvoiceId?: string;
}
declare const UpdateOfficialInvoiceDto_base: import("@nestjs/common").Type<Partial<CreateOfficialInvoiceDto>>;
export declare class UpdateOfficialInvoiceDto extends UpdateOfficialInvoiceDto_base {
}
export declare class ChangeOfficialStatusDto {
    status: OfficialInvoiceStatus;
    reason?: string;
}
export {};
