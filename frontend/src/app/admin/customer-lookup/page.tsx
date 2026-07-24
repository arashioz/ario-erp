'use client';

import { Suspense } from 'react';
import { CustomerLookup } from '@/components/shared/CustomerLookup';

export default function AdminCustomerLookupPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">جستجوی مشتری با شماره</h1>
        <p className="text-sm text-gray-500 mt-1">
          نام، آدرس، لیست فاکتورهای فروش و سفارش‌های مرتبط با شماره موبایل
        </p>
      </div>
      <Suspense fallback={<p className="text-sm text-gray-400">در حال بارگذاری…</p>}>
        <CustomerLookup />
      </Suspense>
    </div>
  );
}
