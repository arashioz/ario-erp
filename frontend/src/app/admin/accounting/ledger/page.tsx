'use client';

import { formatPersianDate } from '@/lib/persian-date';

import { useEffect, useState } from 'react';
import { AccountingNav } from '@/components/admin/AccountingNav';

export default function LedgerPage() {
  const [rows, setRows] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/accounting/ledger')
      .then((r) => r.json())
      .then((d) => setRows(Array.isArray(d) ? d : []));
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">دفتر کل (General Ledger)</h1>
      <AccountingNav />
      <div className="card overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="px-3 py-2 text-right">شماره</th>
              <th className="px-3 py-2 text-right">تاریخ</th>
              <th className="px-3 py-2 text-right">حساب</th>
              <th className="px-3 py-2 text-right">بدهکار</th>
              <th className="px-3 py-2 text-right">بستانکار</th>
              <th className="px-3 py-2 text-right">شرح</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((r) => (
              <tr key={r._id}>
                <td className="px-3 py-2 font-mono text-xs">{r.entryNumber}</td>
                <td className="px-3 py-2">
                  {r.date ? formatPersianDate(r.date) : '—'}
                </td>
                <td className="px-3 py-2">
                  {r.account?.code} {r.account?.name}
                </td>
                <td className="px-3 py-2">
                  {r.direction === 'debit' ? (r.amount || 0).toLocaleString('fa-IR') : '—'}
                </td>
                <td className="px-3 py-2">
                  {r.direction === 'credit' ? (r.amount || 0).toLocaleString('fa-IR') : '—'}
                </td>
                <td className="px-3 py-2 text-gray-500">{r.description || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
