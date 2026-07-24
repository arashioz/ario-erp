'use client';

import { useEffect, useState } from 'react';
import { AccountingNav } from '@/components/admin/AccountingNav';
import { PersianDateInput } from '@/components/ui/PersianDateInput';

const CATS = [
  ['salary', 'حقوق'],
  ['transportation', 'حمل'],
  ['packaging', 'بسته‌بندی'],
  ['electricity', 'برق'],
  ['water', 'آب'],
  ['gas', 'گاز'],
  ['utilities', 'هزینه انرژی'],
  ['office', 'اداری'],
  ['production', 'تولید'],
  ['marketing', 'بازاریابی'],
  ['maintenance', 'نگهداری'],
  ['insurance', 'بیمه'],
  ['tax', 'مالیات'],
  ['other', 'سایر'],
] as const;

export default function ExpensesPage() {
  const [rows, setRows] = useState<any[]>([]);
  const [cashboxes, setCashboxes] = useState<any[]>([]);
  const [banks, setBanks] = useState<any[]>([]);
  const [form, setForm] = useState({
    category: 'other',
    amount: '',
    description: '',
    cashboxId: '',
    bankAccountId: '',
    payee: '',
    date: '',
  });

  const load = async () => {
    const [e, c, b] = await Promise.all([
      fetch('/api/accounting/expenses').then((r) => r.json()),
      fetch('/api/accounting/cashboxes').then((r) => r.json()),
      fetch('/api/accounting/banks').then((r) => r.json()),
    ]);
    setRows(Array.isArray(e) ? e : []);
    setCashboxes(Array.isArray(c) ? c : []);
    setBanks(Array.isArray(b) ? b : []);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const res = await fetch('/api/accounting/expenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        category: form.category,
        amount: Number(form.amount),
        description: form.description || undefined,
        cashboxId: form.cashboxId || undefined,
        bankAccountId: form.bankAccountId || undefined,
        payee: form.payee || undefined,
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
      payee: '',
      date: '',
    });
    load();
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">هزینه‌ها</h1>
      <AccountingNav />
      <form onSubmit={submit} className="card p-4 grid sm:grid-cols-3 gap-2">
        <div>
          <label className="form-label">دسته</label>
          <select
            className="form-input"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {CATS.map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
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
          <label className="form-label">از صندوق</label>
          <select
            className="form-input"
            value={form.cashboxId}
            onChange={(e) => setForm({ ...form, cashboxId: e.target.value, bankAccountId: '' })}
          >
            <option value="">—</option>
            {cashboxes.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name} ({(c.currentBalance || 0).toLocaleString('fa-IR')})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="form-label">از بانک</label>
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
          <label className="form-label">دریافت‌کننده</label>
          <input
            className="form-input"
            value={form.payee}
            onChange={(e) => setForm({ ...form, payee: e.target.value })}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="form-label">توضیح</label>
          <input
            className="form-input"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          ثبت هزینه
        </button>
      </form>
      <div className="card divide-y">
        {rows.map((r) => (
          <div key={r._id} className="px-4 py-3 flex justify-between text-sm gap-2">
            <div>
              <p className="font-mono text-xs">{r.expenseNumber}</p>
              <p>
                {CATS.find((c) => c[0] === r.category)?.[1] || r.category} · {r.description || '—'}
              </p>
            </div>
            <p className="font-bold text-red-700">{(r.amount || 0).toLocaleString('fa-IR')}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
