"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateSalesPlanDto = exports.CreateSalesPlanDto = exports.PackageRuleDto = exports.PackageRuleItemDto = exports.FixedPriceItemDto = void 0;
class FixedPriceItemDto {
    product;
    wholesalePrice;
    retailPrice;
}
exports.FixedPriceItemDto = FixedPriceItemDto;
class PackageRuleItemDto {
    product;
    minQuantity;
}
exports.PackageRuleItemDto = PackageRuleItemDto;
class PackageRuleDto {
    name;
    items;
    discountPercent;
    fixedPackagePrice;
}
exports.PackageRuleDto = PackageRuleDto;
class CreateSalesPlanDto {
    name;
    description;
    pricingModel;
    wholesalePercentage;
    retailPercentage;
    discountPercent;
    fixedPrices;
    packageRules;
    customerType;
    isActive;
    isSuggested;
    suggestionReason;
}
exports.CreateSalesPlanDto = CreateSalesPlanDto;
class UpdateSalesPlanDto {
    name;
    description;
    pricingModel;
    wholesalePercentage;
    retailPercentage;
    discountPercent;
    fixedPrices;
    packageRules;
    customerType;
    isActive;
    isSuggested;
    suggestionReason;
}
exports.UpdateSalesPlanDto = UpdateSalesPlanDto;
//# sourceMappingURL=sales-plan.dto.js.map