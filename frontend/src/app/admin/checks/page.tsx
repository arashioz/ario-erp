'use client';

import { useEffect, useState } from 'react';
import { PersianDateInput } from '@/components/ui/PersianDateInput';
import { formatPersianDate } from '@/lib/persian-date';

interface Check {
  _id: string;
  checkNumber: string;
  amount: number;
  dueDate: string;
  customerName?: string;
  customerPhone?: string;
  bankName?: string;
  status: string;
  notes?: string;
  customer?: { name: string; phone: string };
}

interface Customer {
  _id: string;
  name: string;
  phone: string;
}

const STATUS_LABEL: Record<string, string> = {
  pending: 'در انتظار',
  paid: 'وصول شده',
  bounced: 'برگشتی',
  cancelled: 'لغو',
};

export default function ChecksPage() {
  const [checks, setChecks] = useState<Check[]>([]);
  const [reminders, setReminders] = useState<{ upcoming: Check[]; overdue: Check[] }>({
    upcoming: [],
    overdue: [],
  });
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    checkNumber: '',
    amount: '',
    dueDate: '',
    customer: '',
    customerName: '',
    customerPhone: '',
    bankName: '',
    notes: '',
  });

  const load = async () => {
    try {
      const [cRes, rRes, cuRes] = await Promise.all([
        fetch('/api/checks'),
        fetch('/api/checks/reminders?days=7'),
        fetch('/api/customers'),
      ]);
      const cData = await cRes.json();
      const rData = await rRes.json();
      const cuData = await cuRes.json();
      setChecks(Array.isArray(cData) ? cData : []);
      setReminders({
        upcoming: rData.upcoming || [],
        overdue: rData.overdue || [],
      });
      setCustomers(Array.isArray(cuData) ? cuData : []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const customer = customers.find((c) => c._id === form.customer);
      const res = await fetch('/api/checks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          checkNumber: form.checkNumber,
          amount: Number(form.amount),
          dueDate: form.dueDate,
          customer: form.customer || undefined,
          customerName: form.customerName || customer?.name,
          customerPhone: form.customerPhone || customer?.phone,
          bankName: form.bankName || undefined,
          notes: form.notes || undefined,
        }),
      });
      if (res.ok) {
        setShowModal(false);
        setForm({
          checkNumber: '',
          amount: '',
          dueDate: '',
          customer: '',
          customerName: '',
          customerPhone: '',
          bankName: '',
          notes: '',
        });
        load();
      } else {
        const err = await res.json();
        alert(err.message || 'خطا');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const setStatus = async (id: string, status: string) => {
    await fetch(`/api/checks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    load();
  };

  const fmt = (n: number) => n.toLocaleString('fa-IR');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">چک‌ها و یادآور</h2>
          <p className="text-gray-500 text-sm mt-1">سررسید نزدیک و پیگیری وصول</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn btn-primary">
          + ثبت چک
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
          <h3 className="font-bold text-red-800 mb-3">⛔ سررسید گذشته ({reminders.overdue.length})</h3>
          {reminders.overdue.length === 0 ? (
            <p className="text-sm text-red-400">موردی نیست</p>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {reminders.overdue.map((c) => (
                <div key={c._id} className="bg-white rounded-xl p-3 flex justify-between items-center text-sm">
                  <div>
                    <p className="font-medium">{c.checkNumber}</p>
                    <p className="text-xs text-gray-500">
                      {c.customerName || c.customer?.name} ·{' '}
                      {formatPersianDate(c.dueDate)}
                    </p>
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-red-700">{fmt(c.amount)}</p>
                    <button
                      onClick={() => setStatus(c._id, 'paid')}
                      className="text-xs text-green-600 mt-1"
                    >
                      وصول شد
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5">
          <h3 className="font-bold text-amber-800 mb-3">⏰ ۷ روز آینده ({reminders.upcoming.length})</h3>
          {reminders.upcoming.length === 0 ? (
            <p className="text-sm text-amber-500">موردی نیست</p>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {reminders.upcoming.map((c) => (
                <div key={c._id} className="bg-white rounded-xl p-3 flex justify-between items-center text-sm">
                  <div>
                    <p className="font-medium">{c.checkNumber}</p>
                    <p className="text-xs text-gray-500">
                      {c.customerName || c.customer?.name} ·{' '}
                    </p>
                  </div>
                  <p className="font-bold text-amber-700">{fmt(c.amount)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">شماره چک</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">مشتری</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">بانک</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">مبلغ</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">سررسید</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">وضعیت</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {checks.map((c) => (
                <tr key={c._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-sm">{c.checkNumber}</td>
                  <td className="px-4 py-3">
                    <p>{c.customerName || c.customer?.name || '—'}</p>
                    <p className="text-xs text-gray-400" dir="ltr">
                      {c.customerPhone || c.customer?.phone}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-sm">{c.bankName || '—'}</td>
                  <td className="px-4 py-3 font-bold">{fmt(c.amount)} ت</td>
                  <td className="px-4 py-3 text-sm">
                    {formatPersianDate(c.dueDate)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`badge ${
                        c.status === 'paid'
                          ? 'badge-success'
                          : c.status === 'bounced'
                            ? 'badge-danger'
                            : 'badge-warning'
                      }`}
                    >
                      {STATUS_LABEL[c.status] || c.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1 flex-wrap">
                      {c.status === 'pending' && (
                        <>
                          <button
                            onClick={() => setStatus(c._id, 'paid')}
                            className="text-xs px-2 py-1 bg-green-50 text-green-700 rounded-lg"
                          >
                            وصول
                          </button>
                          <button
                            onClick={() => setStatus(c._id, 'bounced')}
                            className="text-xs px-2 py-1 bg-red-50 text-red-700 rounded-lg"
                          >
                            برگشت
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {!loading && checks.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-gray-400">
                    چکی ثبت نشده
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <h3 className="text-xl font-bold">ثبت چک جدید</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="form-label">شماره چک *</label>
                <input
                  required
                  className="form-input"
                  value={form.checkNumber}
                  onChange={(e) => setForm({ ...form, checkNumber: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="form-label">مبلغ *</label>
                  <input
                    required
                    type="number"
                    min={0}
                    className="form-input"
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  />
                </div>
                <div>
                  <label className="form-label">تاریخ سررسید *</label>
                  <PersianDateInput
                    value={form.dueDate}
                    onChange={(v) => setForm({ ...form, dueDate: v })}
                  />
                </div>
              </div>
              <div>
                <label className="form-label">مشتری (از لیست)</label>
                <select
                  className="form-input"
                  value={form.customer}
                  onChange={(e) => {
                    const c = customers.find((x) => x._id === e.target.value);
                    setForm({
                      ...form,
                      customer: e.target.value,
                      customerName: c?.name || form.customerName,
                      customerPhone: c?.phone || form.customerPhone,
                    });
                  }}
                >
                  <option value="">انتخاب...</option>
                  {customers.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name} — {c.phone}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="form-label">نام (دستی)</label>
                  <input
                    className="form-input"
                    value={form.customerName}
                    onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="form-label">تلفن</label>
                  <input
                    className="form-input"
                    dir="ltr"
                    value={form.customerPhone}
                    onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="form-label">بانک</label>
                <input
                  className="form-input"
                  value={form.bankName}
                  onChange={(e) => setForm({ ...form, bankName: e.target.value })}
                />
              </div>
              <div>
                <label className="form-label">یادداشت</label>
                <input
                  className="form-input"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary flex-1">
                  انصراف
                </button>
                <button type="submit" disabled={submitting} className="btn btn-primary flex-1">
                  {submitting ? '...' : 'ثبت'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
