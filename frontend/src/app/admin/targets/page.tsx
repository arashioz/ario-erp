'use client';

import { useEffect, useState } from 'react';
import { formatMoney } from '@/lib/media';

const GREGORIAN_LABELS = [
  'سالانه',
  'ژانویه',
  'فوریه',
  'مارس',
  'آوریل',
  'مه',
  'ژوئن',
  'ژوئیه',
  'اوت',
  'سپتامبر',
  'اکتبر',
  'نوامبر',
  'دسامبر',
];

interface Progress {
  year: number;
  month: number;
  monthly: {
    target: { revenueTarget: number; salesTarget: number };
    actual: { revenue: number; sales: number };
    revenuePercent: number;
    salesPercent: number;
  };
  yearly: {
    target: { revenueTarget: number; salesTarget: number };
    actual: { revenue: number; sales: number };
    revenuePercent: number;
    salesPercent: number;
  };
}

export default function TargetsPage() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [revenueTarget, setRevenueTarget] = useState('');
  const [salesTarget, setSalesTarget] = useState('');
  const [notes, setNotes] = useState('');
  const [progress, setProgress] = useState<Progress | null>(null);
  const [list, setList] = useState<any[]>([]);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const [pRes, lRes] = await Promise.all([
      fetch(`/api/targets/progress?year=${year}&month=${month}`),
      fetch(`/api/targets?year=${year}`),
    ]);
    const p = await pRes.json();
    const l = await lRes.json();
    if (!p.message) setProgress(p);
    setList(Array.isArray(l) ? l : []);

    const existing = Array.isArray(l) ? l.find((t: any) => t.month === month) : null;
    if (existing) {
      setRevenueTarget(String(existing.revenueTarget || ''));
      setSalesTarget(String(existing.salesTarget || ''));
      setNotes(existing.notes || '');
    } else if (month === 0) {
      const yearly = Array.isArray(l) ? l.find((t: any) => t.month === 0) : null;
      setRevenueTarget(yearly ? String(yearly.revenueTarget) : '');
      setSalesTarget(yearly ? String(yearly.salesTarget) : '');
      setNotes(yearly?.notes || '');
    } else {
      setRevenueTarget('');
      setSalesTarget('');
      setNotes('');
    }
  };

  useEffect(() => {
    load();
  }, [year, month]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/targets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          year,
          month,
          revenueTarget: Number(revenueTarget) || 0,
          salesTarget: Number(salesTarget) || 0,
          notes: notes || undefined,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        alert(err.message || 'خطا');
        return;
      }
      await load();
      alert('تارگت ذخیره شد');
    } finally {
      setSaving(false);
    }
  };

  const Bar = ({
    label,
    percent,
    actual,
    target,
    unit,
  }: {
    label: string;
    percent: number;
    actual: number;
    target: number;
    unit: string;
  }) => (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-semibold text-stone-700">{label}</span>
        <span className="text-amber-700 font-bold">{formatMoney(percent)}٪</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${Math.min(100, percent)}%` }} />
      </div>
      <p className="text-xs text-stone-400">
        واقعی: {formatMoney(actual)} {unit} از {formatMoney(target)} {unit}
      </p>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="page-title">تارگت فروش و درآمد</h2>
        <p className="page-subtitle">هدف ماهانه و سالانه را مشخص کنید و پیشرفت را ببینید</p>
      </div>

      {progress && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="card p-5 space-y-5">
            <h3 className="font-bold">پیشرفت ماه جاری</h3>
            <Bar
              label="تارگت درآمد"
              percent={progress.monthly.revenuePercent}
              actual={progress.monthly.actual.revenue}
              target={progress.monthly.target.revenueTarget || 0}
              unit="تومان"
            />
            <Bar
              label="تارگت فروش (تعداد)"
              percent={progress.monthly.salesPercent}
              actual={progress.monthly.actual.sales}
              target={progress.monthly.target.salesTarget || 0}
              unit="واحد"
            />
          </div>
          <div className="card p-5 space-y-5">
            <h3 className="font-bold">پیشرفت سال {formatMoney(progress.year)}</h3>
            <Bar
              label="تارگت درآمد سالانه"
              percent={progress.yearly.revenuePercent}
              actual={progress.yearly.actual.revenue}
              target={progress.yearly.target.revenueTarget || 0}
              unit="تومان"
            />
            <Bar
              label="تارگت فروش سالانه"
              percent={progress.yearly.salesPercent}
              actual={progress.yearly.actual.sales}
              target={progress.yearly.target.salesTarget || 0}
              unit="واحد"
            />
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <h3 className="font-bold">تنظیم تارگت</h3>
        </div>
        <form onSubmit={save} className="p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="form-label">سال</label>
              <input
                type="number"
                className="form-input"
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
              />
            </div>
            <div>
              <label className="form-label">دوره</label>
              <select
                className="form-select"
                value={month}
                onChange={(e) => setMonth(Number(e.target.value))}
              >
                {GREGORIAN_LABELS.map((label, i) => (
                  <option key={label} value={i}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="form-label">یادداشت</label>
              <input
                className="form-input"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="اختیاری"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">تارگت درآمد (تومان)</label>
              <input
                type="number"
                min={0}
                className="form-input"
                value={revenueTarget}
                onChange={(e) => setRevenueTarget(e.target.value)}
                placeholder="مثلاً ۵۰۰۰۰۰۰۰۰"
              />
            </div>
            <div>
              <label className="form-label">تارگت فروش (تعداد واحد)</label>
              <input
                type="number"
                min={0}
                className="form-input"
                value={salesTarget}
                onChange={(e) => setSalesTarget(e.target.value)}
                placeholder="مثلاً ۱۰۰۰۰"
              />
            </div>
          </div>
          <button type="submit" disabled={saving} className="btn btn-primary">
            {saving ? '...' : 'ذخیره تارگت'}
          </button>
        </form>
      </div>

      <div className="card overflow-hidden">
        <div className="card-header flex justify-between">
          <h3 className="font-bold">تارگت‌های سال {formatMoney(year)}</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="table-clean">
            <thead>
              <tr>
                <th>دوره</th>
                <th>درآمد هدف</th>
                <th>فروش هدف</th>
                <th>یادداشت</th>
              </tr>
            </thead>
            <tbody>
              {list.map((t) => (
                <tr key={t._id}>
                  <td className="font-medium">{GREGORIAN_LABELS[t.month] || t.month}</td>
                  <td>{formatMoney(t.revenueTarget)} تومان</td>
                  <td>{formatMoney(t.salesTarget)} واحد</td>
                  <td className="text-stone-400">{t.notes || '—'}</td>
                </tr>
              ))}
              {list.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center text-stone-400 py-8">
                    تارگتی ثبت نشده
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
