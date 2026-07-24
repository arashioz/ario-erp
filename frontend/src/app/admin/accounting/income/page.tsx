'use client';

import { useEffect, useState } from 'react';
import { AccountingNav } from '@/components/admin/AccountingNav';
import { PersianDateInput } from '@/components/ui/PersianDateInput';

export default function IncomePage() {
  const [rows, setRows] = useState<any[]>([]);
  const [cashboxes, setCashboxes] = useState<any[]>([]);
  const [banks, setBanks] = useState<any[]>([]);
  const [form, setForm] = useState({
    category: 'other',
    amount: '',
    description: '',
    cashboxId: '',
    bankAccountId: '',
    date: '',
  });

  const load = async () => {
    const [i, c, b] = await Promise.all([
      fetch('/api/accounting/income').then((r) => r.json()),
      fetch('/api/accounting/cashboxes').then((r) => r.json()),
      fetch('/api/accounting/banks').then((r) => r.json()),
    ]);
    setRows(Array.isArray(i) ? i : []);
    setCashboxes(Array.isArray(c) ? c : []);
    setBanks(Array.isArray(b) ? b : []);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/accounting/income', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        category: form.category,
        amount: Number(form.amount),
        description: form.description || undefined,
        cashboxId: form.cashboxId || undefined,
        bankAccountId: form.bankAccountId || undefined,
        date: form.date || undefined,
      }),
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message || 'خطا');
    setForm({
      category: 'other',
      amount: '',
      description: '',
      cashboxId: '',
      bankAccountId: '',
      date: '',
    });
    load();
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">درآمدها</h1>
      <AccountingNav />
      <form onSubmit={submit} className="card p-4 grid sm:grid-cols-3 gap-2">
        <div>
          <label className="form-label">دسته</label>
          <select
            className="form-input"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="sales">فروش</option>
            <option value="services">خدمات</option>
            <option value="other">سایر</option>
          </select>
        </div>
        <div>
          <label className="form-label">مبلغ *</label>
          <input
            type="number"
            required
            className="form-input"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />
        </div>
        <div>
          <label className="form-label">تاریخ</label>
          <PersianDateInput value={form.date} onChange={(v) => setForm({ ...form, date: v })} />
        </div>
        <div>
          <label className="form-label">به صندوق</label>
          <select
            className="form-input"
            value={form.cashboxId}
            onChange={(e) => setForm({ ...form, cashboxId: e.target.value, bankAccountId: '' })}
          >
            <option value="">—</option>
            {cashboxes.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="form-label">به بانک</label>
          <select
            className="form-input"
            value={form.bankAccountId}
            onChange={(e) => setForm({ ...form, bankAccountId: e.target.value, cashboxId: '' })}
          >
            <option value="">—</option>
            {banks.map((b) => (
              <option key={b._id} value={b._id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="form-label">توضیح</label>
          <input
            className="form-input"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
        <button type="submit" className="btn btn-primary sm:col-span-3">
          ثبت درآمد
        </button>
      </form>
      <div className="card divide-y">
        {rows.map((r) => (
          <div key={r._id} className="px-4 py-3 flex justify-between text-sm">
            <div>
              <p className="font-mono text-xs">{r.incomeNumber}</p>
              <p>
                {r.category} · {r.description || '—'}
              </p>
            </div>
            <p className="font-bold text-emerald-700">{(r.amount || 0).toLocaleString('fa-IR')}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
