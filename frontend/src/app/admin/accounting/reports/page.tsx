'use client';

import { useEffect, useState } from 'react';
import { AccountingNav } from '@/components/admin/AccountingNav';
import { PersianDateInput } from '@/components/ui/PersianDateInput';
import { formatPrice } from '@/lib/currency/config';

export default function AccountingReportsPage() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      if (from) qs.set('from', from);
      if (to) qs.set('to', to);
      const res = await fetch(`/api/accounting/reports?${qs}`);
      setData(await res.json());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const printPage = () => window.print();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">گزارش‌های مالی</h1>
        </div>
        <button type="button" className="btn btn-secondary" onClick={printPage}>
          چاپ / PDF
        </button>
      </div>
      <AccountingNav />
      <div className="flex flex-wrap gap-2 items-end">
        <div>
          <label className="form-label">از</label>
          <PersianDateInput value={from} onChange={setFrom} />
        </div>
        <div>
          <label className="form-label">تا</label>
          <PersianDateInput value={to} onChange={setTo} />
        </div>
        <button type="button" className="btn btn-primary" onClick={load} disabled={loading}>
          {loading ? '…' : 'اعمال'}
        </button>
      </div>

      {data && (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              ['فروش', data.salesRevenue],
              ['سود فروش', data.salesProfit],
              ['هزینه‌ها', data.expenses],
              ['سود خالص', data.netProfit],
              ['سایر درآمد', data.otherIncome],
              ['جریان نقدی تقریبی', data.cashFlow],
            ].map(([l, v]) => (
              <div key={String(l)} className="card p-4">
                <p className="text-xs text-gray-500">{l}</p>
                <p className="text-lg font-bold mt-1">{formatPrice(Number(v) || 0)}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-4">
            <div className="card p-4">
              <h3 className="font-bold mb-3">فروش روزانه</h3>
              <ul className="space-y-1 text-sm max-h-64 overflow-y-auto">
                {(data.salesByDay || []).map((d: any) => (
                  <li key={d._id} className="flex justify-between">
                    <span dir="ltr">{d._id}</span>
                    <span>
                      {formatPrice(d.revenue)} · {d.count} فاکتور
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-4">
              <h3 className="font-bold mb-3">هزینه به تفکیک</h3>
              <ul className="space-y-1 text-sm">
                {(data.expensesByCategory || []).map((d: any) => (
                  <li key={d._id} className="flex justify-between">
                    <span>{d._id}</span>
                    <span>{formatPrice(d.total)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-4">
              <h3 className="font-bold mb-3">بهترین مشتریان</h3>
              <ul className="space-y-1 text-sm">
                {(data.topCustomers || []).map((c: any, i: number) => (
                  <li key={i} className="flex justify-between gap-2">
                    <span className="truncate">{c.name || '—'}</span>
                    <span className="shrink-0">{formatPrice(c.total)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-4">
              <h3 className="font-bold mb-3">فاکتورهای باز (مطالبات)</h3>
              <ul className="space-y-1 text-sm max-h-64 overflow-y-auto">
                {(data.outstandingInvoices || []).map((inv: any) => (
                  <li key={inv._id} className="flex justify-between gap-2">
                    <span className="truncate">
                      {inv.invoiceNumber} · {inv.customer?.name}
                    </span>
                    <span className="shrink-0">{formatPrice(inv.totalAmount)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
