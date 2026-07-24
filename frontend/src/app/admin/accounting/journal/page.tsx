'use client';

import { useEffect, useState } from 'react';
import { AccountingNav } from '@/components/admin/AccountingNav';

export default function JournalPage() {
  const [accounts, setAccounts] = useState<any[]>([]);
  const [journals, setJournals] = useState<any[]>([]);
  const [description, setDescription] = useState('');
  const [lines, setLines] = useState([
    { accountId: '', debit: '', credit: '' },
    { accountId: '', debit: '', credit: '' },
  ]);

  const load = async () => {
    const [a, j] = await Promise.all([
      fetch('/api/accounting/accounts').then((r) => r.json()),
      fetch('/api/accounting/journals').then((r) => r.json()),
    ]);
    setAccounts(Array.isArray(a) ? a : []);
    setJournals(Array.isArray(j) ? j : []);
  };

  useEffect(() => {
    fetch('/api/accounting/seed', { method: 'POST' }).finally(load);
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/accounting/journals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        description,
        post: true,
        lines: lines
          .filter((l) => l.accountId && (Number(l.debit) > 0 || Number(l.credit) > 0))
          .map((l) => ({
            accountId: l.accountId,
            debit: Number(l.debit) || 0,
            credit: Number(l.credit) || 0,
          })),
      }),
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message || 'خطا');
    setDescription('');
    setLines([
      { accountId: '', debit: '', credit: '' },
      { accountId: '', debit: '', credit: '' },
    ]);
    load();
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">اسناد حسابداری (Journal)</h1>
      <AccountingNav />
      <form onSubmit={submit} className="card p-4 space-y-3">
        <div>
          <label className="form-label">شرح سند</label>
          <input
            className="form-input"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        {lines.map((l, i) => (
          <div key={i} className="grid sm:grid-cols-3 gap-2">
            <select
              className="form-input"
              value={l.accountId}
              onChange={(e) => {
                const next = [...lines];
                next[i] = { ...next[i], accountId: e.target.value };
                setLines(next);
              }}
            >
              <option value="">حساب…</option>
              {accounts.map((a) => (
                <option key={a._id} value={a._id}>
                  {a.code} — {a.name}
                </option>
              ))}
            </select>
            <input
              type="number"
              className="form-input"
              placeholder="بدهکار"
              value={l.debit}
              onChange={(e) => {
                const next = [...lines];
                next[i] = { ...next[i], debit: e.target.value, credit: '' };
                setLines(next);
              }}
            />
            <input
              type="number"
              className="form-input"
              placeholder="بستانکار"
              value={l.credit}
              onChange={(e) => {
                const next = [...lines];
                next[i] = { ...next[i], credit: e.target.value, debit: '' };
                setLines(next);
              }}
            />
          </div>
        ))}
        <div className="flex gap-2">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setLines([...lines, { accountId: '', debit: '', credit: '' }])}
          >
            + ردیف
          </button>
          <button type="submit" className="btn btn-primary">
            ثبت و پست سند
          </button>
        </div>
      </form>
      <div className="card divide-y">
        {journals.map((j) => (
          <div key={j._id} className="px-4 py-3 text-sm">
            <div className="flex justify-between">
              <span className="font-mono">{j.journalNumber}</span>
              <span className="badge badge-info">{j.status}</span>
            </div>
            <p className="text-gray-600">{j.description || '—'}</p>
            <p className="text-xs text-gray-400">
              بدهکار {(j.totalDebit || 0).toLocaleString('fa-IR')} · بستانکار{' '}
              {(j.totalCredit || 0).toLocaleString('fa-IR')}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
