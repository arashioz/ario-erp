'use client';

import { useEffect, useState } from 'react';
import { AccountingNav } from '@/components/admin/AccountingNav';

export default function BanksPage() {
  const [rows, setRows] = useState<any[]>([]);
  const [form, setForm] = useState({
    name: '',
    bankName: '',
    iban: '',
    cardNumber: '',
    accountNumber: '',
    openingBalance: '',
  });

  const load = async () => {
    const data = await fetch('/api/accounting/banks').then((r) => r.json());
    setRows(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/accounting/banks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        openingBalance: Number(form.openingBalance) || 0,
      }),
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message || 'خطا');
    setForm({
      name: '',
      bankName: '',
      iban: '',
      cardNumber: '',
      accountNumber: '',
      openingBalance: '',
    });
    load();
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">حساب‌های بانکی</h1>
      <AccountingNav />
      <form onSubmit={submit} className="card p-4 grid sm:grid-cols-3 gap-2">
        {(
          [
            ['name', 'نام حساب *'],
            ['bankName', 'نام بانک *'],
            ['iban', 'شبا'],
            ['cardNumber', 'شماره کارت'],
            ['accountNumber', 'شماره حساب'],
            ['openingBalance', 'موجودی اول دوره'],
          ] as const
        ).map(([k, label]) => (
          <div key={k}>
            <label className="form-label">{label}</label>
            <input
              className="form-input"
              required={k === 'name' || k === 'bankName'}
              value={form[k]}
              onChange={(e) => setForm({ ...form, [k]: e.target.value })}
            />
          </div>
        ))}
        <button type="submit" className="btn btn-primary sm:col-span-3">
          افزودن حساب بانکی
        </button>
      </form>
      <div className="card overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="px-3 py-2 text-right">نام</th>
              <th className="px-3 py-2 text-right">بانک</th>
              <th className="px-3 py-2 text-right">شبا</th>
              <th className="px-3 py-2 text-right">مانده</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((b) => (
              <tr key={b._id}>
                <td className="px-3 py-2">{b.name}</td>
                <td className="px-3 py-2">{b.bankName}</td>
                <td className="px-3 py-2 font-mono text-xs" dir="ltr">
                  {b.iban || '—'}
                </td>
                <td className="px-3 py-2 font-bold">
                  {(b.currentBalance || 0).toLocaleString('fa-IR')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
