'use client';

import { useCallback, useEffect, useState } from 'react';
import { FinanceNav } from '@/components/admin/FinanceNav';
import { formatPersianDate } from '@/lib/persian-date';

const STATUS_FA: Record<string, string> = {
  draft: 'پیش‌نویس',
  sent: 'ارسال‌شده',
  accepted: 'پذیرفته',
  rejected: 'رد شده',
  converted: 'تبدیل‌شده',
  expired: 'منقضی',
  cancelled: 'لغو',
};

export default function ProformaInvoicesPage() {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    customerNationalId: '',
    customerEconomicCode: '',
    notes: '',
    productName: '',
    quantity: '1',
    unitPrice: '',
  });

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch('/api/proforma-invoices');
    const data = await res.json();
    setRows(Array.isArray(data) ? data : []);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/proforma-invoices', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerName: form.customerName,
        customerPhone: form.customerPhone || undefined,
        customerNationalId: form.customerNationalId || undefined,
        customerEconomicCode: form.customerEconomicCode || undefined,
        notes: form.notes || undefined,
        items: [
          {
            productName: form.productName,
            quantity: Number(form.quantity),
            unitPrice: Number(form.unitPrice),
            unit: 'عدد',
            discount: 0,
          },
        ],
      }),
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message || 'خطا');
    setMessage(`پیش‌فاکتور ${data.proformaNumber} ثبت شد`);
    setShowForm(false);
    setForm({
      customerName: '',
      customerPhone: '',
      customerNationalId: '',
      customerEconomicCode: '',
      notes: '',
      productName: '',
      quantity: '1',
      unitPrice: '',
    });
    load();
  };

  const convert = async (id: string) => {
    if (!confirm('تبدیل به فاکتور رسمی؟')) return;
    const res = await fetch(`/api/proforma-invoices/${id}/convert`, { method: 'POST' });
    const data = await res.json();
    if (!res.ok) return alert(data.message || 'خطا');
    setMessage(`تبدیل شد → ${data.official?.invoiceNumber || ''}`);
    load();
  };

  return (
    <div className="space-y-4 max-w-5xl">
      <div className="flex justify-between items-end gap-3">
        <div>
          <h1 className="text-2xl font-semibold">پیش‌فاکتور</h1>
          <p className="text-sm text-[var(--muted)] mt-1">قابل ویرایش · تبدیل به فاکتور رسمی</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setShowForm((v) => !v)}>
          {showForm ? 'بستن' : 'پیش‌فاکتور جدید'}
        </button>
      </div>
      <FinanceNav />
      {message && <p className="text-sm text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2">{message}</p>}

      {showForm && (
        <form onSubmit={submit} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 grid md:grid-cols-2 gap-3">
          <input className="form-input" required placeholder="نام مشتری" value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} />
          <input className="form-input" placeholder="تلفن" value={form.customerPhone} onChange={(e) => setForm({ ...form, customerPhone: e.target.value })} />
          <input className="form-input" placeholder="شناسه ملی" value={form.customerNationalId} onChange={(e) => setForm({ ...form, customerNationalId: e.target.value })} />
          <input className="form-input" placeholder="کد اقتصادی" value={form.customerEconomicCode} onChange={(e) => setForm({ ...form, customerEconomicCode: e.target.value })} />
          <input className="form-input md:col-span-2" required placeholder="نام کالا" value={form.productName} onChange={(e) => setForm({ ...form, productName: e.target.value })} />
          <input className="form-input" required placeholder="تعداد" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
          <input className="form-input" required placeholder="قیمت واحد" value={form.unitPrice} onChange={(e) => setForm({ ...form, unitPrice: e.target.value })} />
          <textarea className="form-input md:col-span-2" rows={2} placeholder="توضیحات" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          <button type="submit" className="btn btn-primary md:col-span-2">ثبت</button>
        </form>
      )}

      {loading ? (
        <p className="text-sm text-[var(--muted)]">بارگذاری…</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[var(--border)]">
          <table className="w-full text-sm">
            <thead className="bg-[var(--surface-2)] text-[var(--muted)]">
              <tr>
                <th className="p-3 text-right">شماره</th>
                <th className="p-3 text-right">مشتری</th>
                <th className="p-3 text-right">تاریخ</th>
                <th className="p-3 text-right">مبلغ</th>
                <th className="p-3 text-right">وضعیت</th>
                <th className="p-3 text-right">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r._id} className="border-t border-[var(--border)]">
                  <td className="p-3">{r.proformaNumber}</td>
                  <td className="p-3">{r.customerName}</td>
                  <td className="p-3">{formatPersianDate(r.date)}</td>
                  <td className="p-3">{Number(r.finalAmount || 0).toLocaleString('fa-IR')}</td>
                  <td className="p-3">{STATUS_FA[r.status] || r.status}</td>
                  <td className="p-3">
                    {r.status !== 'converted' && (
                      <button type="button" className="btn btn-primary text-xs" onClick={() => convert(r._id)}>
                        تبدیل به رسمی
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {!rows.length && (
                <tr><td colSpan={6} className="p-6 text-center text-[var(--muted)]">موردی نیست</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
