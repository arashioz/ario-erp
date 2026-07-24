import { SaleType } from '../invoices/sale/sale-invoice.schema';
import { PricingModel } from '../sales-plans/sales-plan.schema';
import { roundTo1000 } from './money.util';

export interface PricingProduct {
  _id?: { toString(): string } | string;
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
  /** پلن پرشده یا ObjectId خام — فقط وقتی populate شده اعمال می‌شود */
  salesPlan?: PricingPlan | { pricingModel?: string } | null | unknown;
}

export interface FixedPriceRule {
  product: { _id?: { toString(): string } | string } | string;
  wholesalePrice?: number;
  retailPrice?: number;
}

export interface PackageRuleItem {
  product: { _id?: { toString(): string } | string } | string;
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

function productId(ref: FixedPriceRule['product'] | PackageRuleItem['product']): string {
  if (!ref) return '';
  if (typeof ref === 'string') return ref;
  if (typeof ref === 'object' && '_id' in ref && ref._id) return String(ref._id);
  return String(ref);
}

/**
 * محاسبه قیمت واحد: قیمت ثابت محصول، یا درصد پلن مشتری، یا درصد محصول روی قیمت پایه
 */
export function calcUnitPrice(
  product: PricingProduct,
  saleType: SaleType | 'wholesale' | 'retail' | 'supermarket',
  customer?: PricingCustomer | null,
  festival?: PricingPlan | null,
): number {
  const type = String(saleType);
  const isWholesale = type === 'wholesale' || saleType === SaleType.WHOLESALE;
  const isSupermarket = type === 'supermarket' || saleType === SaleType.SUPERMARKET;
  const pid = product._id ? String(product._id) : '';

  // ۱) جشنواره با قیمت ثابت روی این محصول
  if (festival?.pricingModel === PricingModel.FIXED || festival?.pricingModel === 'fixed') {
    const fixed = festival.fixedPrices?.find((f) => productId(f.product) === pid);
    if (fixed) {
      const price = isWholesale ? fixed.wholesalePrice : fixed.retailPrice;
      if (price != null) return price;
    }
  }

  // ۲) پلن فروش با قیمت ثابت
  const plan =
    customer?.salesPlan &&
    typeof customer.salesPlan === 'object' &&
    'pricingModel' in (customer.salesPlan as object)
      ? (customer.salesPlan as PricingPlan)
      : null;
  if (plan?.pricingModel === PricingModel.FIXED || plan?.pricingModel === 'fixed') {
    const fixed = plan.fixedPrices?.find((f) => productId(f.product) === pid);
    if (fixed) {
      const price = isWholesale ? fixed.wholesalePrice : fixed.retailPrice;
      if (price != null) return price;
    }
  }

  // ۳) جشنواره درصدی
  if (festival?.pricingModel === PricingModel.PERCENTAGE || festival?.pricingModel === 'percentage') {
    const pct = isWholesale
      ? festival.wholesalePercentage ?? product.wholesalePercentage ?? 0
      : festival.retailPercentage ?? product.retailPercentage ?? 0;
    let price = roundTo1000(product.purchasePrice * (1 + pct / 100));
    if (festival.discountPercent) price = applyDiscount(price, festival.discountPercent);
    return price;
  }

  // ۴) پلن درصدی
  if (plan?.pricingModel === PricingModel.PERCENTAGE || plan?.pricingModel === 'percentage') {
    const pct = isWholesale
      ? plan.wholesalePercentage ?? customer?.planWholesalePercentage ?? product.wholesalePercentage ?? 0
      : plan.retailPercentage ?? customer?.planRetailPercentage ?? product.retailPercentage ?? 0;
    let price = roundTo1000(product.purchasePrice * (1 + pct / 100));
    if (plan.discountPercent) price = applyDiscount(price, plan.discountPercent);
    return price;
  }

  // ۵) منطق محصول
  if (isWholesale) {
    if (product.wholesalePrice) return roundTo1000(product.wholesalePrice);
    const pct =
      customer?.planWholesalePercentage != null
        ? customer.planWholesalePercentage
        : product.wholesalePercentage || 0;
    return roundTo1000(product.purchasePrice * (1 + pct / 100));
  }

  if (isSupermarket) {
    if (product.supermarketPrice) return roundTo1000(product.supermarketPrice);
    if (product.supermarketPercentage) {
      return roundTo1000(product.purchasePrice * (1 + product.supermarketPercentage / 100));
    }
    // سازگاری: اگر سوپرمارکت تعریف نشده، از retail استفاده کن
    if (product.retailPrice) return roundTo1000(product.retailPrice);
    return roundTo1000(product.purchasePrice * (1 + (product.retailPercentage || 0) / 100));
  }

  // تکی / retail
  if (product.retailPrice) return roundTo1000(product.retailPrice);
  const pct =
    customer?.planRetailPercentage != null
      ? customer.planRetailPercentage
      : product.retailPercentage || 0;
  return roundTo1000(product.purchasePrice * (1 + pct / 100));
}

/** اعمال تخفیف مشتری روی مبلغ */
export function applyDiscount(amount: number, discountPercent?: number): number {
  if (!discountPercent || discountPercent <= 0) return amount;
  return roundTo1000(amount * (1 - discountPercent / 100));
}

export interface CartLine {
  productId: string;
  quantity: number;
  unitPrice: number;
}

/**
 * اگر سبد خرید شرط پکیج را داشته باشد، تخفیف پکیج روی خطوط مربوط اعمال می‌شود.
 * مثال: ۲۰ نایلون + ۱۰ کارتن قند → ۸٪ تخفیف
 */
export function applyPackageDiscounts(
  lines: CartLine[],
  rules?: PackageRule[] | null,
): CartLine[] {
  if (!rules?.length) return lines;

  const result = lines.map((l) => ({ ...l }));
  const qtyByProduct = new Map<string, number>();
  for (const line of result) {
    qtyByProduct.set(line.productId, (qtyByProduct.get(line.productId) || 0) + line.quantity);
  }

  for (const rule of rules) {
    const matched = rule.items.every((item) => {
      const id = productId(item.product);
      return (qtyByProduct.get(id) || 0) >= item.minQuantity;
    });
    if (!matched) continue;

    const ruleProductIds = new Set(rule.items.map((i) => productId(i.product)));

    if (rule.fixedPackagePrice != null && rule.fixedPackagePrice > 0) {
      // توزیع قیمت ثابت پکیج متناسب با سهم مبلغ فعلی
      const packageLines = result.filter((l) => ruleProductIds.has(l.productId));
      const currentTotal = packageLines.reduce((s, l) => s + l.unitPrice * l.quantity, 0);
      if (currentTotal > 0) {
        for (const line of packageLines) {
          const share = (line.unitPrice * line.quantity) / currentTotal;
          const newLineTotal = Math.round(rule.fixedPackagePrice * share);
          line.unitPrice = line.quantity > 0 ? Math.round(newLineTotal / line.quantity) : line.unitPrice;
        }
      }
    } else if (rule.discountPercent && rule.discountPercent > 0) {
      for (const line of result) {
        if (ruleProductIds.has(line.productId)) {
          line.unitPrice = applyDiscount(line.unitPrice, rule.discountPercent);
        }
      }
    }
  }

  return result;
}

/** جمع‌آوری قوانین پکیج از پلن و جشنواره */
export function collectPackageRules(
  customer?: PricingCustomer | null,
  festival?: PricingPlan | null,
): PackageRule[] {
  const rules: PackageRule[] = [];
  if (
    (festival?.pricingModel === PricingModel.PACKAGE || festival?.pricingModel === 'package') &&
    festival.packageRules?.length
  ) {
    rules.push(...festival.packageRules);
  }
  const plan =
    customer?.salesPlan &&
    typeof customer.salesPlan === 'object' &&
    'pricingModel' in (customer.salesPlan as object)
      ? (customer.salesPlan as PricingPlan)
      : null;
  if (
    (plan?.pricingModel === PricingModel.PACKAGE || plan?.pricingModel === 'package') &&
    plan.packageRules?.length
  ) {
    rules.push(...plan.packageRules);
  }
  return rules;
}
