'use client';

import { useEffect, useState } from 'react';
import { FinanceNav } from '@/components/admin/FinanceNav';
import { formatPersianDate } from '@/lib/persian-date';

export default function TaxPage() {
  const [settings, setSettings] = useState<any>(null);
  const [fiscalYears, setFiscalYears] = useState<any[]>([]);
  const [report, setReport] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [calc, setCalc] = useState({ amount: '', discount: '0', result: null as any });
  const [message, setMessage] = useState('');
  const [fyForm, setFyForm] = useState({ code: '', title: '', startDate: '', endDate: '' });

  const load = async () => {
    const [s, f, h, r] = await Promise.all([
      fetch('/api/tax/settings').then((x) => x.json()),
      fetch('/api/tax/fiscal-years').then((x) => x.json()),
      fetch('/api/tax/history?limit=20').then((x) => x.json()),
      fetch('/api/official-invoices/reports/tax').then((x) => x.json()),
    ]);
    setSettings(s);
    setFiscalYears(Array.isArray(f) ? f : []);
    setHistory(Array.isArray(h) ? h : []);
    setReport(r);
  };

  useEffect(() => {
    load();
  }, []);

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/tax/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        vatPercent: Number(settings.vatPercent),
        otherTaxPercent: Number(settings.otherTaxPercent || 0),
        vatEnabled: Boolean(settings.vatEnabled),
        pricesIncludeVat: Boolean(settings.pricesIncludeVat),
        taxOfficeCode: settings.taxOfficeCode || undefined,
        taxFileNumber: settings.taxFileNumber || undefined,
        notes: settings.notes || undefined,
      }),
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message || 'خطا');
    setSettings(data);
    setMessage('تنظیمات مالیاتی ذخیره شد');
    load();
  };

  const runCalc = async () => {
    const res = await fetch('/api/tax/calculate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount: Number(calc.amount),
        discount: Number(calc.discount || 0),
      }),
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message || 'خطا');
    setCalc((c) => ({ ...c, result: data }));
  };

  const createFy = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/tax/fiscal-years', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...fyForm, isCurrent: true }),
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message || 'خطا');
    setFyForm({ code: '', title: '', startDate: '', endDate: '' });
    setMessage(`سال مالی ${data.code} ایجاد شد`);
    load();
  };

  if (!settings) {
    return <p className="text-sm text-[var(--muted)]">بارگذاری تنظیمات مالیات…</p>;
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-semibold">ماژول مالیات ایران</h1>
        <p className="text-sm text-[var(--muted)] mt-1">VAT · سال مالی · گزارش · تاریخچه</p>
      </div>
      <FinanceNav />
      {message && <p className="text-sm text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2">{message}</p>}

      <form onSubmit={saveSettings} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
        <h2 className="font-semibold">تنظیمات مالیات</h2>
        <div className="grid md:grid-cols-2 gap-3">
          <div>
            <label className="form-label">درصد VAT</label>
            <input className="form-input" type="number" value={settings.vatPercent} onChange={(e) => setSettings({ ...settings, vatPercent: e.target.value })} />
          </div>
          <div>
            <label className="form-label">سایر مالیات %</label>
            <input className="form-input" type="number" value={settings.otherTaxPercent || 0} onChange={(e) => setSettings({ ...settings, otherTaxPercent: e.target.value })} />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={!!settings.vatEnabled} onChange={(e) => setSettings({ ...settings, vatEnabled: e.target.checked })} />
            VAT فعال
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={!!settings.pricesIncludeVat} onChange={(e) => setSettings({ ...settings, pricesIncludeVat: e.target.checked })} />
            قیمت‌ها شامل VAT
          </label>
          <input className="form-input" placeholder="کد اداره مالیات" value={settings.taxOfficeCode || ''} onChange={(e) => setSettings({ ...settings, taxOfficeCode: e.target.value })} />
          <input className="form-input" placeholder="شماره پرونده" value={settings.taxFileNumber || ''} onChange={(e) => setSettings({ ...settings, taxFileNumber: e.target.value })} />
        </div>
        <button type="submit" className="btn btn-primary">ذخیره تنظیمات</button>
      </form>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
        <h2 className="font-semibold">محاسبه‌گر VAT</h2>
        <div className="flex flex-wrap gap-2">
          <input className="form-input max-w-[160px]" placeholder="مبلغ" value={calc.amount} onChange={(e) => setCalc({ ...calc, amount: e.target.value })} />
          <input className="form-input max-w-[120px]" placeholder="تخفیف" value={calc.discount} onChange={(e) => setCalc({ ...calc, discount: e.target.value })} />
          <button type="button" className="btn" onClick={runCalc}>محاسبه</button>
        </div>
        {calc.result && (
          <div className="text-sm grid grid-cols-2 gap-2">
            <p>مشمول: {Number(calc.result.taxableAmount).toLocaleString('fa-IR')}</p>
            <p>VAT: {Number(calc.result.vatAmount).toLocaleString('fa-IR')}</p>
            <p>جمع مالیات: {Number(calc.result.totalTax).toLocaleString('fa-IR')}</p>
            <p>نهایی: {Number(calc.result.grandTotal).toLocaleString('fa-IR')}</p>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
        <h2 className="font-semibold">سال‌های مالی</h2>
        <ul className="text-sm space-y-2">
          {fiscalYears.map((fy) => (
            <li key={fy._id} className="flex justify-between border-b border-[var(--border)] pb-2">
              <span>
                {fy.title} ({fy.code}) {fy.isCurrent ? '· جاری' : ''} · {fy.status}
              </span>
              <span className="text-[var(--muted)]">
                {formatPersianDate(fy.startDate)} — {formatPersianDate(fy.endDate)}
              </span>
            </li>
          ))}
        </ul>
        <form onSubmit={createFy} className="grid md:grid-cols-4 gap-2">
          <input className="form-input" required placeholder="کد" value={fyForm.code} onChange={(e) => setFyForm({ ...fyForm, code: e.target.value })} />
          <input className="form-input" required placeholder="عنوان" value={fyForm.title} onChange={(e) => setFyForm({ ...fyForm, title: e.target.value })} />
          <input className="form-input" required type="date" value={fyForm.startDate} onChange={(e) => setFyForm({ ...fyForm, startDate: e.target.value })} />
          <input className="form-input" required type="date" value={fyForm.endDate} onChange={(e) => setFyForm({ ...fyForm, endDate: e.target.value })} />
          <button type="submit" className="btn btn-primary md:col-span-4">سال مالی جدید</button>
        </form>
      </div>

      {report?.summary && (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="font-semibold mb-3">گزارش VAT فاکتورهای رسمی</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
            <p>تعداد: {Number(report.summary.count).toLocaleString('fa-IR')}</p>
            <p>جمع جزء: {Number(report.summary.subtotal).toLocaleString('fa-IR')}</p>
            <p>VAT: {Number(report.summary.vatTotal).toLocaleString('fa-IR')}</p>
            <p>نهایی: {Number(report.summary.finalAmount).toLocaleString('fa-IR')}</p>
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="font-semibold mb-3">تاریخچه مالیات</h2>
        <ul className="text-sm space-y-2 max-h-60 overflow-auto">
          {history.map((h) => (
            <li key={h._id} className="border-b border-[var(--border)] pb-2">
              <span className="text-[var(--muted)]">{formatPersianDate(h.createdAt)}</span> — {h.title || h.kind}
            </li>
          ))}
          {!history.length && <li className="text-[var(--muted)]">خالی</li>}
        </ul>
      </div>
    </div>
  );
}
