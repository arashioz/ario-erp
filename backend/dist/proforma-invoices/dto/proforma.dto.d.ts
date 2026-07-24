import { ProformaStatus } from '../proforma-invoice.schema';
export declare class ProformaItemDto {
    product?: string;
    productName: string;
    quantity: number;
    unit?: string;
    unitPrice: number;
    discount?: number;
    vatPercent?: number;
}
export declare class CreateProformaDto {
    date?: string;
    validUntil?: string;
    customer?: string;
    customerName: string;
    customerPhone?: string;
    customerAddress?: string;
    customerNationalId?: string;
    customerEconomicCode?: string;
    items: ProformaItemDto[];
    shippingCost?: number;
    currency?: string;
    notes?: string;
}
declare const UpdateProformaDto_base: import("@nestjs/common").Type<Partial<CreateProformaDto>>;
export declare class UpdateProformaDto extends UpdateProformaDto_base {
}
export declare class ChangeProformaStatusDto {
    status: ProformaStatus;
}
export {};
