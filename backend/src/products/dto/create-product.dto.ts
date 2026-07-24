export class CreateProductDto {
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
  sortOrder?: number;
}

export class UpdateProductDto {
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
  sortOrder?: number;
}

export class ReorderProductsDto {
  items: { id: string; sortOrder: number }[];
}

export class ApplyPricingDto {
  wholesalePercentage?: number;
  retailPercentage?: number;
  supermarketPercentage?: number;
  /** اگر true باشد قیمت‌های ثابت از درصد × قیمت پایه دوباره محاسبه می‌شوند */
  recalcFixedPrices?: boolean;
  /** فقط روی محصولاتی که درصدشان صفر است */
  onlyEmpty?: boolean;
}
