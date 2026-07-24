export declare class CreateProductDto {
    name: string;
    barcode?: string;
    category: string;
    purchasePrice: number;
    lastPurchasePrice?: number;
    wholesalePrice?: number;
    retailPrice?: number;
    supermarketPrice?: number;
    wholesalePercentage?: number;
    retailPercentage?: number;
    supermarketPercentage?: number;
    minStock?: number;
    unit?: string;
    unitMode?: 'package' | 'kilo';
    weightPerPackage?: number;
    image?: string;
    stock?: number;
    hideFromCatalog?: boolean;
}
export declare class UpdateProductDto {
    name?: string;
    barcode?: string;
    category?: string;
    purchasePrice?: number;
    lastPurchasePrice?: number;
    wholesalePrice?: number;
    retailPrice?: number;
    supermarketPrice?: number;
    wholesalePercentage?: number;
    retailPercentage?: number;
    supermarketPercentage?: number;
    stock?: number;
    minStock?: number;
    unit?: string;
    unitMode?: 'package' | 'kilo';
    weightPerPackage?: number;
    isActive?: boolean;
    hideFromCatalog?: boolean;
    image?: string;
}
