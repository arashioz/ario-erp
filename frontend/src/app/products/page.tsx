import { Suspense } from 'react';
import MarketingShell from '@/components/layout/MarketingShell';
import { ProductsCatalog } from '@/components/products/ProductsCatalog';

export const metadata = {
  title: 'محصولات | آریو قند',
  description: 'کاتالوگ عمده قند و شکر آریو',
};

export default function ProductsPage() {
  return (
    <MarketingShell>
      <Suspense fallback={<div className="py-24 text-center text-[var(--muted)]">در حال بارگذاری…</div>}>
        <ProductsCatalog />
      </Suspense>
    </MarketingShell>
  );
}
