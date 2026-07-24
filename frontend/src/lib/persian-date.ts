import * as jalaali from 'jalaali-js';

const MONTHS = [
  'فروردین',
  'اردیبهشت',
  'خرداد',
  'تیر',
  'مرداد',
  'شهریور',
  'مهر',
  'آبان',
  'آذر',
  'دی',
  'بهمن',
  'اسفند',
];

/** عدد فارسی بدون جداکننده هزارگان (جلوگیری از ۱٬۴۰۵ برای سال) */
export function faNum(n: number): string {
  return Math.trunc(n).toLocaleString('fa-IR', { useGrouping: false });
}

/** پارس امن تاریخ از ISO / Date / YYYY-MM-DD */
export function toLocalParts(value?: string | Date | null): {
  gy: number;
  gm: number;
  gd: number;
} | null {
  if (value == null || value === '') return null;
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [gy, gm, gd] = value.split('-').map(Number);
    if (!gy || !gm || !gd) return null;
    return { gy, gm, gd };
  }
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return { gy: d.getFullYear(), gm: d.getMonth() + 1, gd: d.getDate() };
}

export function toJalaaliParts(value?: string | Date | null) {
  const g = toLocalParts(value);
  if (!g) return null;
  return jalaali.toJalaali(g.gy, g.gm, g.gd);
}

/** نمایش شمسی دقیق: ۱۹ تیر ۱۴۰۵ (بدون کاما در سال) */
export function formatPersianDate(value?: string | Date | null): string {
  const j = toJalaaliParts(value);
  if (!j) return '—';
  return `${faNum(j.jd)} ${MONTHS[j.jm - 1]} ${faNum(j.jy)}`;
}

/** نمایش عددی کوتاه: ۱۴۰۵/۴/۱۹ */
export function formatPersianDateShort(value?: string | Date | null): string {
  const j = toJalaaliParts(value);
  if (!j) return '—';
  return `${faNum(j.jy)}/${faNum(j.jm)}/${faNum(j.jd)}`;
}

export function jalaaliToIso(jy: number, jm: number, jd: number): string {
  const g = jalaali.toGregorian(jy, jm, jd);
  const mm = String(g.gm).padStart(2, '0');
  const dd = String(g.gd).padStart(2, '0');
  return `${g.gy}-${mm}-${dd}`;
}

export { MONTHS };
