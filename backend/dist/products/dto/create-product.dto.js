"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateProductDto = exports.CreateProductDto = void 0;
class CreateProductDto {
    name;
    barcode;
    category;
    purchasePrice;
    lastPurchasePrice;
    wholesalePrice;
    retailPrice;
    supermarketPrice;
    wholesalePercentage;
    retailPercentage;
    supermarketPercentage;
    minStock;
    unit;
    unitMode;
    weightPerPackage;
    image;
    stock;
    hideFromCatalog;
}
exports.CreateProductDto = CreateProductDto;
class UpdateProductDto {
    name;
    barcode;
    category;
    purchasePrice;
    lastPurchasePrice;
    wholesalePrice;
    retailPrice;
    supermarketPrice;
    wholesalePercentage;
    retailPercentage;
    supermarketPercentage;
    stock;
    minStock;
    unit;
    unitMode;
    weightPerPackage;
    isActive;
    hideFromCatalog;
    image;
}
exports.UpdateProductDto = UpdateProductDto;
//# sourceMappingURL=create-product.dto.js.map