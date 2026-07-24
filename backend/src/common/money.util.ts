/** گرد کردن به نزدیک‌ترین ۱٬۰۰۰ تومان (استاندارد فروش/خرید) */
export function roundTo1000(n: number): number {
  return Math.round(n / 1000) * 1000;
}
