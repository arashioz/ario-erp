"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateFestivalDto = exports.CreateFestivalDto = exports.PackageRuleDto = exports.PackageRuleItemDto = exports.FixedPriceItemDto = void 0;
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
class CreateFestivalDto {
    name;
    description;
    startDate;
    endDate;
    pricingModel;
    wholesalePercentage;
    retailPercentage;
    discountPercent;
    fixedPrices;
    packageRules;
    customerType;
    priority;
    isActive;
    linkedSalesPlan;
}
exports.CreateFestivalDto = CreateFestivalDto;
class UpdateFestivalDto {
    name;
    description;
    startDate;
    endDate;
    pricingModel;
    wholesalePercentage;
    retailPercentage;
    discountPercent;
    fixedPrices;
    packageRules;
    customerType;
    priority;
    isActive;
    linkedSalesPlan;
}
exports.UpdateFestivalDto = UpdateFestivalDto;
//# sourceMappingURL=festival.dto.js.map