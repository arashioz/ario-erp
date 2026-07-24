export declare class UpdateTaxSettingsDto {
    vatPercent?: number;
    otherTaxPercent?: number;
    vatEnabled?: boolean;
    pricesIncludeVat?: boolean;
    vatPayableAccountCode?: string;
    vatReceivableAccountCode?: string;
    taxOfficeCode?: string;
    taxFileNumber?: string;
    notes?: string;
}
export declare class CreateFiscalYearDto {
    code: string;
    title: string;
    startDate: string;
    endDate: string;
    isCurrent?: boolean;
}
export declare class CalculateTaxDto {
    amount: number;
    discount?: number;
    vatPercent?: number;
    pricesIncludeVat?: boolean;
}
