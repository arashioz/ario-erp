"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calcUnitPrice = calcUnitPrice;
exports.applyDiscount = applyDiscount;
exports.applyPackageDiscounts = applyPackageDiscounts;
exports.collectPackageRules = collectPackageRules;
const sale_invoice_schema_1 = require("../invoices/sale/sale-invoice.schema");
const sales_plan_schema_1 = require("../sales-plans/sales-plan.schema");
const money_util_1 = require("./money.util");
function productId(ref) {
    if (!ref)
        return '';
    if (typeof ref === 'string')
        return ref;
    if (typeof ref === 'object' && '_id' in ref && ref._id)
        return String(ref._id);
    return String(ref);
}
function calcUnitPrice(product, saleType, customer, festival) {
    const type = String(saleType);
    const isWholesale = type === 'wholesale' || saleType === sale_invoice_schema_1.SaleType.WHOLESALE;
    const isSupermarket = type === 'supermarket' || saleType === sale_invoice_schema_1.SaleType.SUPERMARKET;
    const pid = product._id ? String(product._id) : '';
    if (festival?.pricingModel === sales_plan_schema_1.PricingModel.FIXED || festival?.pricingModel === 'fixed') {
        const fixed = festival.fixedPrices?.find((f) => productId(f.product) === pid);
        if (fixed) {
            const price = isWholesale ? fixed.wholesalePrice : fixed.retailPrice;
            if (price != null)
                return price;
        }
    }
    const plan = customer?.salesPlan &&
        typeof customer.salesPlan === 'object' &&
        'pricingModel' in customer.salesPlan
        ? customer.salesPlan
        : null;
    if (plan?.pricingModel === sales_plan_schema_1.PricingModel.FIXED || plan?.pricingModel === 'fixed') {
        const fixed = plan.fixedPrices?.find((f) => productId(f.product) === pid);
        if (fixed) {
            const price = isWholesale ? fixed.wholesalePrice : fixed.retailPrice;
            if (price != null)
                return price;
        }
    }
    if (festival?.pricingModel === sales_plan_schema_1.PricingModel.PERCENTAGE || festival?.pricingModel === 'percentage') {
        const pct = isWholesale
            ? festival.wholesalePercentage ?? product.wholesalePercentage ?? 0
            : festival.retailPercentage ?? product.retailPercentage ?? 0;
        let price = (0, money_util_1.roundTo1000)(product.purchasePrice * (1 + pct / 100));
        if (festival.discountPercent)
            price = applyDiscount(price, festival.discountPercent);
        return price;
    }
    if (plan?.pricingModel === sales_plan_schema_1.PricingModel.PERCENTAGE || plan?.pricingModel === 'percentage') {
        const pct = isWholesale
            ? plan.wholesalePercentage ?? customer?.planWholesalePercentage ?? product.wholesalePercentage ?? 0
            : plan.retailPercentage ?? customer?.planRetailPercentage ?? product.retailPercentage ?? 0;
        let price = (0, money_util_1.roundTo1000)(product.purchasePrice * (1 + pct / 100));
        if (plan.discountPercent)
            price = applyDiscount(price, plan.discountPercent);
        return price;
    }
    if (isWholesale) {
        if (product.wholesalePrice)
            return (0, money_util_1.roundTo1000)(product.wholesalePrice);
        const pct = customer?.planWholesalePercentage != null
            ? customer.planWholesalePercentage
            : product.wholesalePercentage || 0;
        return (0, money_util_1.roundTo1000)(product.purchasePrice * (1 + pct / 100));
    }
    if (isSupermarket) {
        if (product.supermarketPrice)
            return (0, money_util_1.roundTo1000)(product.supermarketPrice);
        if (product.supermarketPercentage) {
            return (0, money_util_1.roundTo1000)(product.purchasePrice * (1 + product.supermarketPercentage / 100));
        }
        if (product.retailPrice)
            return (0, money_util_1.roundTo1000)(product.retailPrice);
        return (0, money_util_1.roundTo1000)(product.purchasePrice * (1 + (product.retailPercentage || 0) / 100));
    }
    if (product.retailPrice)
        return (0, money_util_1.roundTo1000)(product.retailPrice);
    const pct = customer?.planRetailPercentage != null
        ? customer.planRetailPercentage
        : product.retailPercentage || 0;
    return (0, money_util_1.roundTo1000)(product.purchasePrice * (1 + pct / 100));
}
function applyDiscount(amount, discountPercent) {
    if (!discountPercent || discountPercent <= 0)
        return amount;
    return (0, money_util_1.roundTo1000)(amount * (1 - discountPercent / 100));
}
function applyPackageDiscounts(lines, rules) {
    if (!rules?.length)
        return lines;
    const result = lines.map((l) => ({ ...l }));
    const qtyByProduct = new Map();
    for (const line of result) {
        qtyByProduct.set(line.productId, (qtyByProduct.get(line.productId) || 0) + line.quantity);
    }
    for (const rule of rules) {
        const matched = rule.items.every((item) => {
            const id = productId(item.product);
            return (qtyByProduct.get(id) || 0) >= item.minQuantity;
        });
        if (!matched)
            continue;
        const ruleProductIds = new Set(rule.items.map((i) => productId(i.product)));
        if (rule.fixedPackagePrice != null && rule.fixedPackagePrice > 0) {
            const packageLines = result.filter((l) => ruleProductIds.has(l.productId));
            const currentTotal = packageLines.reduce((s, l) => s + l.unitPrice * l.quantity, 0);
            if (currentTotal > 0) {
                for (const line of packageLines) {
                    const share = (line.unitPrice * line.quantity) / currentTotal;
                    const newLineTotal = Math.round(rule.fixedPackagePrice * share);
                    line.unitPrice = line.quantity > 0 ? Math.round(newLineTotal / line.quantity) : line.unitPrice;
                }
            }
        }
        else if (rule.discountPercent && rule.discountPercent > 0) {
            for (const line of result) {
                if (ruleProductIds.has(line.productId)) {
                    line.unitPrice = applyDiscount(line.unitPrice, rule.discountPercent);
                }
            }
        }
    }
    return result;
}
function collectPackageRules(customer, festival) {
    const rules = [];
    if ((festival?.pricingModel === sales_plan_schema_1.PricingModel.PACKAGE || festival?.pricingModel === 'package') &&
        festival.packageRules?.length) {
        rules.push(...festival.packageRules);
    }
    const plan = customer?.salesPlan &&
        typeof customer.salesPlan === 'object' &&
        'pricingModel' in customer.salesPlan
        ? customer.salesPlan
        : null;
    if ((plan?.pricingModel === sales_plan_schema_1.PricingModel.PACKAGE || plan?.pricingModel === 'package') &&
        plan.packageRules?.length) {
        rules.push(...plan.packageRules);
    }
    return rules;
}
//# sourceMappingURL=pricing.util.js.map