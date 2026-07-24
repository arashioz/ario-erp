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
export declare class CreateFestivalDto {
    name: string;
    description?: string;
    startDate: string;
    endDate: string;
    pricingModel: 'fixed' | 'percentage' | 'package';
    wholesalePercentage?: number;
    retailPercentage?: number;
    discountPercent?: number;
    fixedPrices?: FixedPriceItemDto[];
    packageRules?: PackageRuleDto[];
    customerType?: 'retail' | 'wholesale' | 'both';
    priority?: number;
    isActive?: boolean;
    linkedSalesPlan?: string;
}
export declare class UpdateFestivalDto {
    name?: string;
    description?: string;
    startDate?: string;
    endDate?: string;
    pricingModel?: 'fixed' | 'percentage' | 'package';
    wholesalePercentage?: number;
    retailPercentage?: number;
    discountPercent?: number;
    fixedPrices?: FixedPriceItemDto[];
    packageRules?: PackageRuleDto[];
    customerType?: 'retail' | 'wholesale' | 'both';
    priority?: number;
    isActive?: boolean;
    linkedSalesPlan?: string;
}
