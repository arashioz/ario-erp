'use client';

import { formatPersianDate } from '@/lib/persian-date';

import { useCallback, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAutoPhoneSearch, normalizePhone } from '@/hooks/useAutoPhoneSearch';

export type CustomerLookupResult = {
  customer: {
    _id: string;
    name: string;
    phone: string;
    address?: string;
    customerType?: string;
    discountPercent?: number;
  } | null;
  invoices: Array<{
    _id: string;
    invoiceNumber: string;
    date: string;
    totalAmount: number;
    paymentMethod?: string;
    paymentStatus?: string;
    paymentDueDate?: string;
    saleType?: string;
  }>;
  orders: Array<{
    _id: string;
    orderNumber: string;
    createdAt?: string;
    totalAmount: number;
    status?: string;
    city?: string;
    address?: string;
    paymentStatus?: string;
  }>;
  summary: { invoiceCount: number; totalAmount: number };
};

type Props = {
  title?: string;
  className?: string;
};

export function CustomerLookup({ title = 'جستجوی مشتری با شماره', className = '' }: Props) {
  const searchParams = useSearchParams();
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<CustomerLookupResult | null>(null);

  const search = useCallback(async (override?: string) => {
    const p = normalizePhone(override ?? phone);
    if (!p) {
      setError('شماره موبایل را وارد کنید');
      return;
    }
    setPhone(p);
    setLoading(true);
    setError('');
    setData(null);
    try {
      const res = await fetch(`/api/stats/customer/${encodeURIComponent(p)}`);
      if (!res.ok) throw new Error('یافت نشد');
      const json = (await res.json()) as CustomerLookupResult;
      setData(json);
      if (!json.customer && (!json.invoices || json.invoices.length === 0) && (!json.orders || json.orders.length === 0)) {
        setError('مشتری یا فاکتوری با این شماره پیدا نشد');
      }
    } catch {
      setError('خطا در جستجو');
    } finally {
      setLoading(false);
    }
  }, [phone]);

  useAutoPhoneSearch(phone, (p) => search(p));

  useEffect(() => {
    const fromQuery = searchParams?.get('phone');
    const fromSession =
      typeof window !== 'undefined' ? sessionStorage.getItem('lookup_phone') : null;
    const initial = fromQuery || fromSession;
    if (initial) {
      sessionStorage.removeItem('lookup_phone');
      setPhone(normalizePhone(initial));
      search(initial);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="card p-4 md:p-5">
        <h3 className="font-bold text-gray-800 mb-3">{title}</h3>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            className="form-input flex-1"
            dir="ltr"
            placeholder="09xxxxxxxxx"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && search()}
          />
          <button type="button" className="btn btn-primary" onClick={() => search()} disabled={loading}>
            {loading ? 'در حال جستجو…' : 'جستجو'}
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-1">با تایپ شماره، خودکار جستجو می‌شود</p>
        {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
      </div>

      {data?.customer && (
        <div className="card p-4 md:p-5">
          <h4 className="font-bold text-gray-800 mb-3">اطلاعات مشتری</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-gray-500">نام: </span>
              <span className="font-semibold">{data.customer.name}</span>
            </div>
            <div>
              <span className="text-gray-500">شماره: </span>
              <span className="font-mono" dir="ltr">
                {data.customer.phone}
              </span>
            </div>
            <div className="sm:col-span-2">
              <span className="text-gray-500">آدرس: </span>
              <span>{data.customer.address || '—'}</span>
            </div>
            {data.customer.customerType && (
              <div>
                <span className="text-gray-500">نوع: </span>
                <span>{data.customer.customerType === 'wholesale' ? 'عمده' : 'خرده‌فروشی'}</span>
              </div>
            )}
            {typeof data.customer.discountPercent === 'number' && data.customer.discountPercent > 0 && (
              <div>
                <span className="text-gray-500">تخفیف: </span>
                <span>{data.customer.discountPercent}٪</span>
              </div>
            )}
          </div>
          <div className="mt-3 flex gap-4 text-xs text-gray-500">
            <span>{data.summary.invoiceCount} فاکتور</span>
            <span>جمع: {data.summary.totalAmount.toLocaleString('fa-IR')} تومان</span>
          </div>
        </div>
      )}

      {data && data.invoices.length > 0 && (
        <div className="card overflow-hidden">
          <div className="card-header px-4 py-3 font-bold text-sm">فاکتورهای فروش</div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="px-3 py-2 text-right">شماره</th>
                  <th className="px-3 py-2 text-right">تاریخ</th>
                  <th className="px-3 py-2 text-right">مبلغ</th>
                  <th className="px-3 py-2 text-right">پرداخت</th>
                  <th className="px-3 py-2 text-right">سررسید</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {data.invoices.map((inv) => (
                  <tr key={inv._id}>
                    <td className="px-3 py-2 font-mono text-xs">{inv.invoiceNumber}</td>
                    <td className="px-3 py-2">{formatPersianDate(inv.date)}</td>
                    <td className="px-3 py-2 font-semibold">
                      {inv.totalAmount.toLocaleString('fa-IR')}
                    </td>
                    <td className="px-3 py-2">
                      {inv.paymentMethod === 'credit'
                        ? 'نسیه'
                        : inv.paymentStatus === 'paid'
                          ? 'پرداخت‌شده'
                          : inv.paymentMethod || inv.paymentStatus || '—'}
                    </td>
                    <td className="px-3 py-2">
                      {inv.paymentDueDate
                        ? formatPersianDate(inv.paymentDueDate)
                        : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {data && data.orders.length > 0 && (
        <div className="card overflow-hidden">
          <div className="card-header px-4 py-3 font-bold text-sm">سفارش‌ها</div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="px-3 py-2 text-right">شماره</th>
                  <th className="px-3 py-2 text-right">شهر / آدرس</th>
                  <th className="px-3 py-2 text-right">مبلغ</th>
                  <th className="px-3 py-2 text-right">وضعیت</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {data.orders.map((o) => (
                  <tr key={o._id}>
                    <td className="px-3 py-2 font-mono text-xs">{o.orderNumber}</td>
                    <td className="px-3 py-2">
                      <p>{o.city || '—'}</p>
                      {o.address && <p className="text-xs text-gray-400 truncate max-w-[180px]">{o.address}</p>}
                    </td>
                    <td className="px-3 py-2 font-semibold">
                      {(o.totalAmount || 0).toLocaleString('fa-IR')}
                    </td>
                    <td className="px-3 py-2 text-xs">{o.status || o.paymentStatus || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
