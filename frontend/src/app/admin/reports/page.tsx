'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { formatPrice } from '@/lib/currency/config';
import { PersianDateInput } from '@/components/ui/PersianDateInput';

type Accounting = {
  revenue: number;
  cost: number;
  profit: number;
  profitPercent: number;
  invoiceCount: number;
  quantity: number;
  byDay: Array<{ _id: string; revenue: number; profit: number; count: number }>;
  byType: Array<{
    saleType: string;
    revenue: number;
    profit: number;
    count: number;
    profitPercent: number;
  }>;
};

type MarketerStats = {
  monthlySales: number;
  yearlySales: number;
  marketers: Array<{
    name?: string;
    phone?: string;
    totalSales: number;
    invoiceCount: number;
    monthlySales: number;
  }>;
};

type DashExtra = {
  topProducts?: Array<{ name: string; sold: number; revenue: number }>;
  topCustomers?: Array<{ name: string; orders: number; total: number }>;
  lowStockProducts?: Array<{ name: string; stock: number; minStock: number }>;
};

type TonnageBucket = {
  kg: number;
  tons: number;
  revenue: number;
  invoiceCount: number;
};

type Tonnage = {
  day: TonnageBucket;
  month: TonnageBucket;
  year: TonnageBucket;
  allTime: TonnageBucket;
  range: TonnageBucket & { from: string; to: string };
  byProduct: Array<{
    productId: string;
    productName: string;
    kg: number;
    tons: number;
    revenue: number;
    packageCount: number;
    lineCount: number;
  }>;
  byDay: Array<{ date: string; kg: number; tons: number; revenue: number; invoiceCount: number }>;
  byMonth: Array<{ month: string; kg: number; tons: number; revenue: number; invoiceCount: number }>;
};

const TYPE_LABEL: Record<string, string> = {
  wholesale: 'عمده',
  retail: 'خرد',
  supermarket: 'سوپرمارکت',
};

function monthRange() {
  const now = new Date();
  const from = new Date(now.getFullYear(), now.getMonth(), 1);
  return {
    from: from.toISOString().slice(0, 10),
    to: now.toISOString().slice(0, 10),
  };
}

export default function AdminReportsPage() {
  const initial = monthRange();
  const [from, setFrom] = useState(initial.from);
  const [to, setTo] = useState(initial.to);
  const [data, setData] = useState<Accounting | null>(null);
  const [marketers, setMarketers] = useState<MarketerStats | null>(null);
  const [dash, setDash] = useState<DashExtra | null>(null);
  const [tonnage, setTonnage] = useState<Tonnage | null>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({ from, to });
      const [aRes, mRes, dRes, tRes] = await Promise.all([
        fetch(`/api/stats/accounting?${qs}`),
        fetch('/api/stats/marketers'),
        fetch('/api/stats/dashboard'),
        fetch(`/api/stats/tonnage?${qs}`),
      ]);
      if (aRes.ok) setData(await aRes.json());
      else setData(null);
      if (mRes.ok) setMarketers(await mRes.json());
      if (dRes.ok) setDash(await dRes.json());
      if (tRes.ok) setTonnage(await tRes.json());
      else setTonnage(null);
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const maxDay = Math.max(
    1,
    ...(Array.isArray(data?.byDay) && data.byDay.length > 0
      ? data.byDay.map((d) => Number(d.revenue) || 0)
      : [1]),
  );

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">گزارش‌ها</h1>
          <p className="text-sm text-[var(--muted)] mt-1">
            داده‌های واقعی از فاکتور فروش، خرید و بازاریاب‌ها
          </p>
        </div>
        <div className="flex flex-wrap items-end gap-2">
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
          <Link href="/admin/accounting" className="btn btn-secondary">
            حسابداری کامل
          </Link>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
        <h2 className="font-semibold">فروش تناژی</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {(
            [
              { key: 'range', label: 'بازه انتخابی' },
              { key: 'month', label: 'این ماه' },
              { key: 'year', label: 'امسال' },
              { key: 'allTime', label: 'کل دوره' },
            ] as const
          ).map((p) => {
            const b = tonnage?.[p.key];
            return (
              <div
                key={p.key}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4"
              >
                <p className="text-sm text-[var(--muted)]">{p.label}</p>
                <p className="text-2xl font-bold mt-1 tabular-nums">
                  {(b?.tons ?? 0).toLocaleString('fa-IR')} <span className="text-base font-medium">تن</span>
                </p>
                <p className="text-xs text-[var(--muted)] mt-1">
                  {(b?.kg ?? 0).toLocaleString('fa-IR')} کیلو ·{' '}
                  {(b?.invoiceCount ?? 0).toLocaleString('fa-IR')} فاکتور
                </p>
                <p className="text-sm font-semibold mt-2">{formatPrice(b?.revenue ?? 0)}</p>
              </div>
            );
          })}
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          {(
            [
              { key: 'day', label: 'امروز' },
              { key: 'month', label: 'این ماه' },
              { key: 'year', label: 'امسال' },
            ] as const
          ).map((p) => {
            const b = tonnage?.[p.key];
            return (
              <div
                key={p.key}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4"
              >
                <p className="text-sm text-[var(--muted)]">{p.label}</p>
                <p className="text-2xl font-bold mt-1 tabular-nums">
                  {(b?.tons ?? 0).toLocaleString('fa-IR')} <span className="text-base font-medium">تن</span>
                </p>
                <p className="text-xs text-[var(--muted)] mt-1">
                  {(b?.kg ?? 0).toLocaleString('fa-IR')} کیلو ·{' '}
                  {(b?.invoiceCount ?? 0).toLocaleString('fa-IR')} فاکتور
                </p>
                <p className="text-sm font-semibold mt-2">{formatPrice(b?.revenue ?? 0)}</p>
              </div>
            );
          })}
        </div>
        <div>
          <h3 className="text-sm font-medium mb-2">تناژ هر محصول (بازه انتخابی)</h3>
          <ul className="space-y-1 max-h-56 overflow-y-auto text-sm">
            {(tonnage?.byProduct || []).map((p) => (
              <li key={p.productId} className="flex justify-between gap-2 py-1 border-b border-[var(--border)]">
                <span className="truncate">{p.productName}</span>
                <span className="shrink-0">
                  {p.tons.toLocaleString('fa-IR')} تن
                  <span className="text-[var(--muted)] text-xs mr-2">
                    ({p.kg.toLocaleString('fa-IR')} kg)
                  </span>
                </span>
              </li>
            ))}
            {!tonnage?.byProduct?.length && (
              <li className="text-[var(--muted)]">برای این بازه داده محصولی ثبت نشده</li>
            )}
          </ul>
        </div>
        <div className="grid lg:grid-cols-2 gap-4">
          <div>
            <h3 className="text-sm font-medium mb-2">روزهای این ماه</h3>
            <ul className="space-y-1 max-h-48 overflow-y-auto text-sm">
              {(tonnage?.byDay || []).map((d) => (
                <li key={d.date} className="flex justify-between gap-2 py-1 border-b border-[var(--border)]">
                  <span dir="ltr">{d.date}</span>
                  <span>
                    {d.tons.toLocaleString('fa-IR')} تن
                    <span className="text-[var(--muted)] text-xs mr-2">
                      ({d.kg.toLocaleString('fa-IR')} kg)
                    </span>
                  </span>
                </li>
              ))}
              {!tonnage?.byDay?.length && (
                <li className="text-[var(--muted)]">فروشی ثبت نشده</li>
              )}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium mb-2">ماه‌های امسال</h3>
            <ul className="space-y-1 max-h-48 overflow-y-auto text-sm">
              {(tonnage?.byMonth || []).map((d) => (
                <li key={d.month} className="flex justify-between gap-2 py-1 border-b border-[var(--border)]">
                  <span dir="ltr">{d.month}</span>
                  <span>
                    {d.tons.toLocaleString('fa-IR')} تن
                    <span className="text-[var(--muted)] text-xs mr-2">
                      ({d.kg.toLocaleString('fa-IR')} kg)
                    </span>
                  </span>
                </li>
              ))}
              {!tonnage?.byMonth?.length && (
                <li className="text-[var(--muted)]">فروشی ثبت نشده</li>
              )}
            </ul>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'درآمد', value: data?.revenue },
          { label: 'بهای تمام‌شده', value: data?.cost },
          { label: 'سود', value: data?.profit },
          { label: 'حاشیه سود', value: data?.profitPercent, suffix: '٪' },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <p className="text-sm text-[var(--muted)]">{s.label}</p>
            <p className="text-2xl font-semibold mt-2">
              {data
                ? `${Number(s.value || 0).toLocaleString('fa-IR')}${s.suffix || ''}`
                : '…'}
            </p>
          </div>
        ))}
      </div>

      <p className="text-sm text-[var(--muted)]">
        {data?.invoiceCount?.toLocaleString('fa-IR') ?? '—'} فاکتور ·{' '}
        {(data?.quantity || 0).toLocaleString('fa-IR')} واحد فروخته‌شده
      </p>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="font-semibold mb-4">فروش روزانه</h2>
          {!data?.byDay?.length && (
            <p className="text-sm text-[var(--muted)]">در این بازه فروشی نیست</p>
          )}
          <ul className="space-y-2 max-h-72 overflow-y-auto">
            {(data?.byDay || []).map((d) => (
              <li key={d._id}>
                <div className="flex justify-between text-sm mb-1">
                  <span dir="ltr">{d._id}</span>
                  <span>
                    {formatPrice(d.revenue)} · {d.count} فاکتور
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-[var(--surface-2)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--accent)] rounded-full"
                    style={{ width: `${Math.round((d.revenue / maxDay) * 100)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="font-semibold mb-4">تفکیک نوع فروش</h2>
          <ul className="space-y-3">
            {(data?.byType || []).map((t) => (
              <li
                key={t.saleType}
                className="flex justify-between gap-3 rounded-xl border border-[var(--border)] px-3 py-2.5"
              >
                <div>
                  <p className="font-medium">{TYPE_LABEL[t.saleType] || t.saleType}</p>
                  <p className="text-xs text-[var(--muted)]">{t.count} فاکتور</p>
                </div>
                <div className="text-left text-sm">
                  <p>{formatPrice(t.revenue)}</p>
                  <p className="text-xs text-emerald-700">
                    سود {formatPrice(t.profit)} ({t.profitPercent}٪)
                  </p>
                </div>
              </li>
            ))}
            {!data?.byType?.length && (
              <p className="text-sm text-[var(--muted)]">داده‌ای نیست</p>
            )}
          </ul>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="font-semibold mb-3">عملکرد بازاریاب‌ها</h2>
          <p className="text-xs text-[var(--muted)] mb-3">
            فروش ماه: {formatPrice(marketers?.monthlySales ?? 0)}
          </p>
          <ul className="space-y-2">
            {(marketers?.marketers || []).slice(0, 8).map((m, i) => (
              <li key={m.phone || i} className="flex justify-between text-sm gap-2">
                <span className="truncate">{m.name || '—'}</span>
                <span className="shrink-0 tabular-nums">{formatPrice(m.monthlySales || m.totalSales)}</span>
              </li>
            ))}
            {!marketers?.marketers?.length && (
              <p className="text-sm text-[var(--muted)]">فروش با بازاریاب ثبت نشده</p>
            )}
          </ul>
          <Link href="/admin/marketers" className="text-xs text-[var(--accent)] mt-3 inline-block">
            مدیریت بازاریاب‌ها
          </Link>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="font-semibold mb-3">محصولات پرفروش ماه</h2>
          <ul className="space-y-2">
            {(dash?.topProducts || []).map((p) => (
              <li key={p.name} className="text-sm flex justify-between gap-2">
                <span className="truncate">{p.name}</span>
                <span className="shrink-0 text-[var(--muted)]">
                  {p.sold.toLocaleString('fa-IR')} · {formatPrice(p.revenue)}
                </span>
              </li>
            ))}
            {!dash?.topProducts?.length && (
              <p className="text-sm text-[var(--muted)]">—</p>
            )}
          </ul>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="font-semibold mb-3">هشدار موجودی</h2>
          <ul className="space-y-2">
            {(dash?.lowStockProducts || []).map((p) => (
              <li key={p.name} className="text-sm">
                {p.name}{' '}
                <span className="text-[var(--muted)]">
                  ({p.stock}/{p.minStock})
                </span>
              </li>
            ))}
            {!dash?.lowStockProducts?.length && (
              <p className="text-sm text-[var(--muted)]">موجودی کافی است</p>
            )}
          </ul>
          <Link
            href="/admin/purchase-invoices"
            className="text-xs text-[var(--accent)] mt-3 inline-block"
          >
            ثبت خرید برای افزایش موجودی
          </Link>
        </div>
      </div>
    </div>
  );
}
