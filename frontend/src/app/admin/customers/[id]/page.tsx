'use client';

import { formatPersianDate } from '@/lib/persian-date';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

interface Analytics {
  customer: {
    _id: string;
    name: string;
    phone: string;
    address?: string;
    customerType?: string;
    discountPercent?: number;
    planWholesalePercentage?: number;
    planRetailPercentage?: number;
    notes?: string;
    isActive: boolean;
  };
  summary: {
    totalSales: number;
    totalQuantity: number;
    invoiceCount: number;
    wholesaleSales: number;
    retailSales: number;
    avgOrderValue: number;
    lastOrderDate: string | null;
  };
  topProducts: {
    _id: string;
    productName: string;
    totalQuantity: number;
    totalAmount: number;
    orderCount: number;
  }[];
  invoices: {
    _id: string;
    invoiceNumber: string;
    date: string;
    saleType: string;
    totalAmount: number;
    totalQuantity: number;
    marketer?: { name: string };
    items: { productName: string; quantity: number; unitPrice: number; totalPrice: number }[];
  }[];
  monthlyTrend: { _id: { year: number; month: number }; total: number; count: number }[];
}

const fmt = (n: number) => new Intl.NumberFormat('fa-IR').format(n || 0);

export default function CustomerDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [data, setData] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [plan, setPlan] = useState({
    discountPercent: '0',
    planWholesalePercentage: '',
    planRetailPercentage: '',
    customerType: 'retail',
    notes: '',
  });

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/stats/customer-analytics/${id}`);
      if (!res.ok) throw new Error('fail');
      const json = await res.json();
      setData(json);
      setPlan({
        discountPercent: String(json.customer.discountPercent ?? 0),
        planWholesalePercentage:
          json.customer.planWholesalePercentage != null
            ? String(json.customer.planWholesalePercentage)
            : '',
        planRetailPercentage:
          json.customer.planRetailPercentage != null
            ? String(json.customer.planRetailPercentage)
            : '',
        customerType: json.customer.customerType || 'retail',
        notes: json.customer.notes || '',
      });
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) load();
  }, [id]);

  const savePlan = async () => {
    setSaving(true);
    try {
      const res = await fetch(`/api/customers/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          discountPercent: Number(plan.discountPercent) || 0,
          planWholesalePercentage: plan.planWholesalePercentage
            ? Number(plan.planWholesalePercentage)
            : null,
          planRetailPercentage: plan.planRetailPercentage
            ? Number(plan.planRetailPercentage)
            : null,
          customerType: plan.customerType,
          notes: plan.notes || undefined,
        }),
      });
      if (res.ok) {
        await load();
        alert('پلن فروش ذخیره شد');
      } else {
        const err = await res.json();
        alert(err.message || 'خطا');
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-amber-500 border-t-transparent" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 mb-4">مشتری یافت نشد</p>
        <Link href="/admin/customers" className="btn btn-primary">
          بازگشت
        </Link>
      </div>
    );
  }

  const { customer, summary, topProducts, invoices, monthlyTrend } = data;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <Link href="/admin/customers" className="text-sm text-amber-700 hover:underline mb-2 inline-block">
            ← بازگشت به مشتریان
          </Link>
          <h2 className="text-2xl font-bold text-gray-800">{customer.name}</h2>
          <p className="text-gray-500 text-sm" dir="ltr">
            {customer.phone}
            {customer.address ? ` · ${customer.address}` : ''}
          </p>
        </div>
        <Link href="/admin/sales-invoices" className="btn btn-primary">
          فاکتور جدید
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: 'کل فروش', value: `${fmt(summary.totalSales)} ت` },
          { label: 'تعداد فاکتور', value: fmt(summary.invoiceCount) },
          { label: 'میانگین سفارش', value: `${fmt(summary.avgOrderValue)} ت` },
          { label: 'فروش عمده', value: `${fmt(summary.wholesaleSales)} ت` },
          { label: 'فروش خرد', value: `${fmt(summary.retailSales)} ت` },
          {
            label: 'آخرین خرید',
            value: summary.lastOrderDate
              ? formatPersianDate(summary.lastOrderDate)
              : '—',
          },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
            <p className="text-xs text-gray-400 mb-1">{s.label}</p>
            <p className="font-bold text-gray-800 text-sm">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">بیشترین خریدها</h3>
          {topProducts.length === 0 ? (
            <p className="text-gray-400 text-center py-8">هنوز خریدی ثبت نشده</p>
          ) : (
            <div className="space-y-3">
              {topProducts.map((p, i) => (
                <div key={p._id || i} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                  <div>
                    <p className="font-medium text-gray-800">{p.productName}</p>
                    <p className="text-xs text-gray-400">
                      {fmt(p.totalQuantity)} واحد · {fmt(p.orderCount)} بار
                    </p>
                  </div>
                  <span className="font-bold text-amber-700">{fmt(p.totalAmount)} ت</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-amber-100 p-6 shadow-sm bg-gradient-to-br from-white to-amber-50/40">
          <h3 className="font-bold text-gray-800 mb-2">تخفیف و پلن فروش</h3>
          <p className="text-xs text-gray-500 mb-4">
            قیمت پایه از محصول می‌آید؛ درصد عمده/خرد جداست. تخفیف روی قیمت نهایی اعمال می‌شود.
          </p>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="form-label">نوع مشتری</label>
                <select
                  className="form-input"
                  value={plan.customerType}
                  onChange={(e) => setPlan({ ...plan, customerType: e.target.value })}
                >
                  <option value="retail">خرد</option>
                  <option value="wholesale">عمده</option>
                </select>
              </div>
              <div>
                <label className="form-label">تخفیف (٪)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  className="form-input"
                  value={plan.discountPercent}
                  onChange={(e) => setPlan({ ...plan, discountPercent: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="form-label">درصد پلن عمده</label>
                <input
                  type="number"
                  min={0}
                  className="form-input"
                  placeholder="خالی = درصد محصول"
                  value={plan.planWholesalePercentage}
                  onChange={(e) => setPlan({ ...plan, planWholesalePercentage: e.target.value })}
                />
              </div>
              <div>
                <label className="form-label">درصد پلن خرد</label>
                <input
                  type="number"
                  min={0}
                  className="form-input"
                  placeholder="خالی = درصد محصول"
                  value={plan.planRetailPercentage}
                  onChange={(e) => setPlan({ ...plan, planRetailPercentage: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="form-label">یادداشت</label>
              <textarea
                className="form-input"
                rows={2}
                value={plan.notes}
                onChange={(e) => setPlan({ ...plan, notes: e.target.value })}
              />
            </div>
            <button onClick={savePlan} disabled={saving} className="btn btn-primary w-full">
              {saving ? 'در حال ذخیره...' : 'ذخیره پلن فروش'}
            </button>
          </div>
        </div>
      </div>

      {monthlyTrend.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">روند ماهانه فروش</h3>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {[...monthlyTrend].reverse().map((m) => {
              const max = Math.max(...monthlyTrend.map((x) => x.total), 1);
              const h = Math.max(8, Math.round((m.total / max) * 100));
              return (
                <div key={`${m._id.year}-${m._id.month}`} className="flex flex-col items-center gap-1 min-w-[56px]">
                  <span className="text-[10px] text-gray-500">{fmt(m.total)}</span>
                  <div className="w-8 bg-amber-100 rounded-t-md flex items-end h-24">
                    <div className="w-full bg-amber-500 rounded-t-md" style={{ height: `${h}%` }} />
                  </div>
                  <span className="text-[10px] text-gray-400">
                    {m._id.month}/{String(m._id.year).slice(2)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-bold text-gray-800">تاریخچه فاکتورها / سفارش‌ها</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-gray-50 text-sm text-gray-600">
                <th className="px-4 py-3 text-right">شماره</th>
                <th className="px-4 py-3 text-right">تاریخ</th>
                <th className="px-4 py-3 text-right">نوع</th>
                <th className="px-4 py-3 text-right">محصولات</th>
                <th className="px-4 py-3 text-right">بازاریاب</th>
                <th className="px-4 py-3 text-right">مبلغ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {invoices.map((inv) => (
                <tr key={inv._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-sm">{inv.invoiceNumber}</td>
                  <td className="px-4 py-3 text-sm">
                    {formatPersianDate(inv.date)}
                  </td>
                  <td className="px-4 py-3">
                    <span className="badge badge-info">
                      {inv.saleType === 'wholesale' ? 'عمده' : 'خرد'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-600 max-w-xs">
                    {inv.items?.map((it) => `${it.productName}×${it.quantity}`).join('، ') || '—'}
                  </td>
                  <td className="px-4 py-3 text-sm">{inv.marketer?.name || '—'}</td>
                  <td className="px-4 py-3 font-bold text-amber-700">{fmt(inv.totalAmount)} ت</td>
                </tr>
              ))}
              {invoices.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-gray-400">
                    فاکتوری ثبت نشده
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
