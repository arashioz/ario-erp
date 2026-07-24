'use client';

import { useEffect, useState } from 'react';
import { AccountingNav } from '@/components/admin/AccountingNav';

export default function PaymentsPage() {
  const [rows, setRows] = useState<any[]>([]);
  const [cashboxes, setCashboxes] = useState<any[]>([]);
  const [banks, setBanks] = useState<any[]>([]);
  const [form, setForm] = useState({
    kind: 'receipt',
    amount: '',
    method: 'cash',
    partyName: '',
    cashboxId: '',
    bankAccountId: '',
    description: '',
  });

  const load = async () => {
    const [p, c, b] = await Promise.all([
      fetch('/api/accounting/payments').then((r) => r.json()),
      fetch('/api/accounting/cashboxes').then((r) => r.json()),
      fetch('/api/accounting/banks').then((r) => r.json()),
    ]);
    setRows(Array.isArray(p) ? p : []);
    setCashboxes(Array.isArray(c) ? c : []);
    setBanks(Array.isArray(b) ? b : []);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/accounting/payments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kind: form.kind,
        amount: Number(form.amount),
        method: form.method,
        partyName: form.partyName || undefined,
        cashboxId: form.cashboxId || undefined,
        bankAccountId: form.bankAccountId || undefined,
        description: form.description || undefined,
      }),
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message || 'خطا');
    setForm({
      kind: 'receipt',
      amount: '',
      method: 'cash',
      partyName: '',
      cashboxId: '',
      bankAccountId: '',
      description: '',
    });
    load();
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">پرداخت‌ها و رسیدها</h1>
      <AccountingNav />
      <form onSubmit={submit} className="card p-4 grid sm:grid-cols-3 gap-2">
        <div>
          <label className="form-label">نوع</label>
          <select
            className="form-input"
            value={form.kind}
            onChange={(e) => setForm({ ...form, kind: e.target.value })}
          >
            <option value="receipt">رسید دریافت</option>
            <option value="payment">پرداخت</option>
          </select>
        </div>
        <div>
          <label className="form-label">روش</label>
          <select
            className="form-input"
            value={form.method}
            onChange={(e) => setForm({ ...form, method: e.target.value })}
          >
            <option value="cash">نقد</option>
            <option value="card">کارت</option>
            <option value="bank_transfer">حواله</option>
            <option value="cheque">چک</option>
            <option value="online">آنلاین</option>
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
          <label className="form-label">طرف حساب</label>
          <input
            className="form-input"
            value={form.partyName}
            onChange={(e) => setForm({ ...form, partyName: e.target.value })}
          />
        </div>
        <div>
          <label className="form-label">صندوق</label>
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
          <label className="form-label">بانک</label>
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
        <div className="sm:col-span-2">
          <label className="form-label">توضیح</label>
          <input
            className="form-input"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          ثبت
        </button>
      </form>
      <div className="card divide-y">
        {rows.map((r) => (
          <div key={r._id} className="px-4 py-3 flex justify-between text-sm gap-2">
            <div>
              <p className="font-mono text-xs">{r.paymentNumber}</p>
              <p>
                {r.kind === 'receipt' ? 'رسید' : 'پرداخت'} · {r.method} ·{' '}
                {r.partyName || r.customer?.name || '—'}
              </p>
            </div>
            <p
              className={`font-bold ${r.kind === 'receipt' ? 'text-emerald-700' : 'text-red-700'}`}
            >
              {(r.amount || 0).toLocaleString('fa-IR')}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
