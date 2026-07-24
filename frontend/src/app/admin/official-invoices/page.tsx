'use client';

import { useCallback, useEffect, useState } from 'react';
import { FinanceNav } from '@/components/admin/FinanceNav';
import { PersianDateInput } from '@/components/ui/PersianDateInput';
import { formatPersianDate } from '@/lib/persian-date';

const STATUS_FA: Record<string, string> = {
  draft: 'پیش‌نویس',
  issued: 'صادر شده',
  paid: 'پرداخت‌شده',
  pending: 'در انتظار',
  cancelled: 'لغو شده',
  returned: 'برگشتی',
  archived: 'آرشیو',
};

type Item = {
  productName: string;
  quantity: string;
  unit: string;
  unitPrice: string;
  discount: string;
  vatPercent: string;
};

const emptyItem = (): Item => ({
  productName: '',
  quantity: '1',
  unit: 'عدد',
  unitPrice: '',
  discount: '0',
  vatPercent: '',
});

export default function OfficialInvoicesPage() {
  const [rows, setRows] = useState<any[]>([]);
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [preview, setPreview] = useState<any | null>(null);

  const [form, setForm] = useState({
    customerName: '',
    customerNationalId: '',
    customerEconomicCode: '',
    customerPostalCode: '',
    customerAddress: '',
    customerPhone: '',
    invoiceDate: '',
    dueDate: '',
    shippingCost: '0',
    notes: '',
    items: [emptyItem()],
  });

  const load = useCallback(async () => {
    setLoading(true);
    const q = new URLSearchParams();
    if (status) q.set('status', status);
    if (search) q.set('search', search);
    const res = await fetch(`/api/official-invoices?${q}`);
    const data = await res.json();
    setRows(Array.isArray(data) ? data : []);
    setLoading(false);
  }, [status, search]);

  useEffect(() => {
    load();
  }, [load]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');
    const res = await fetch('/api/official-invoices', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerName: form.customerName,
        customerNationalId: form.customerNationalId || undefined,
        customerEconomicCode: form.customerEconomicCode || undefined,
        customerPostalCode: form.customerPostalCode || undefined,
        customerAddress: form.customerAddress || undefined,
        customerPhone: form.customerPhone || undefined,
        invoiceDate: form.invoiceDate || undefined,
        dueDate: form.dueDate || undefined,
        shippingCost: Number(form.shippingCost || 0),
        notes: form.notes || undefined,
        items: form.items
          .filter((i) => i.productName && i.unitPrice)
          .map((i) => ({
            productName: i.productName,
            quantity: Number(i.quantity),
            unit: i.unit || 'عدد',
            unitPrice: Number(i.unitPrice),
            discount: Number(i.discount || 0),
            vatPercent: i.vatPercent === '' ? undefined : Number(i.vatPercent),
          })),
      }),
    });
    const data = await res.json();
    setSaving(false);
    if (!res.ok) {
      setError(data.message || 'خطا در ثبت');
      return;
    }
    setMessage(`فاکتور ${data.invoiceNumber} به‌صورت پیش‌نویس ثبت شد`);
    setShowForm(false);
    setForm({
      customerName: '',
      customerNationalId: '',
      customerEconomicCode: '',
      customerPostalCode: '',
      customerAddress: '',
      customerPhone: '',
      invoiceDate: '',
      dueDate: '',
      shippingCost: '0',
      notes: '',
      items: [emptyItem()],
    });
    load();
  };

  const changeStatus = async (id: string, next: string) => {
    const res = await fetch(`/api/official-invoices/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: next }),
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message || 'خطا');
    setMessage(`وضعیت به «${STATUS_FA[next] || next}» تغییر کرد`);
    load();
    if (preview?._id === id) setPreview(data);
  };

  const enqueueMoodian = async (id: string) => {
    const res = await fetch(`/api/moodian/enqueue/${id}`, { method: 'POST' });
    const data = await res.json();
    if (!res.ok) return alert(data.message || 'خطا');
    setMessage('در صف سامانه مودیان قرار گرفت');
    load();
  };

  const downloadPdf = (id: string, number: string) => {
    window.open(`/api/official-invoices/${id}/pdf`, '_blank');
  };

  return (
    <div className="space-y-4 max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">فاکتور رسمی</h1>
          <p className="text-sm text-[var(--muted)] mt-1">صدور، PDF، مالیات و اتصال به سامانه مودیان</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setShowForm((v) => !v)}>
          {showForm ? 'بستن فرم' : 'فاکتور جدید'}
        </button>
      </div>

      <FinanceNav />

      {error && <p className="text-sm text-red-700 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{error}</p>}
      {message && <p className="text-sm text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2">{message}</p>}

      {showForm && (
        <form onSubmit={submit} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
          <div className="grid md:grid-cols-3 gap-3">
            <div>
              <label className="form-label">نام مشتری *</label>
              <input className="form-input" required value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} />
            </div>
            <div>
              <label className="form-label">شناسه/کد ملی</label>
              <input className="form-input" value={form.customerNationalId} onChange={(e) => setForm({ ...form, customerNationalId: e.target.value })} />
            </div>
            <div>
              <label className="form-label">کد اقتصادی</label>
              <input className="form-input" value={form.customerEconomicCode} onChange={(e) => setForm({ ...form, customerEconomicCode: e.target.value })} />
            </div>
            <div>
              <label className="form-label">کد پستی</label>
              <input className="form-input" value={form.customerPostalCode} onChange={(e) => setForm({ ...form, customerPostalCode: e.target.value })} />
            </div>
            <div>
              <label className="form-label">تلفن</label>
              <input className="form-input" value={form.customerPhone} onChange={(e) => setForm({ ...form, customerPhone: e.target.value })} />
            </div>
            <div>
              <label className="form-label">هزینه ارسال</label>
              <input className="form-input" type="number" value={form.shippingCost} onChange={(e) => setForm({ ...form, shippingCost: e.target.value })} />
            </div>
            <div>
              <label className="form-label">تاریخ فاکتور</label>
              <PersianDateInput value={form.invoiceDate} onChange={(v) => setForm({ ...form, invoiceDate: v })} />
            </div>
            <div>
              <label className="form-label">سررسید</label>
              <PersianDateInput value={form.dueDate} onChange={(v) => setForm({ ...form, dueDate: v })} />
            </div>
            <div className="md:col-span-3">
              <label className="form-label">آدرس</label>
              <input className="form-input" value={form.customerAddress} onChange={(e) => setForm({ ...form, customerAddress: e.target.value })} />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <p className="font-medium text-sm">اقلام</p>
              <button type="button" className="btn text-sm" onClick={() => setForm({ ...form, items: [...form.items, emptyItem()] })}>
                + قلم
              </button>
            </div>
            {form.items.map((item, idx) => (
              <div key={idx} className="grid md:grid-cols-6 gap-2">
                <input className="form-input md:col-span-2" placeholder="نام کالا" value={item.productName} onChange={(e) => {
                  const items = [...form.items];
                  items[idx] = { ...item, productName: e.target.value };
                  setForm({ ...form, items });
                }} />
                <input className="form-input" placeholder="تعداد" value={item.quantity} onChange={(e) => {
                  const items = [...form.items];
                  items[idx] = { ...item, quantity: e.target.value };
                  setForm({ ...form, items });
                }} />
                <input className="form-input" placeholder="واحد" value={item.unit} onChange={(e) => {
                  const items = [...form.items];
                  items[idx] = { ...item, unit: e.target.value };
                  setForm({ ...form, items });
                }} />
                <input className="form-input" placeholder="قیمت واحد" value={item.unitPrice} onChange={(e) => {
                  const items = [...form.items];
                  items[idx] = { ...item, unitPrice: e.target.value };
                  setForm({ ...form, items });
                }} />
                <input className="form-input" placeholder="تخفیف" value={item.discount} onChange={(e) => {
                  const items = [...form.items];
                  items[idx] = { ...item, discount: e.target.value };
                  setForm({ ...form, items });
                }} />
              </div>
            ))}
          </div>

          <div>
            <label className="form-label">توضیحات</label>
            <textarea className="form-input" rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          </div>

          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'در حال ذخیره…' : 'ثبت پیش‌نویس'}
          </button>
        </form>
      )}

      <div className="flex flex-wrap gap-2">
        <input className="form-input max-w-xs" placeholder="جستجو…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="form-input max-w-[180px]" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">همه وضعیت‌ها</option>
          {Object.entries(STATUS_FA).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
        <button type="button" className="btn" onClick={load}>بروزرسانی</button>
      </div>

      {loading ? (
        <p className="text-sm text-[var(--muted)]">در حال بارگذاری…</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[var(--border)]">
          <table className="w-full text-sm">
            <thead className="bg-[var(--surface-2)] text-[var(--muted)]">
              <tr>
                <th className="p-3 text-right">شماره</th>
                <th className="p-3 text-right">مشتری</th>
                <th className="p-3 text-right">تاریخ</th>
                <th className="p-3 text-right">مبلغ</th>
                <th className="p-3 text-right">VAT</th>
                <th className="p-3 text-right">وضعیت</th>
                <th className="p-3 text-right">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r._id} className="border-t border-[var(--border)]">
                  <td className="p-3 font-medium">{r.invoiceNumber}</td>
                  <td className="p-3">{r.customerName}</td>
                  <td className="p-3">{formatPersianDate(r.invoiceDate)}</td>
                  <td className="p-3">{Number(r.finalAmount || 0).toLocaleString('fa-IR')}</td>
                  <td className="p-3">{Number(r.vatTotal || 0).toLocaleString('fa-IR')}</td>
                  <td className="p-3">{STATUS_FA[r.status] || r.status}</td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-1">
                      <button type="button" className="btn text-xs" onClick={() => setPreview(r)}>پیش‌نمایش</button>
                      <button type="button" className="btn text-xs" onClick={() => downloadPdf(r._id, r.invoiceNumber)}>PDF</button>
                      {r.status === 'draft' && (
                        <button type="button" className="btn btn-primary text-xs" onClick={() => changeStatus(r._id, 'issued')}>صدور</button>
                      )}
                      {r.status === 'issued' && (
                        <>
                          <button type="button" className="btn btn-success text-xs" onClick={() => changeStatus(r._id, 'paid')}>پرداخت</button>
                          <button type="button" className="btn text-xs" onClick={() => enqueueMoodian(r._id)}>مودیان</button>
                        </>
                      )}
                      {['draft', 'issued', 'pending'].includes(r.status) && (
                        <button type="button" className="btn text-xs text-red-700" onClick={() => changeStatus(r._id, 'cancelled')}>لغو</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {!rows.length && (
                <tr>
                  <td colSpan={7} className="p-6 text-center text-[var(--muted)]">فاکتوری ثبت نشده</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {preview && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setPreview(null)}>
          <div className="bg-[var(--surface)] rounded-2xl max-w-lg w-full p-5 space-y-3 max-h-[90vh] overflow-auto" onClick={(e) => e.stopPropagation()} dir="rtl">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="font-semibold text-lg">{preview.invoiceNumber}</h2>
                <p className="text-sm text-[var(--muted)]">{STATUS_FA[preview.status]}</p>
              </div>
              <button type="button" className="btn text-sm" onClick={() => setPreview(null)}>بستن</button>
            </div>
            <p className="text-sm">مشتری: {preview.customerName}</p>
            <p className="text-sm">تاریخ: {formatPersianDate(preview.invoiceDate)}</p>
            <ul className="text-sm space-y-1 border-t border-[var(--border)] pt-2">
              {(preview.items || []).map((it: any, i: number) => (
                <li key={i}>{it.productName} — {it.quantity} {it.unit} × {Number(it.unitPrice).toLocaleString('fa-IR')}</li>
              ))}
            </ul>
            <div className="text-sm border-t border-[var(--border)] pt-2 space-y-1">
              <p>جمع جزء: {Number(preview.subtotal || 0).toLocaleString('fa-IR')}</p>
              <p>VAT: {Number(preview.vatTotal || 0).toLocaleString('fa-IR')}</p>
              <p className="font-semibold">نهایی: {Number(preview.finalAmount || 0).toLocaleString('fa-IR')}</p>
            </div>
            <button type="button" className="btn btn-primary w-full" onClick={() => downloadPdf(preview._id, preview.invoiceNumber)}>
              دانلود PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
