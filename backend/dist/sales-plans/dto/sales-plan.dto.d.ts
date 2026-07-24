export declare class FixedPriceItemDto {
    product: string;
    wholesalePrice?: number;
    retailPrice?: number;
}
export declare class PackageRuleItemDto {
    product: string;
    minQuantity: number;
}
export declare class PackageRuleDto {
    name: string;
    items: PackageRuleItemDto[];
    discountPercent?: number;
    fixedPackagePrice?: number;
}
export declare class CreateSalesPlanDto {
    name: string;
    description?: string;
    pricingModel: 'fixed' | 'percentage' | 'package';
    wholesalePercentage?: number;
    retailPercentage?: number;
    discountPercent?: number;
    fixedPrices?: FixedPriceItemDto[];
    packageRules?: PackageRuleDto[];
    customerType?: 'retail' | 'wholesale' | 'both';
    isActive?: boolean;
    isSuggested?: boolean;
    suggestionReason?: string;
}
export declare class UpdateSalesPlanDto {
    name?: string;
    description?: string;
    pricingModel?: 'fixed' | 'percentage' | 'package';
    wholesalePercentage?: number;
    retailPercentage?: number;
    discountPercent?: number;
    fixedPrices?: FixedPriceItemDto[];
    packageRules?: PackageRuleDto[];
    customerType?: 'retail' | 'wholesale' | 'both';
    isActive?: boolean;
    isSuggested?: boolean;
    suggestionReason?: string;
}
