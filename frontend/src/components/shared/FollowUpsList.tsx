'use client';

import { useCallback, useEffect, useState } from 'react';
import { PersianDateInput } from '@/components/ui/PersianDateInput';
import { formatPersianDate } from '@/lib/persian-date';

type Item = {
  customer: { _id: string; name: string; phone: string; address?: string };
  lastSaleDate: string | null;
  daysSince: number;
  invoiceCount: number;
  totalAmount: number;
  followUp: {
    done: boolean;
    notes: string;
    doneAt?: string;
    remindAt?: string;
    marketer?: { name?: string };
  } | null;
};

export function FollowUpsList({ marketerId }: { marketerId?: string }) {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'todo' | 'done'>('todo');
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [dates, setDates] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/follow-ups?days=30');
      const data = await res.json();
      const list: Item[] = Array.isArray(data.items) ? data.items : [];
      setItems(list);
      const d: Record<string, string> = {};
      const dt: Record<string, string> = {};
      for (const it of list) {
        d[it.customer._id] = it.followUp?.notes || '';
        dt[it.customer._id] = it.followUp?.remindAt
          ? new Date(it.followUp.remindAt).toISOString().slice(0, 10)
          : '';
      }
      setDrafts(d);
      setDates(dt);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const save = async (
    customerId: string,
    patch: { done?: boolean; notes?: string; remindAt?: string | null },
  ) => {
    setSaving(customerId);
    try {
      await fetch(`/api/follow-ups/${customerId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...patch,
          marketer: marketerId || undefined,
        }),
      });
      await load();
    } finally {
      setSaving(null);
    }
  };

  const filtered = items.filter((it) => {
    const done = !!it.followUp?.done;
    if (filter === 'todo') return !done;
    if (filter === 'done') return done;
    return true;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">یادآور تماس فروش</h1>
          <p className="text-sm text-gray-500 mt-1">
            مشتریان کم‌فعال — تاریخ یادآوری بگذارید تا در داشبورد نمایش داده شود
          </p>
        </div>
        <div className="flex gap-2">
          {(
            [
              ['todo', 'باید تماس'],
              ['done', 'انجام‌شده'],
              ['all', 'همه'],
            ] as const
          ).map(([k, l]) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilter(k)}
              className={`px-3 py-1.5 rounded-xl text-sm ${
                filter === k ? 'bg-amber-500 text-white' : 'bg-white border text-gray-600'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p className="text-sm text-gray-400">در حال بارگذاری…</p>
      ) : filtered.length === 0 ? (
        <div className="card p-10 text-center text-gray-400">موردی نیست</div>
      ) : (
        <div className="space-y-3">
          {filtered.map((it) => {
            const id = it.customer._id;
            const done = !!it.followUp?.done;
            return (
              <div
                key={id}
                className={`card p-4 space-y-3 ${done ? 'opacity-75 border-emerald-100' : ''}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-bold text-gray-900">{it.customer.name}</p>
                    <p className="text-sm text-gray-500" dir="ltr">
                      {it.customer.phone}
                    </p>
                    {it.customer.address && (
                      <p className="text-xs text-gray-400 mt-0.5">{it.customer.address}</p>
                    )}
                  </div>
                  <div className="text-left text-sm">
                    <p className="font-semibold text-amber-800">
                      {it.daysSince >= 999
                        ? 'هرگز خرید نکرده'
                        : `${it.daysSince.toLocaleString('fa-IR')} روز از آخرین خرید`}
                    </p>
                    <p className="text-xs text-gray-500">
                      {it.invoiceCount.toLocaleString('fa-IR')} فاکتور ·{' '}
                      {it.totalAmount.toLocaleString('fa-IR')} ت
                    </p>
                    {it.lastSaleDate && (
                      <p className="text-[11px] text-gray-400">
                        آخرین: {formatPersianDate(it.lastSaleDate)}
                      </p>
                    )}
                  </div>
                </div>

                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={done}
                    disabled={saving === id}
                    onChange={(e) =>
                      save(id, {
                        done: e.target.checked,
                        notes: drafts[id],
                        remindAt: dates[id]
                          ? new Date(`${dates[id]}T09:00:00`).toISOString()
                          : null,
                      })
                    }
                    className="h-4 w-4 rounded border-gray-300"
                  />
                  <span>تماس گرفته شد / پیگیری شد</span>
                </label>

                <div>
                  <label className="form-label">تاریخ یادآوری</label>
                  <PersianDateInput
                    value={dates[id] || ''}
                    onChange={(v) => setDates({ ...dates, [id]: v })}
                  />
                </div>

                <div>
                  <label className="form-label">یادداشت پیگیری</label>
                  <textarea
                    className="form-input"
                    rows={2}
                    placeholder="مثلاً: فردا زنگ بزن…"
                    value={drafts[id] || ''}
                    onChange={(e) => setDrafts({ ...drafts, [id]: e.target.value })}
                  />
                  <button
                    type="button"
                    className="btn btn-secondary mt-2 text-sm"
                    disabled={saving === id}
                    onClick={() =>
                      save(id, {
                        notes: drafts[id] || '',
                        done,
                        remindAt: dates[id]
                          ? new Date(`${dates[id]}T09:00:00`).toISOString()
                          : null,
                      })
                    }
                  >
                    {saving === id ? '…' : 'ذخیره یادداشت و تاریخ'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
