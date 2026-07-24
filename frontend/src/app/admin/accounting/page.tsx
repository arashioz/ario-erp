'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AccountingNav } from '@/components/admin/AccountingNav';
import { formatPrice } from '@/lib/currency/config';

type Dash = {
  cashBalance: number;
  bankBalance: number;
  todaySales: number;
  todaySalesCount: number;
  todayIncome: number;
  todayExpenses: number;
  outstandingReceivables: number;
  outstandingReceivablesCount: number;
  outstandingPayables: number;
  inventoryValue: number;
  cashboxes: Array<{ _id: string; name: string; currentBalance: number }>;
  banks: Array<{ _id: string; name: string; bankName: string; currentBalance: number }>;
};

export default function AccountingDashboardPage() {
  const [data, setData] = useState<Dash | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        await fetch('/api/accounting/seed', { method: 'POST' }).catch(() => null);
        const res = await fetch('/api/accounting/dashboard');
        if (res.ok) setData(await res.json());
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const cards = [
    { label: 'موجودی صندوق', value: data?.cashBalance, href: '/admin/accounting/cashboxes' },
    { label: 'موجودی بانک', value: data?.bankBalance, href: '/admin/accounting/banks' },
    { label: 'فروش امروز', value: data?.todaySales, sub: `${data?.todaySalesCount ?? 0} فاکتور` },
    { label: 'درآمد امروز', value: data?.todayIncome },
    { label: 'هزینه امروز', value: data?.todayExpenses },
    { label: 'مطالبات باز', value: data?.outstandingReceivables, sub: `${data?.outstandingReceivablesCount ?? 0} فاکتور` },
    { label: 'بدهی به تأمین‌کننده', value: data?.outstandingPayables },
    { label: 'ارزش موجودی', value: data?.inventoryValue },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">حسابداری</h1>
        <p className="text-sm text-gray-500 mt-1">
          فاکتور خرید و فروش به‌صورت خودکار در دفتر کل ثبت می‌شود · میانگین موزون موجودی ·
          مطالبات و بدهی تأمین‌کننده
        </p>
      </div>
      <AccountingNav />

      {loading ? (
        <p className="text-sm text-gray-400">بارگذاری…</p>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {cards.map((c) => (
              <div key={c.label} className="card p-4">
                <p className="text-xs text-gray-500">{c.label}</p>
                <p className="text-xl font-bold mt-1 tabular-nums">
                  {formatPrice(c.value ?? 0)}
                </p>
                {c.sub && <p className="text-[11px] text-gray-400 mt-0.5">{c.sub}</p>}
                {c.href && (
                  <Link href={c.href} className="text-xs text-blue-600 mt-2 inline-block">
                    مشاهده
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="card p-4">
              <h3 className="font-bold mb-3">صندوق‌ها</h3>
              <ul className="space-y-2 text-sm">
                {(data?.cashboxes || []).map((c) => (
                  <li key={c._id} className="flex justify-between">
                    <span>{c.name}</span>
                    <span className="font-semibold">{formatPrice(c.currentBalance)}</span>
                  </li>
                ))}
                {!data?.cashboxes?.length && (
                  <li className="text-gray-400">صندوقی نیست — از منوی صندوق بسازید</li>
                )}
              </ul>
            </div>
            <div className="card p-4">
              <h3 className="font-bold mb-3">حساب‌های بانکی</h3>
              <ul className="space-y-2 text-sm">
                {(data?.banks || []).map((b) => (
                  <li key={b._id} className="flex justify-between gap-2">
                    <span>
                      {b.name} <span className="text-gray-400">({b.bankName})</span>
                    </span>
                    <span className="font-semibold shrink-0">{formatPrice(b.currentBalance)}</span>
                  </li>
                ))}
                {!data?.banks?.length && (
                  <li className="text-gray-400">حساب بانکی نیست</li>
                )}
              </ul>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
