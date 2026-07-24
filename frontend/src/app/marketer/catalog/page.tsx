'use client';

import { PriceCatalog } from '@/components/shared/PriceCatalog';

export default function MarketerCatalogPage() {
  return (
    <PriceCatalog
      backHref="/marketer/invoice"
      backLabel="ثبت فاکتور روی نقشه"
      subtitle="قیمت بسته‌ای و زیر آن هر کیلو — عمده · سوپرمارکت · تکی"
      invoiceHrefFor={(id) => `/marketer/invoice?product=${id}`}
    />
  );
}
