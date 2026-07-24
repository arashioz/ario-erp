'use client';

import { useEffect, useState } from 'react';
import { FinanceNav } from '@/components/admin/FinanceNav';

export default function CompanyPage() {
  const [form, setForm] = useState<any>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/company')
      .then((r) => r.json())
      .then(setForm);
  }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/company', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.name,
        nameEn: form.nameEn || undefined,
        nationalId: form.nationalId || undefined,
        economicCode: form.economicCode || undefined,
        registrationNumber: form.registrationNumber || undefined,
        postalCode: form.postalCode || undefined,
        address: form.address || undefined,
        phone: form.phone || undefined,
        email: form.email || undefined,
        website: form.website || undefined,
        logoUrl: form.logoUrl || undefined,
        defaultCurrency: form.defaultCurrency || 'IRR',
        defaultVatPercent: Number(form.defaultVatPercent || 10),
        stampNote: form.stampNote || undefined,
      }),
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message || 'خطا');
    setForm(data);
    setMessage('اطلاعات شرکت ذخیره شد');
  };

  if (!form) return <p className="text-sm text-[var(--muted)]">بارگذاری…</p>;

  return (
    <div className="space-y-4 max-w-3xl">
      <div>
        <h1 className="text-2xl font-semibold">اطلاعات شرکت</h1>
        <p className="text-sm text-[var(--muted)] mt-1">برای فاکتور رسمی، PDF و سامانه مودیان</p>
      </div>
      <FinanceNav />
      {message && <p className="text-sm text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2">{message}</p>}

      <form onSubmit={save} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 grid md:grid-cols-2 gap-3">
        {[
          ['name', 'نام شرکت'],
          ['nameEn', 'نام انگلیسی'],
          ['nationalId', 'شناسه ملی'],
          ['economicCode', 'کد اقتصادی'],
          ['registrationNumber', 'شماره ثبت'],
          ['postalCode', 'کد پستی'],
          ['phone', 'تلفن'],
          ['email', 'ایمیل'],
          ['website', 'وب‌سایت'],
          ['logoUrl', 'آدرس لوگو'],
          ['defaultCurrency', 'ارز پیش‌فرض'],
          ['defaultVatPercent', 'VAT پیش‌فرض %'],
        ].map(([key, label]) => (
          <div key={key}>
            <label className="form-label">{label}</label>
            <input
              className="form-input"
              value={form[key] ?? ''}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            />
          </div>
        ))}
        <div className="md:col-span-2">
          <label className="form-label">آدرس</label>
          <textarea className="form-input" rows={2} value={form.address || ''} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        </div>
        <div className="md:col-span-2">
          <label className="form-label">متن مهر / امضا</label>
          <input className="form-input" value={form.stampNote || ''} onChange={(e) => setForm({ ...form, stampNote: e.target.value })} />
        </div>
        <button type="submit" className="btn btn-primary md:col-span-2">ذخیره</button>
      </form>
    </div>
  );
}
