/**
 * Future-ready locale scaffolding.
 * Phase 1: structure only — do not wire full i18n yet.
 */
export type LocaleCode = "fa" | "en" | "ar" | "tr";
export type TextDirection = "rtl" | "ltr";

export const locales: Record<
  LocaleCode,
  { name: string; nativeName: string; dir: TextDirection; default?: boolean }
> = {
  fa: { name: "Persian", nativeName: "فارسی", dir: "rtl", default: true },
  en: { name: "English", nativeName: "English", dir: "ltr" },
  ar: { name: "Arabic", nativeName: "العربية", dir: "rtl" },
  tr: { name: "Turkish", nativeName: "Türkçe", dir: "ltr" },
};

export const defaultLocale: LocaleCode = "fa";

export function getDirection(locale: LocaleCode = defaultLocale): TextDirection {
  return locales[locale].dir;
}
