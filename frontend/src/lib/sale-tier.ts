/**
 * قوانین وزن فروش (هم‌راستا با سفارش فروشگاهی):
 * خرد < ۱ تن · عمده ≥ ۲ تن · بین ۱–۲ تن ناحیه مرزی
 */
export const RETAIL_MAX_KG = 1000;
export const WHOLESALE_MIN_KG = 2000;

export type SaleType = 'wholesale' | 'retail' | 'supermarket';

export type TierSuggestion = {
  /** وضعیت محاسبه */
  band: 'retail' | 'wholesale' | 'borderline' | 'unknown';
  /** نوع قیمت پیشنهادی برای فاکتور */
  recommended: SaleType;
  /** برچسب کوتاه برای مشتری */
  customerLabel: string;
  /** توضیح کامل */
  detail: string;
  totalKg: number;
  totalPackages: number;
};

export function suggestSaleTier(totalKg: number, totalPackages: number): TierSuggestion {
  const kg = Number(totalKg) || 0;
  const pkgs = Number(totalPackages) || 0;

  if (kg > 0) {
    if (kg < RETAIL_MAX_KG) {
      return {
        band: 'retail',
        recommended: 'retail',
        customerLabel: 'خرد (تکی)',
        detail: `وزن حدود ${Math.round(kg).toLocaleString('fa-IR')} کیلو — کمتر از ۱ تن؛ قیمت خرد اعمال می‌شود.`,
        totalKg: kg,
        totalPackages: pkgs,
      };
    }
    if (kg >= WHOLESALE_MIN_KG) {
      return {
        band: 'wholesale',
        recommended: 'wholesale',
        customerLabel: 'عمده',
        detail: `وزن حدود ${Math.round(kg).toLocaleString('fa-IR')} کیلو — از ۲ تن به بالا؛ قیمت عمده اعمال می‌شود.`,
        totalKg: kg,
        totalPackages: pkgs,
      };
    }
    return {
      band: 'borderline',
      recommended: 'supermarket',
      customerLabel: 'مرزی (نزدیک عمده)',
      detail: `وزن ${Math.round(kg).toLocaleString('fa-IR')} کیلو بین ۱ تا ۲ تن است. برای عمده حداقل ۲۰۰۰ کیلو و برای خرد زیر ۱۰۰۰ کیلو لازم است. فعلاً قیمت سوپرمارکتی پیشنهاد می‌شود.`,
      totalKg: kg,
      totalPackages: pkgs,
    };
  }

  // بدون وزن بسته: بر اساس تعداد بسته
  if (pkgs <= 0) {
    return {
      band: 'unknown',
      recommended: 'retail',
      customerLabel: '—',
      detail: 'تعداد را وارد کنید تا نوع قیمت مشخص شود.',
      totalKg: 0,
      totalPackages: 0,
    };
  }
  if (pkgs >= 20) {
    return {
      band: 'wholesale',
      recommended: 'wholesale',
      customerLabel: 'عمده',
      detail: `حدود ${pkgs.toLocaleString('fa-IR')} بسته — تعداد بالا؛ قیمت عمده پیشنهاد می‌شود.`,
      totalKg: 0,
      totalPackages: pkgs,
    };
  }
  if (pkgs >= 5) {
    return {
      band: 'borderline',
      recommended: 'supermarket',
      customerLabel: 'سوپرمارکت',
      detail: `حدود ${pkgs.toLocaleString('fa-IR')} بسته — قیمت سوپرمارکتی پیشنهاد می‌شود.`,
      totalKg: 0,
      totalPackages: pkgs,
    };
  }
  return {
    band: 'retail',
    recommended: 'retail',
    customerLabel: 'خرد (تکی)',
    detail: `حدود ${pkgs.toLocaleString('fa-IR')} بسته — تعداد کم؛ قیمت خرد اعمال می‌شود.`,
    totalKg: 0,
    totalPackages: pkgs,
  };
}
