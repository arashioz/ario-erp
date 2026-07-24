export class FixedPriceItemDto {
  product: string;
  wholesalePrice?: number;
  retailPrice?: number;
}

export class PackageRuleItemDto {
  product: string;
  minQuantity: number;
}

export class PackageRuleDto {
  name: string;
  items: PackageRuleItemDto[];
  discountPercent?: number;
  fixedPackagePrice?: number;
}

export class CreateSalesPlanDto {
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

export class UpdateSalesPlanDto {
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
