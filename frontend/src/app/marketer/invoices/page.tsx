'use client';

import { formatPersianDate } from '@/lib/persian-date';

import { useEffect, useMemo, useState } from 'react';
import { useMarketerAuth } from '@/context/MarketerAuthContext';
import Link from 'next/link';

type Inv = {
  _id: string;
  invoiceNumber: string;
  date: string;
  totalAmount: number;
  saleType: string;
  customer?: { name?: string; phone?: string };
};

export default function MarketerInvoicesPage() {
  const { marketer } = useMarketerAuth();
  const [invoices, setInvoices] = useState<Inv[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!marketer?._id) return;
    (async () => {
      try {
        const res = await fetch(`/api/sales-invoices?marketer=${marketer._id}`);
        const data = await res.json();
        setInvoices(Array.isArray(data) ? data : []);
      } finally {
        setLoading(false);
      }
    })();
  }, [marketer?._id]);

  const byDay = useMemo(() => {
    const map = new Map<string, Inv[]>();
    for (const inv of invoices) {
      const key = formatPersianDate(inv.date);
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(inv);
    }
    return Array.from(map.entries());
  }, [invoices]);

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-end gap-3">
        <div>
          <h1 className="text-2xl font-bold">فاکتورهای من</h1>
          <p className="text-sm text-gray-500 mt-1">گروه‌بندی بر اساس روز</p>
        </div>
        <Link href="/marketer/invoice" className="btn btn-primary text-sm">
          فاکتور جدید
        </Link>
      </div>

      {loading ? (
        <p className="text-sm text-gray-400">…</p>
      ) : byDay.length === 0 ? (
        <div className="card p-10 text-center text-gray-400">هنوز فاکتوری ثبت نکرده‌اید</div>
      ) : (
        <div className="space-y-6">
          {byDay.map(([day, list]) => {
            const sum = list.reduce((s, i) => s + (i.totalAmount || 0), 0);
            return (
              <div key={day} className="space-y-2">
                <div className="flex justify-between items-center">
                  <h2 className="font-bold text-gray-800">{day}</h2>
                  <span className="text-sm text-amber-800 font-semibold">
                    {sum.toLocaleString('fa-IR')} تومان · {list.length} فاکتور
                  </span>
                </div>
                <div className="card divide-y">
                  {list.map((inv) => (
                    <div key={inv._id} className="px-4 py-3 flex justify-between gap-3 text-sm">
                      <div>
                        <p className="font-mono text-xs">{inv.invoiceNumber}</p>
                        <p className="font-medium">{inv.customer?.name || '—'}</p>
                        <p className="text-xs text-gray-400" dir="ltr">
                          {inv.customer?.phone}
                        </p>
                      </div>
                      <div className="text-left">
                        <p className="font-bold">{inv.totalAmount.toLocaleString('fa-IR')}</p>
                        <p className="text-[11px] text-gray-400">{inv.saleType}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
