'use client';

import { useEffect, useState } from 'react';
import { AccountingNav } from '@/components/admin/AccountingNav';

const TYPE_FA: Record<string, string> = {
  asset: 'دارایی',
  liability: 'بدهی',
  equity: 'حقوق صاحبان',
  revenue: 'درآمد',
  expense: 'هزینه',
};

type Acc = {
  _id: string;
  code: string;
  name: string;
  type: string;
  level: number;
  balance: number;
  isActive: boolean;
  description?: string;
};

export default function AccountsPage() {
  const [rows, setRows] = useState<Acc[]>([]);
  const [form, setForm] = useState({
    code: '',
    name: '',
    type: 'asset',
    description: '',
  });

  const load = async () => {
    const res = await fetch('/api/accounting/accounts');
    const data = await res.json();
    setRows(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    fetch('/api/accounting/seed', { method: 'POST' }).finally(load);
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/accounting/accounts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message || 'خطا');
    setForm({ code: '', name: '', type: 'asset', description: '' });
    load();
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">دفتر حساب‌ها (Chart of Accounts)</h1>
      <AccountingNav />

      <form onSubmit={submit} className="card p-4 grid sm:grid-cols-5 gap-2 items-end">
        <div>
          <label className="form-label">کد</label>
          <input className="form-input" required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} />
        </div>
        <div>
          <label className="form-label">نام</label>
          <input className="form-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className="form-label">نوع</label>
          <select className="form-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            {Object.entries(TYPE_FA).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="form-label">توضیح</label>
          <input className="form-input" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>
        <button type="submit" className="btn btn-primary">افزودن حساب</button>
      </form>

      <div className="card overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="px-3 py-2 text-right">کد</th>
              <th className="px-3 py-2 text-right">نام</th>
              <th className="px-3 py-2 text-right">نوع</th>
              <th className="px-3 py-2 text-right">سطح</th>
              <th className="px-3 py-2 text-right">مانده</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((r) => (
              <tr key={r._id}>
                <td className="px-3 py-2 font-mono" style={{ paddingRight: `${r.level * 12}px` }}>{r.code}</td>
                <td className="px-3 py-2">{r.name}</td>
                <td className="px-3 py-2">{TYPE_FA[r.type] || r.type}</td>
                <td className="px-3 py-2">{r.level}</td>
                <td className="px-3 py-2 tabular-nums">{(r.balance || 0).toLocaleString('fa-IR')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
