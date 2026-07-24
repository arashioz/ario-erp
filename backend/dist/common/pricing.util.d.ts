import { SaleType } from '../invoices/sale/sale-invoice.schema';
import { PricingModel } from '../sales-plans/sales-plan.schema';
export interface PricingProduct {
    _id?: {
        toString(): string;
    } | string;
    purchasePrice: number;
    wholesalePrice?: number;
    retailPrice?: number;
    supermarketPrice?: number;
    wholesalePercentage?: number;
    retailPercentage?: number;
    supermarketPercentage?: number;
}
export interface PricingCustomer {
    discountPercent?: number;
    planWholesalePercentage?: number;
    planRetailPercentage?: number;
    salesPlan?: PricingPlan | {
        pricingModel?: string;
    } | null | unknown;
}
export interface FixedPriceRule {
    product: {
        _id?: {
            toString(): string;
        } | string;
    } | string;
    wholesalePrice?: number;
    retailPrice?: number;
}
export interface PackageRuleItem {
    product: {
        _id?: {
            toString(): string;
        } | string;
    } | string;
    minQuantity: number;
}
export interface PackageRule {
    name: string;
    items: PackageRuleItem[];
    discountPercent?: number;
    fixedPackagePrice?: number;
}
export interface PricingPlan {
    pricingModel: PricingModel | string;
    wholesalePercentage?: number;
    retailPercentage?: number;
    discountPercent?: number;
    fixedPrices?: FixedPriceRule[];
    packageRules?: PackageRule[];
}
export declare function calcUnitPrice(product: PricingProduct, saleType: SaleType | 'wholesale' | 'retail' | 'supermarket', customer?: PricingCustomer | null, festival?: PricingPlan | null): number;
export declare function applyDiscount(amount: number, discountPercent?: number): number;
export interface CartLine {
    productId: string;
    quantity: number;
    unitPrice: number;
}
export declare function applyPackageDiscounts(lines: CartLine[], rules?: PackageRule[] | null): CartLine[];
export declare function collectPackageRules(customer?: PricingCustomer | null, festival?: PricingPlan | null): PackageRule[];
