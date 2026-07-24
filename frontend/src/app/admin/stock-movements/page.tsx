'use client';

import { formatPersianDate } from '@/lib/persian-date';

import { useEffect, useState } from 'react';

interface Product {
  _id: string;
  name: string;
  stock: number;
  unit: string;
}

interface Warehouse {
  _id: string;
  name: string;
}

interface Movement {
  _id: string;
  type: string;
  quantity: number;
  remainingStock: number;
  note?: string;
  createdAt: string;
  product?: { name: string; unit?: string };
  warehouse?: { name: string };
}

const TYPE_LABELS: Record<string, string> = {
  purchase: 'ورود خرید',
  sale: 'خروج فروش',
  transfer: 'انتقال',
  adjustment: 'تعدیل',
  return: 'برگشت',
};

export default function StockMovementsPage() {
  const [movements, setMovements] = useState<Movement[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [filterType, setFilterType] = useState('');
  const [form, setForm] = useState({
    product: '',
    type: 'adjustment',
    quantity: '',
    warehouse: '',
    note: '',
  });

  const load = async () => {
    try {
      const qs = filterType ? `?type=${filterType}` : '';
      const [mRes, pRes, wRes] = await Promise.all([
        fetch(`/api/stock-movements${qs}`),
        fetch('/api/products'),
        fetch('/api/warehouses'),
      ]);
      setMovements(await mRes.json());
      setProducts(await pRes.json());
      setWarehouses(await wRes.json());
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [filterType]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/stock-movements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product: form.product,
          type: form.type,
          quantity: Number(form.quantity),
          warehouse: form.warehouse || undefined,
          note: form.note || undefined,
        }),
      });
      if (res.ok) {
        setShowModal(false);
        setForm({ product: '', type: 'adjustment', quantity: '', warehouse: '', note: '' });
        load();
      } else {
        const err = await res.json();
        alert(err.message || 'خطا در ثبت');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">گردش انبار</h2>
          <p className="text-gray-500 text-sm mt-1">ورود، خروج، تعدیل و رصد موجودی</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn btn-primary">
          + ثبت گردش دستی
        </button>
      </div>

      <div className="flex gap-2 flex-wrap">
        {['', 'purchase', 'sale', 'adjustment', 'return', 'transfer'].map((t) => (
          <button
            key={t || 'all'}
            onClick={() => setFilterType(t)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              filterType === t
                ? 'bg-amber-500 text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {t ? TYPE_LABELS[t] : 'همه'}
          </button>
        ))}
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">تاریخ</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">محصول</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">نوع</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">تعداد</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">مانده</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">انبار</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">یادداشت</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {(Array.isArray(movements) ? movements : []).map((m) => (
                <tr key={m._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm">
                    {formatPersianDate(m.createdAt)}
                  </td>
                  <td className="px-4 py-3 font-medium">{m.product?.name || '—'}</td>
                  <td className="px-4 py-3">
                    <span className="badge badge-info">{TYPE_LABELS[m.type] || m.type}</span>
                  </td>
                  <td className="px-4 py-3">{m.quantity.toLocaleString('fa-IR')}</td>
                  <td className="px-4 py-3">{m.remainingStock?.toLocaleString('fa-IR')}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{m.warehouse?.name || '—'}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{m.note || '—'}</td>
                </tr>
              ))}
              {!loading && (!movements || movements.length === 0) && (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-gray-400">
                    گردشی ثبت نشده — فاکتور خرید/فروش موجودی را تغییر می‌دهد
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6 border-b">
              <h3 className="text-xl font-bold">ثبت گردش انبار</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="form-label">محصول *</label>
                <select
                  required
                  className="form-input"
                  value={form.product}
                  onChange={(e) => setForm({ ...form, product: e.target.value })}
                >
                  <option value="">انتخاب...</option>
                  {products.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.name} (موجودی: {p.stock})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="form-label">نوع *</label>
                <select
                  className="form-input"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  {Object.entries(TYPE_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-gray-400 mt-1">
                  تعدیل: موجودی را برابر عدد واردشده می‌کند
                </p>
              </div>
              <div>
                <label className="form-label">تعداد *</label>
                <input
                  required
                  type="number"
                  min={0}
                  className="form-input"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                />
              </div>
              <div>
                <label className="form-label">انبار</label>
                <select
                  className="form-input"
                  value={form.warehouse}
                  onChange={(e) => setForm({ ...form, warehouse: e.target.value })}
                >
                  <option value="">بدون انبار</option>
                  {warehouses.map((w) => (
                    <option key={w._id} value={w._id}>
                      {w.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="form-label">یادداشت</label>
                <input
                  className="form-input"
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                />
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary flex-1">
                  انصراف
                </button>
                <button type="submit" disabled={submitting} className="btn btn-primary flex-1">
                  {submitting ? '...' : 'ثبت'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
