'use client';

import { useEffect, useState } from 'react';
import { PersianDateInput } from '@/components/ui/PersianDateInput';
import { formatPersianDate } from '@/lib/persian-date';

interface Product {
  _id: string;
  name: string;
  stock: number;
}

interface Marketer {
  _id: string;
  name: string;
  phone: string;
}

interface Order {
  _id: string;
  orderNumber: string;
  customerPhone: string;
  customerName?: string;
  type: string;
  status: string;
  totalAmount: number;
  totalQuantity: number;
  createdAt: string;
  city?: string;
  address?: string;
  source?: string;
  paymentStatus?: string;
  paymentDueDate?: string;
  paidAt?: string;
  paymentMethod?: string;
  isConvertedToInvoice?: boolean;
  saleInvoice?: string;
  items: { productName: string; quantity: number; unitPrice: number }[];
}

const STATUS: Record<string, string> = {
  pending: 'در انتظار',
  confirmed: 'تأیید شده',
  preparing: 'آماده‌سازی',
  delivered: 'تحویل شده',
  cancelled: 'لغو',
};

const PAY: Record<string, string> = {
  unpaid: 'پرداخت‌نشده',
  partial: 'نیمه‌پرداخت',
  paid: 'پرداخت‌شده',
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [marketers, setMarketers] = useState<Marketer[]>([]);
  const [payReminders, setPayReminders] = useState<{ upcoming: Order[]; overdue: Order[] }>({
    upcoming: [],
    overdue: [],
  });
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [payModal, setPayModal] = useState<Order | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [filterSource, setFilterSource] = useState('');
  const [search, setSearch] = useState('');
  const [payForm, setPayForm] = useState({
    paymentStatus: 'paid',
    paymentDueDate: '',
    paymentMethod: 'cash',
    paymentNotes: '',
  });
  const [form, setForm] = useState({
    customerPhone: '',
    customerName: '',
    type: 'wholesale' as 'wholesale' | 'retail',
    address: '',
    city: '',
    notes: '',
    marketer: '',
    paymentDueDate: '',
    items: [{ productId: '', quantity: '' }],
  });

  const fetchAll = async () => {
    try {
      const qs = new URLSearchParams();
      if (search) qs.set('search', search);
      if (filterSource) qs.set('source', filterSource);
      const [oRes, pRes, mRes, rRes] = await Promise.all([
        fetch(`/api/orders?${qs}`),
        fetch('/api/products'),
        fetch('/api/marketers'),
        fetch('/api/orders/payment-reminders?days=7'),
      ]);
      const oData = await oRes.json();
      const pData = await pRes.json();
      const mData = await mRes.json();
      const rData = await rRes.json();
      setOrders(Array.isArray(oData) ? oData : []);
      setProducts(Array.isArray(pData) ? pData : []);
      setMarketers(Array.isArray(mData) ? mData : []);
      setPayReminders({ upcoming: rData.upcoming || [], overdue: rData.overdue || [] });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, [search, filterSource]);

  const updateOrder = async (id: string, body: Record<string, unknown>) => {
    await fetch(`/api/orders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    fetchAll();
  };

  const convertToInvoice = async (id: string) => {
    if (!confirm('سفارش به فاکتور فروش تبدیل شود و از انبار کسر گردد؟')) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/orders/${id}/convert-to-invoice`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        alert(data.message || 'خطا');
        return;
      }
      alert(`فاکتور ساخته شد: ${data.invoice?.invoiceNumber || 'OK'}`);
      fetchAll();
    } finally {
      setSubmitting(false);
    }
  };

  const deleteOrder = async (id: string) => {
    const password = window.prompt('رمز حذف سفارش را وارد کنید:');
    if (!password) return;
    if (!confirm('این سفارش برای همیشه حذف شود؟')) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        alert(data.message || 'حذف نشد');
        return;
      }
      fetchAll();
    } finally {
      setSubmitting(false);
    }
  };

  const savePayment = async () => {
    if (!payModal) return;
    setSubmitting(true);
    try {
      await updateOrder(payModal._id, {
        paymentStatus: payForm.paymentStatus,
        paymentDueDate: payForm.paymentDueDate || undefined,
        paymentMethod: payForm.paymentMethod,
        paymentNotes: payForm.paymentNotes || undefined,
        paidAt: payForm.paymentStatus === 'paid' ? new Date().toISOString() : undefined,
      });
      setPayModal(null);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const items = form.items
      .filter((i) => i.productId && Number(i.quantity) > 0)
      .map((i) => ({ productId: i.productId, quantity: Number(i.quantity) }));
    if (items.length === 0) {
      alert('حداقل یک محصول انتخاب کنید');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerPhone: form.customerPhone,
          customerName: form.customerName || undefined,
          type: form.type,
          address: form.address || undefined,
          city: form.city || undefined,
          notes: form.notes || undefined,
          marketer: form.marketer || undefined,
          paymentDueDate: form.paymentDueDate || undefined,
          items,
        }),
      });
      if (res.ok) {
        setShowModal(false);
        setForm({
          customerPhone: '',
          customerName: '',
          type: 'wholesale',
          address: '',
          city: '',
          notes: '',
          marketer: '',
          paymentDueDate: '',
          items: [{ productId: '', quantity: '' }],
        });
        await fetchAll();
      } else {
        const err = await res.json();
        alert(err.message || 'خطا');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">سفارش‌ها</h2>
          <p className="text-gray-500 text-sm mt-1">
            سفارش = درخواست/پیگیری · فاکتور = سند فروش رسمی · سفارش سایت را می‌توانید به فاکتور تبدیل کنید
          </p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn btn-primary">
          + سفارش ادمین
        </button>
      </div>

      {(payReminders.overdue.length > 0 || payReminders.upcoming.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-red-50 border border-red-100 rounded-xl p-4">
            <p className="font-bold text-red-800 text-sm mb-2">
              پرداخت سررسید گذشته ({payReminders.overdue.length})
            </p>
            {payReminders.overdue.slice(0, 4).map((o) => (
              <div key={o._id} className="text-sm flex justify-between py-1">
                <span>
                  {o.orderNumber} · {o.customerName}
                </span>
                <button
                  className="text-green-700 text-xs"
                  onClick={() => {
                    setPayModal(o);
                    setPayForm({
                      paymentStatus: 'paid',
                      paymentDueDate: o.paymentDueDate?.slice(0, 10) || '',
                      paymentMethod: o.paymentMethod || 'cash',
                      paymentNotes: '',
                    });
                  }}
                >
                  ثبت پرداخت
                </button>
              </div>
            ))}
          </div>
          <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
            <p className="font-bold text-amber-800 text-sm mb-2">
              سررسید ۷ روز ({payReminders.upcoming.length})
            </p>
            {payReminders.upcoming.slice(0, 4).map((o) => (
              <div key={o._id} className="text-sm flex justify-between py-1">
                <span>
                  {o.orderNumber} ·{' '}
                  {o.paymentDueDate
                    ? formatPersianDate(o.paymentDueDate)
                    : '—'}
                </span>
                <span className="font-medium">{o.totalAmount?.toLocaleString('fa-IR')}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {[
          { v: '', l: 'همه' },
          { v: 'storefront', l: 'سفارش سایت' },
          { v: 'admin', l: 'ادمین' },
        ].map((f) => (
          <button
            key={f.v || 'all'}
            onClick={() => setFilterSource(f.v)}
            className={`px-4 py-2 rounded-xl text-sm ${
              filterSource === f.v ? 'bg-amber-500 text-white' : 'bg-white border text-gray-600'
            }`}
          >
            {f.l}
          </button>
        ))}
        <input
          className="form-input flex-1 min-w-[180px]"
          placeholder="جستجو شماره / نام / شهر..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="px-3 py-3 text-right text-sm font-semibold text-gray-600">شماره</th>
                <th className="px-3 py-3 text-right text-sm font-semibold text-gray-600">مشتری</th>
                <th className="px-3 py-3 text-right text-sm font-semibold text-gray-600">شهر ارسال</th>
                <th className="px-3 py-3 text-right text-sm font-semibold text-gray-600">نوع</th>
                <th className="px-3 py-3 text-right text-sm font-semibold text-gray-600">مبلغ</th>
                <th className="px-3 py-3 text-right text-sm font-semibold text-gray-600">پرداخت</th>
                <th className="px-3 py-3 text-right text-sm font-semibold text-gray-600">وضعیت</th>
                <th className="px-3 py-3 text-right text-sm font-semibold text-gray-600">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {orders.map((o) => (
                <tr key={o._id} className="hover:bg-gray-50">
                  <td className="px-3 py-3 font-mono text-xs">
                    {o.orderNumber}
                    {o.source === 'storefront' && (
                      <span className="block text-[10px] text-blue-600">سایت</span>
                    )}
                  </td>
                  <td className="px-3 py-3">
                    <p className="font-medium text-sm">{o.customerName || '—'}</p>
                    <p className="text-xs text-gray-400" dir="ltr">
                      {o.customerPhone}
                    </p>
                  </td>
                  <td className="px-3 py-3">
                    <p className="font-semibold text-amber-800 text-sm">{o.city || '—'}</p>
                    {o.address && <p className="text-xs text-gray-400 max-w-[120px] truncate">{o.address}</p>}
                  </td>
                  <td className="px-3 py-3 text-xs">
                    {o.type === 'wholesale' ? 'عمده' : 'سوپرمارکتی'}
                  </td>
                  <td className="px-3 py-3 font-bold text-sm">
                    {o.totalAmount?.toLocaleString('fa-IR')}
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`badge text-[10px] ${
                        o.paymentStatus === 'paid'
                          ? 'badge-success'
                          : o.paymentStatus === 'partial'
                            ? 'badge-warning'
                            : 'badge-danger'
                      }`}
                    >
                      {PAY[o.paymentStatus || 'unpaid']}
                    </span>
                    {o.paymentDueDate && (
                      <p className="text-[10px] text-gray-400 mt-0.5">
                        تا {formatPersianDate(o.paymentDueDate)}
                      </p>
                    )}
                  </td>
                  <td className="px-3 py-3 text-xs">{STATUS[o.status] || o.status}</td>
                  <td className="px-3 py-3">
                    <div className="flex flex-col gap-1">
                      <select
                        className="text-xs border rounded-lg px-1 py-1"
                        value={o.status}
                        onChange={(e) => updateOrder(o._id, { status: e.target.value })}
                      >
                        {Object.entries(STATUS).map(([k, v]) => (
                          <option key={k} value={k}>
                            {v}
                          </option>
                        ))}
                      </select>
                      <button
                        className="text-[10px] text-blue-600"
                        onClick={() => {
                          setPayModal(o);
                          setPayForm({
                            paymentStatus: o.paymentStatus || 'unpaid',
                            paymentDueDate: o.paymentDueDate?.slice(0, 10) || '',
                            paymentMethod: o.paymentMethod || 'cash',
                            paymentNotes: '',
                          });
                        }}
                      >
                        پرداخت / سررسید
                      </button>
                      {!o.isConvertedToInvoice && o.status !== 'cancelled' && (
                        <button
                          type="button"
                          className="text-[10px] text-emerald-700"
                          disabled={submitting}
                          onClick={() => convertToInvoice(o._id)}
                        >
                          تبدیل به فاکتور
                        </button>
                      )}
                      {o.isConvertedToInvoice && (
                        <span className="text-[10px] text-gray-400">فاکتور شده</span>
                      )}
                      <button
                        type="button"
                        className="text-[10px] text-red-600"
                        disabled={submitting}
                        onClick={() => deleteOrder(o._id)}
                      >
                        حذف با رمز
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!loading && orders.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-gray-400">
                    سفارشی نیست
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {payModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 space-y-4">
            <h3 className="font-bold text-lg">پیگیری پرداخت — {payModal.orderNumber}</h3>
            <div>
              <label className="form-label">وضعیت پرداخت</label>
              <select
                className="form-input"
                value={payForm.paymentStatus}
                onChange={(e) => setPayForm({ ...payForm, paymentStatus: e.target.value })}
              >
                <option value="unpaid">پرداخت‌نشده</option>
                <option value="partial">نیمه‌پرداخت</option>
                <option value="paid">پرداخت‌شده</option>
              </select>
            </div>
            <div>
              <label className="form-label">تاریخ سررسید پرداخت</label>
              <PersianDateInput
                value={payForm.paymentDueDate}
                onChange={(v) => setPayForm({ ...payForm, paymentDueDate: v })}
              />
            </div>
            <div>
              <label className="form-label">روش</label>
              <select
                className="form-input"
                value={payForm.paymentMethod}
                onChange={(e) => setPayForm({ ...payForm, paymentMethod: e.target.value })}
              >
                <option value="cash">نقد</option>
                <option value="card">کارت</option>
                <option value="pos">کارتخوان</option>
                <option value="check">چک</option>
                <option value="credit">نسیه</option>
              </select>
            </div>
            <div>
              <label className="form-label">یادداشت</label>
              <input
                className="form-input"
                value={payForm.paymentNotes}
                onChange={(e) => setPayForm({ ...payForm, paymentNotes: e.target.value })}
              />
            </div>
            <div className="flex gap-2">
              <button onClick={() => setPayModal(null)} className="btn btn-secondary flex-1">
                انصراف
              </button>
              <button onClick={savePayment} disabled={submitting} className="btn btn-primary flex-1">
                ذخیره
              </button>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <h3 className="text-xl font-bold">سفارش ادمین</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="form-label">تلفن *</label>
                  <input
                    required
                    className="form-input"
                    dir="ltr"
                    value={form.customerPhone}
                    onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                  />
                </div>
                <div>
                  <label className="form-label">نام</label>
                  <input
                    className="form-input"
                    value={form.customerName}
                    onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="form-label">نوع</label>
                  <select
                    className="form-input"
                    value={form.type}
                    onChange={(e) =>
                      setForm({ ...form, type: e.target.value as 'wholesale' | 'retail' })
                    }
                  >
                    <option value="wholesale">عمده</option>
                    <option value="retail">سوپرمارکتی</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">شهر</label>
                  <input
                    className="form-input"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="form-label">بازاریاب</label>
                  <select
                    className="form-input"
                    value={form.marketer}
                    onChange={(e) => setForm({ ...form, marketer: e.target.value })}
                  >
                    <option value="">—</option>
                    {marketers.map((m) => (
                      <option key={m._id} value={m._id}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="form-label">سررسید پرداخت</label>
                  <PersianDateInput
                    value={form.paymentDueDate}
                    onChange={(v) => setForm({ ...form, paymentDueDate: v })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <label className="form-label mb-0">اقلام</label>
                  <button
                    type="button"
                    className="text-sm text-amber-700"
                    onClick={() =>
                      setForm({ ...form, items: [...form.items, { productId: '', quantity: '' }] })
                    }
                  >
                    +
                  </button>
                </div>
                {form.items.map((item, idx) => (
                  <div key={idx} className="flex gap-2">
                    <select
                      required
                      className="form-input flex-1"
                      value={item.productId}
                      onChange={(e) => {
                        const items = [...form.items];
                        items[idx].productId = e.target.value;
                        setForm({ ...form, items });
                      }}
                    >
                      <option value="">محصول</option>
                      {products.map((p) => (
                        <option key={p._id} value={p._id}>
                          {p.name} ({p.stock})
                        </option>
                      ))}
                    </select>
                    <input
                      required
                      type="number"
                      min={1}
                      className="form-input w-24"
                      value={item.quantity}
                      onChange={(e) => {
                        const items = [...form.items];
                        items[idx].quantity = e.target.value;
                        setForm({ ...form, items });
                      }}
                    />
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary flex-1">
                  انصراف
                </button>
                <button type="submit" disabled={submitting} className="btn btn-primary flex-1">
                  ثبت
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
