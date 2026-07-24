'use client';

import { CustomerLookup } from '@/components/shared/CustomerLookup';

export default function MarketerCustomersPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">جستجوی مشتری</h1>
        <p className="text-sm text-gray-500 mt-1">شماره موبایل را بزنید تا نام، آدرس و فاکتورها نمایش داده شود</p>
      </div>
      <CustomerLookup />
    </div>
  );
}
