'use client';

import Link from 'next/link';
import { PriceCatalog } from '@/components/shared/PriceCatalog';

export default function AdminCatalogPage() {
  return (
    <PriceCatalog
      backHref="/admin/products"
      backLabel="بازگشت به محصولات"
      subtitle="قیمت بسته‌ای: عمده · سوپرمارکت · تکی — زیر هر کدام هر کیلو"
    />
  );
}
