'use client';

import { useEffect, useState } from 'react';
import { FinanceNav } from '@/components/admin/FinanceNav';
import { formatPersianDate } from '@/lib/persian-date';

const STATUS_FA: Record<string, string> = {
  queued: 'در صف',
  pending: 'در انتظار',
  submitted: 'ارسال‌شده',
  accepted: 'پذیرفته',
  rejected: 'رد شده',
  failed: 'ناموفق',
};

export default function MoodianPage() {
  const [creds, setCreds] = useState<any>(null);
  const [subs, setSubs] = useState<any[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    apiBaseUrl: '',
    submitPath: '',
    inquiryPath: '',
    apiToken: '',
    clientId: '',
    clientSecret: '',
    sandbox: true,
    enabled: false,
    notes: '',
  });

  const load = async () => {
    const [c, s, l] = await Promise.all([
      fetch('/api/moodian/credentials').then((r) => r.json()),
      fetch('/api/moodian/submissions').then((r) => r.json()),
      fetch('/api/moodian/logs?limit=40').then((r) => r.json()),
    ]);
    setCreds(c);
    setSubs(Array.isArray(s) ? s : []);
    setLogs(Array.isArray(l) ? l : []);
    setForm((f) => ({
      ...f,
      apiBaseUrl: c.apiBaseUrl || '',
      submitPath: c.submitPath || '',
      inquiryPath: c.inquiryPath || '',
      sandbox: !!c.sandbox,
      enabled: !!c.enabled,
      notes: c.notes || '',
    }));
  };

  useEffect(() => {
    load();
  }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const body: Record<string, unknown> = {
      apiBaseUrl: form.apiBaseUrl,
      submitPath: form.submitPath,
      inquiryPath: form.inquiryPath,
      sandbox: form.sandbox,
      enabled: form.enabled,
      notes: form.notes || undefined,
    };
    if (form.apiToken) body.apiToken = form.apiToken;
    if (form.clientId) body.clientId = form.clientId;
    if (form.clientSecret) body.clientSecret = form.clientSecret;

    const res = await fetch('/api/moodian/credentials', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message || 'خطا');
    setMessage('اعتبارنامه‌ها به‌صورت رمزنگاری‌شده ذخیره شد');
    setForm((f) => ({ ...f, apiToken: '', clientId: '', clientSecret: '' }));
    setCreds(data);
    load();
  };

  const processQueue = async () => {
    const res = await fetch('/api/moodian/process-queue', { method: 'POST' });
    const data = await res.json();
    if (!res.ok) return alert(data.message || 'خطا');
    setMessage(`${data.processed || 0} مورد از صف پردازش شد`);
    load();
  };

  const retry = async (id: string) => {
    const res = await fetch(`/api/moodian/submissions/${id}/retry`, { method: 'POST' });
    const data = await res.json();
    if (!res.ok) return alert(data.message || 'خطا');
    setMessage('تلاش مجدد انجام شد');
    load();
  };

  if (!creds) return <p className="text-sm text-[var(--muted)]">بارگذاری…</p>;

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-semibold">سامانه مودیان</h1>
        <p className="text-sm text-[var(--muted)] mt-1">
          ماژول یکپارچه‌سازی ایزوله — صف ارسال، لاگ، retry، وب‌هوک. اعتبارنامه‌ها در DB رمزنگاری می‌شوند.
        </p>
      </div>
      <FinanceNav />
      {message && <p className="text-sm text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2">{message}</p>}

      <form onSubmit={save} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
        <h2 className="font-semibold">تنظیمات API و گواهی</h2>
        <p className="text-xs text-[var(--muted)]">
          وضعیت فعلی: Token {creds.hasApiToken ? '✓' : '—'} · ClientId {creds.hasClientId ? '✓' : '—'} · Certificate{' '}
          {creds.hasCertificate ? '✓' : '—'}
        </p>
        <div className="grid md:grid-cols-2 gap-3">
          <div>
            <label className="form-label">API Base URL</label>
            <input className="form-input" dir="ltr" value={form.apiBaseUrl} onChange={(e) => setForm({ ...form, apiBaseUrl: e.target.value })} placeholder="https://..." />
          </div>
          <div>
            <label className="form-label">Submit Path</label>
            <input className="form-input" dir="ltr" value={form.submitPath} onChange={(e) => setForm({ ...form, submitPath: e.target.value })} />
          </div>
          <div>
            <label className="form-label">Inquiry Path</label>
            <input className="form-input" dir="ltr" value={form.inquiryPath} onChange={(e) => setForm({ ...form, inquiryPath: e.target.value })} />
          </div>
          <div>
            <label className="form-label">API Token (جدید)</label>
            <input className="form-input" dir="ltr" type="password" value={form.apiToken} onChange={(e) => setForm({ ...form, apiToken: e.target.value })} autoComplete="off" />
          </div>
          <div>
            <label className="form-label">Client ID (جدید)</label>
            <input className="form-input" dir="ltr" value={form.clientId} onChange={(e) => setForm({ ...form, clientId: e.target.value })} autoComplete="off" />
          </div>
          <div>
            <label className="form-label">Client Secret (جدید)</label>
            <input className="form-input" dir="ltr" type="password" value={form.clientSecret} onChange={(e) => setForm({ ...form, clientSecret: e.target.value })} autoComplete="off" />
          </div>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={form.sandbox} onChange={(e) => setForm({ ...form, sandbox: e.target.checked })} />
            Sandbox
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={form.enabled} onChange={(e) => setForm({ ...form, enabled: e.target.checked })} />
            فعال
          </label>
        </div>
        <textarea className="form-input" rows={2} placeholder="یادداشت" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <button type="submit" className="btn btn-primary">ذخیره امن</button>
      </form>

      <div className="flex gap-2">
        <button type="button" className="btn btn-primary" onClick={processQueue}>پردازش صف</button>
        <button type="button" className="btn" onClick={load}>بروزرسانی</button>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="font-semibold mb-3">تاریخچه ارسال</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-[var(--muted)]">
              <tr>
                <th className="p-2 text-right">فاکتور</th>
                <th className="p-2 text-right">وضعیت</th>
                <th className="p-2 text-right">تلاش</th>
                <th className="p-2 text-right">خطا</th>
                <th className="p-2 text-right">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {subs.map((s) => (
                <tr key={s._id} className="border-t border-[var(--border)]">
                  <td className="p-2">{s.invoiceNumber}</td>
                  <td className="p-2">{STATUS_FA[s.status] || s.status}</td>
                  <td className="p-2">{s.attempts}/{s.maxAttempts}</td>
                  <td className="p-2 text-xs text-red-700 max-w-[200px] truncate">{s.lastError || '—'}</td>
                  <td className="p-2">
                    {(s.status === 'failed' || s.status === 'queued') && (
                      <button type="button" className="btn text-xs" onClick={() => retry(s._id)}>Retry</button>
                    )}
                  </td>
                </tr>
              ))}
              {!subs.length && (
                <tr><td colSpan={5} className="p-4 text-center text-[var(--muted)]">صف خالی است — از فاکتور رسمی «مودیان» را بزنید</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="font-semibold mb-3">لاگ‌ها</h2>
        <ul className="text-sm space-y-2 max-h-72 overflow-auto">
          {logs.map((l) => (
            <li key={l._id} className="border-b border-[var(--border)] pb-2">
              <span className="text-[var(--muted)]">{formatPersianDate(l.createdAt)}</span>
              {' · '}
              <span className="font-medium">{l.kind}</span>
              {' — '}
              {l.message}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
