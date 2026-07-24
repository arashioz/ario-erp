'use client';

import { useEffect, useState } from 'react';
import { AccountingNav } from '@/components/admin/AccountingNav';

export default function CashboxesPage() {
  const [rows, setRows] = useState<any[]>([]);
  const [form, setForm] = useState({ name: '', location: '', openingBalance: '' });

  const load = async () => {
    const res = await fetch('/api/accounting/cashboxes');
    const data = await res.json();
    setRows(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/accounting/cashboxes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.name,
        location: form.location || undefined,
        openingBalance: Number(form.openingBalance) || 0,
      }),
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message || 'خطا');
    setForm({ name: '', location: '', openingBalance: '' });
    load();
  };

  const closeBox = async (id: string) => {
    await fetch(`/api/accounting/cashboxes/${id}/close`, { method: 'POST' });
    load();
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">صندوق‌ها</h1>
      <AccountingNav />
      <form onSubmit={submit} className="card p-4 grid sm:grid-cols-4 gap-2 items-end">
        <div>
          <label className="form-label">نام *</label>
          <input
            className="form-input"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div>
          <label className="form-label">محل</label>
          <input
            className="form-input"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />
        </div>
        <div>
          <label className="form-label">موجودی اول دوره</label>
          <input
            type="number"
            className="form-input"
            value={form.openingBalance}
            onChange={(e) => setForm({ ...form, openingBalance: e.target.value })}
          />
        </div>
        <button className="btn btn-primary" type="submit">
          ایجاد صندوق
        </button>
      </form>
      <div className="grid sm:grid-cols-2 gap-3">
        {rows.map((c) => (
          <div key={c._id} className="card p-4 space-y-2">
            <p className="font-bold">{c.name}</p>
            <p className="text-sm text-gray-500">{c.location || '—'}</p>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="bg-stone-50 rounded-lg p-2">
                <p className="text-gray-400">افتتاحیه</p>
                <p className="font-bold">{(c.openingBalance || 0).toLocaleString('fa-IR')}</p>
              </div>
              <div className="bg-emerald-50 rounded-lg p-2">
                <p className="text-emerald-700/70">جاری</p>
                <p className="font-bold">{(c.currentBalance || 0).toLocaleString('fa-IR')}</p>
              </div>
              <div className="bg-amber-50 rounded-lg p-2">
                <p className="text-amber-700/70">اختتامیه</p>
                <p className="font-bold">{(c.closingBalance || 0).toLocaleString('fa-IR')}</p>
              </div>
            </div>
            <button type="button" className="text-xs text-blue-600" onClick={() => closeBox(c._id)}>
              ثبت اختتامیه = موجودی جاری
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
