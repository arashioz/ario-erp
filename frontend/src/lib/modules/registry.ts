/**
 * Module registry — future ERP / platform capabilities.
 * Phase 1: catalog only. Import when wiring real features.
 */
export type ModuleId =
  | "accounting"
  | "official-invoice"
  | "proforma"
  | "tax"
  | "moodian"
  | "warehouse"
  | "export"
  | "dealer-panel"
  | "crm"
  | "erp"
  | "sms"
  | "ai";

export interface PlatformModule {
  id: ModuleId;
  name: string;
  nameFa: string;
  status: "planned" | "beta" | "active";
  phase: number;
}

export const platformModules: PlatformModule[] = [
  { id: "accounting", name: "Accounting", nameFa: "حسابداری", status: "active", phase: 2 },
  { id: "official-invoice", name: "Official Invoice", nameFa: "فاکتور رسمی", status: "active", phase: 3 },
  { id: "proforma", name: "Proforma", nameFa: "پیش‌فاکتور", status: "active", phase: 3 },
  { id: "tax", name: "Tax / VAT", nameFa: "مالیات ایران", status: "active", phase: 3 },
  { id: "moodian", name: "Moodian", nameFa: "سامانه مودیان", status: "beta", phase: 3 },
  { id: "warehouse", name: "Warehouse", nameFa: "انبار", status: "beta", phase: 2 },
  { id: "export", name: "Export", nameFa: "صادرات", status: "planned", phase: 3 },
  { id: "dealer-panel", name: "Dealer Panel", nameFa: "پنل نمایندگی", status: "planned", phase: 3 },
  { id: "crm", name: "CRM", nameFa: "مدیریت مشتریان", status: "planned", phase: 3 },
  { id: "erp", name: "ERP Core", nameFa: "هسته ERP", status: "planned", phase: 4 },
  { id: "sms", name: "SMS Gateway", nameFa: "پیامک", status: "planned", phase: 2 },
  { id: "ai", name: "AI Insights", nameFa: "هوش مصنوعی", status: "planned", phase: 4 },
];
