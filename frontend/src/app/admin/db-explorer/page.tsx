'use client';

import { useEffect, useMemo, useState } from 'react';

type QueryResult = {
  collection: string;
  total: number;
  count: number;
  limit: number;
  skip: number;
  docs: Record<string, unknown>[];
};

const PRESETS: { label: string; match: RegExp; filter: string; sort: string }[] = [
  {
    label: 'محصولات فعال',
    match: /^products$/i,
    filter: '{ "isActive": true }',
    sort: '{ "sortOrder": 1 }',
  },
  {
    label: 'کم‌موجودی',
    match: /^products$/i,
    filter: '{}',
    sort: '{ "stock": 1 }',
  },
  {
    label: 'آخرین فاکتورهای فروش',
    match: /sale.*invoice/i,
    filter: '{}',
    sort: '{ "createdAt": -1 }',
  },
  {
    label: 'آخرین فاکتورهای خرید',
    match: /purchase.*invoice/i,
    filter: '{}',
    sort: '{ "createdAt": -1 }',
  },
  {
    label: 'مشتریان طلایی',
    match: /^customers$/i,
    filter: '{ "grade": "golden" }',
    sort: '{ "totalAmount": -1 }',
  },
];

export default function DbExplorerPage() {
  const [collections, setCollections] = useState<string[]>([]);
  const [collection, setCollection] = useState('products');
  const [filterText, setFilterText] = useState('{}');
  const [sortText, setSortText] = useState('{ "_id": -1 }');
  const [limit, setLimit] = useState('20');
  const [skip, setSkip] = useState('0');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<QueryResult | null>(null);
  const [selectedDoc, setSelectedDoc] = useState<Record<string, unknown> | null>(null);

  useEffect(() => {
    fetch('/api/db-explorer/collections')
      .then((r) => r.json())
      .then((data) => {
        const list = Array.isArray(data.collections) ? data.collections : [];
        setCollections(list);
        if (list.length && !list.includes(collection)) {
          setCollection(list.includes('products') ? 'products' : list[0]);
        }
      })
      .catch(() => setCollections([]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const columns = useMemo(() => {
    if (!result?.docs?.length) return [] as string[];
    const keys = new Set<string>();
    for (const doc of result.docs.slice(0, 30)) {
      Object.keys(doc).forEach((k) => keys.add(k));
    }
    const preferred = ['_id', 'name', 'invoiceNumber', 'phone', 'stock', 'totalAmount', 'createdAt'];
    const rest = [...keys].filter((k) => !preferred.includes(k)).sort();
    return [...preferred.filter((k) => keys.has(k)), ...rest].slice(0, 10);
  }, [result]);

  const runQuery = async () => {
    setError('');
    setSelectedDoc(null);
    if (!password.trim()) {
      setError('رمز حذف/تنظیمات الزامی است');
      return;
    }
    let filter: Record<string, unknown> = {};
    let sort: Record<string, 1 | -1> = { _id: -1 };
    try {
      filter = JSON.parse(filterText || '{}');
      if (typeof filter !== 'object' || Array.isArray(filter)) throw new Error('filter');
    } catch {
      setError('فیلتر JSON نامعتبر است');
      return;
    }
    try {
      sort = JSON.parse(sortText || '{ "_id": -1 }');
      if (typeof sort !== 'object' || Array.isArray(sort)) throw new Error('sort');
    } catch {
      setError('مرتب‌سازی JSON نامعتبر است');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/db-explorer/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          password,
          collection,
          filter,
          sort,
          limit: Number(limit) || 20,
          skip: Number(skip) || 0,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'خطا در کوئری');
        setResult(null);
        return;
      }
      setResult(data);
    } catch {
      setError('خطا در ارتباط با سرور');
    } finally {
      setLoading(false);
    }
  };

  const cellValue = (v: unknown) => {
    if (v == null) return '—';
    if (typeof v === 'object') return JSON.stringify(v);
    return String(v);
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="page-title">کوئری دیتابیس</h1>
        <p className="page-subtitle">
          فقط خواندن — برای بررسی سریع داده‌ها. تغییر/حذف از اینجا ممکن نیست.
        </p>
      </div>

      <div className="card p-4 space-y-4">
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              className="btn btn-secondary !py-1.5 text-xs"
              onClick={() => {
                const real = collections.find((c) => p.match.test(c));
                if (real) setCollection(real);
                setFilterText(p.filter);
                setSortText(p.sort);
              }}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="form-label">کالکشن</label>
            <select
              className="form-input"
              value={collection}
              onChange={(e) => setCollection(e.target.value)}
            >
              {collections.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="form-label">حداکثر ردیف</label>
            <input
              className="form-input"
              type="number"
              min={1}
              max={100}
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
            />
          </div>
          <div>
            <label className="form-label">رد شدن (skip)</label>
            <input
              className="form-input"
              type="number"
              min={0}
              value={skip}
              onChange={(e) => setSkip(e.target.value)}
            />
          </div>
          <div>
            <label className="form-label">رمز حذف / تنظیمات *</label>
            <input
              className="form-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="ario-delete-2026"
              autoComplete="off"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="form-label">فیلتر (Mongo JSON)</label>
            <textarea
              className="form-input font-mono text-xs min-h-[88px]"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              dir="ltr"
              spellCheck={false}
            />
          </div>
          <div>
            <label className="form-label">مرتب‌سازی</label>
            <textarea
              className="form-input font-mono text-xs min-h-[88px]"
              value={sortText}
              onChange={(e) => setSortText(e.target.value)}
              dir="ltr"
              spellCheck={false}
            />
          </div>
        </div>

        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        <button type="button" className="btn btn-primary" disabled={loading} onClick={runQuery}>
          {loading ? 'در حال اجرا…' : 'اجرای کوئری'}
        </button>
      </div>

      {result && (
        <div className="card overflow-hidden">
          <div className="px-4 py-3 border-b border-stone-100 flex flex-wrap gap-3 text-sm text-stone-600">
            <span>
              کالکشن: <strong className="text-stone-900">{result.collection}</strong>
            </span>
            <span>
              نمایش {result.count.toLocaleString('fa-IR')} از{' '}
              {result.total.toLocaleString('fa-IR')}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-stone-50 text-right text-xs text-stone-500">
                  {columns.map((c) => (
                    <th key={c} className="px-3 py-2 font-medium whitespace-nowrap">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.docs.map((doc, i) => (
                  <tr
                    key={String(doc._id ?? i)}
                    className="border-t border-stone-100 hover:bg-amber-50/40 cursor-pointer"
                    onClick={() => setSelectedDoc(doc)}
                  >
                    {columns.map((c) => (
                      <td key={c} className="px-3 py-2 max-w-[220px] truncate font-mono text-xs">
                        {cellValue(doc[c])}
                      </td>
                    ))}
                  </tr>
                ))}
                {result.docs.length === 0 && (
                  <tr>
                    <td colSpan={columns.length || 1} className="px-3 py-8 text-center text-stone-400">
                      نتیجه‌ای نیست
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {selectedDoc && (
        <div className="modal-backdrop" onClick={() => setSelectedDoc(null)}>
          <div
            className="modal-panel w-full max-w-2xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3 border-b border-stone-100 flex justify-between items-center sticky top-0 bg-white">
              <h3 className="font-bold">جزئیات رکورد</h3>
              <button type="button" className="btn btn-ghost" onClick={() => setSelectedDoc(null)}>
                بستن
              </button>
            </div>
            <pre
              className="p-5 text-xs font-mono overflow-x-auto whitespace-pre-wrap break-all"
              dir="ltr"
            >
              {JSON.stringify(selectedDoc, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
