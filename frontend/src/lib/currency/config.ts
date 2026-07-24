/**
 * Future-ready currency / market scaffolding.
 * Phase 1: structure only.
 */
export type CurrencyCode = "IRR" | "USD" | "EUR" | "AED" | "TRY";
export type CountryCode = "IR" | "AE" | "TR" | "IQ" | "AF";

export const currencies: Record<
  CurrencyCode,
  { symbol: string; name: string; decimals: number }
> = {
  IRR: { symbol: "تومان", name: "Iranian Toman", decimals: 0 },
  USD: { symbol: "$", name: "US Dollar", decimals: 2 },
  EUR: { symbol: "€", name: "Euro", decimals: 2 },
  AED: { symbol: "د.إ", name: "UAE Dirham", decimals: 2 },
  TRY: { symbol: "₺", name: "Turkish Lira", decimals: 2 },
};

export const markets: Record<
  CountryCode,
  { name: string; defaultCurrency: CurrencyCode; defaultLocale: string }
> = {
  IR: { name: "Iran", defaultCurrency: "IRR", defaultLocale: "fa" },
  AE: { name: "UAE", defaultCurrency: "AED", defaultLocale: "ar" },
  TR: { name: "Turkey", defaultCurrency: "TRY", defaultLocale: "tr" },
  IQ: { name: "Iraq", defaultCurrency: "USD", defaultLocale: "ar" },
  AF: { name: "Afghanistan", defaultCurrency: "USD", defaultLocale: "fa" },
};

export const defaultCurrency: CurrencyCode = "IRR";
export const defaultCountry: CountryCode = "IR";

/** Demo formatter — always IRR/Toman for Phase 1 */
export function formatPrice(amount: number, currency: CurrencyCode = defaultCurrency) {
  const meta = currencies[currency];
  const formatted = new Intl.NumberFormat("fa-IR", {
    maximumFractionDigits: meta.decimals,
  }).format(amount);
  return currency === "IRR" ? `${formatted} ${meta.symbol}` : `${meta.symbol}${formatted}`;
}
