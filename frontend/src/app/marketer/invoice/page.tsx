'use client';

import { Suspense } from 'react';
import MarketerInvoiceInner from './InvoiceInner';

export default function MarketerInvoiceMapPage() {
  return (
    <Suspense fallback={<p className="text-sm text-gray-400 p-4">بارگذاری…</p>}>
      <MarketerInvoiceInner />
    </Suspense>
  );
}
