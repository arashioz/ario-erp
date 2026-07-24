'use client';

import { useEffect, useState } from 'react';
import { PersianDateInput } from '@/components/ui/PersianDateInput';
import { formatPersianDate } from '@/lib/persian-date';

type Reminder = {
  _id: string;
  title: string;
  body?: string;
  remindAt: string;
  done?: boolean;
  customerPhone?: string;
  customerName?: string;
  kind?: string;
};

export default function RemindersPage() {
  const [items, setItems] = useState<Reminder[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [remindAt, setRemindAt] = useState(() => new Date().toISOString().slice(0, 10));
  const [phone, setPhone] = useState('');
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/reminders?includeDone=true');
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !remindAt) return;
    setSaving(true);
    try {
      const res = await fetch('/api/reminders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          body,
          remindAt: new Date(`${remindAt}T09:00:00`).toISOString(),
          customerPhone: phone || undefined,
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert(err.message || 'خطا');
        return;
      }
      setTitle('');
      setBody('');
      setPhone('');
      setRemindAt(new Date().toISOString().slice(0, 10));
      await load();
    } finally {
      setSaving(false);
    }
  };

  const toggleDone = async (id: string, done: boolean) => {
    await fetch(`/api/reminders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done }),
    });
    await load();
  };

  const remove = async (id: string) => {
    if (!confirm('حذف این یادآور؟')) return;
    await fetch(`/api/reminders/${id}`, { method: 'DELETE' });
    await load();
  };

  const pending = items.filter((i) => !i.done);
  const done = items.filter((i) => i.done);

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">یادآورها و نوت‌ها</h1>
        <p className="text-sm text-gray-500 mt-1">
          برای هر مورد تاریخ مشخص بگذارید — در داشبورد همان روز به شما یادآوری می‌شود
        </p>
      </div>

      <form onSubmit={create} className="card p-5 space-y-3">
        <div>
          <label className="form-label">عنوان *</label>
          <input
            className="form-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="مثلاً: تماس با آقای رضایی"
            required
          />
        </div>
        <div>
          <label className="form-label">تاریخ یادآوری *</label>
          <PersianDateInput value={remindAt} onChange={setRemindAt} />
        </div>
        <div>
          <label className="form-label">شماره (اختیاری)</label>
          <input
            className="form-input"
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="09…"
          />
        </div>
        <div>
          <label className="form-label">شرح / نوت</label>
          <textarea
            className="form-input"
            rows={2}
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? '…' : 'ثبت یادآور'}
        </button>
      </form>

      {loading ? (
        <p className="text-sm text-gray-400">بارگذاری…</p>
      ) : (
        <>
          <section className="space-y-2">
            <h2 className="font-semibold">فعال ({pending.length})</h2>
            {pending.length === 0 && <p className="text-sm text-gray-400">یادآور فعالی نیست</p>}
            {pending.map((r) => (
              <div key={r._id} className="card p-4 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-bold">{r.title}</p>
                  {r.body && <p className="text-sm text-gray-600 mt-1">{r.body}</p>}
                  <p className="text-xs text-amber-800 mt-1">
                    {formatPersianDate(r.remindAt)}
                    {r.customerPhone ? ` · ${r.customerPhone}` : ''}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="btn btn-secondary text-sm"
                    onClick={() => toggleDone(r._id, true)}
                  >
                    انجام شد
                  </button>
                  <button
                    type="button"
                    className="text-red-600 text-sm"
                    onClick={() => remove(r._id)}
                  >
                    حذف
                  </button>
                </div>
              </div>
            ))}
          </section>
          {done.length > 0 && (
            <section className="space-y-2 opacity-70">
              <h2 className="font-semibold">انجام‌شده</h2>
              {done.slice(0, 20).map((r) => (
                <div key={r._id} className="card p-3 flex justify-between gap-2 text-sm">
                  <span>{r.title}</span>
                  <button type="button" onClick={() => toggleDone(r._id, false)}>
                    بازگردانی
                  </button>
                </div>
              ))}
            </section>
          )}
        </>
      )}
    </div>
  );
}
