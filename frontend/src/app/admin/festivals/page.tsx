'use client';

import { formatPersianDate } from '@/lib/persian-date';

import { useEffect, useState } from 'react';

type PricingModel = 'fixed' | 'percentage' | 'package';

interface Product {
  _id: string;
  name: string;
  unit: string;
}

interface PackageItem {
  product: string;
  minQuantity: string;
}

interface PackageRuleForm {
  name: string;
  items: PackageItem[];
  discountPercent: string;
  fixedPackagePrice: string;
}

interface FixedPriceForm {
  product: string;
  wholesalePrice: string;
  retailPrice: string;
}

interface Festival {
  _id: string;
  name: string;
  description?: string;
  startDate: string;
  endDate: string;
  pricingModel: PricingModel;
  wholesalePercentage?: number;
  retailPercentage?: number;
  discountPercent?: number;
  fixedPrices?: Array<{
    product: Product | string;
    wholesalePrice?: number;
    retailPrice?: number;
  }>;
  packageRules?: Array<{
    name: string;
    items: Array<{ product: Product | string; minQuantity: number }>;
    discountPercent?: number;
    fixedPackagePrice?: number;
  }>;
  customerType: 'retail' | 'wholesale' | 'both';
  priority: number;
  isActive: boolean;
}

const modelLabel: Record<PricingModel, string> = {
  percentage: 'درصدی',
  fixed: 'قیمت ثابت',
  package: 'پکیج تخفیف',
};

const emptyPackageRule = (): PackageRuleForm => ({
  name: '',
  items: [
    { product: '', minQuantity: '20' },
    { product: '', minQuantity: '10' },
  ],
  discountPercent: '12',
  fixedPackagePrice: '',
});

function toInputDate(d: string | Date) {
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10);
}

function festivalStatus(f: Festival) {
  const now = Date.now();
  const start = new Date(f.startDate).getTime();
  const end = new Date(f.endDate).getTime();
  if (!f.isActive) return { label: 'غیرفعال', cls: 'badge-muted' };
  if (now < start) return { label: 'به‌زودی', cls: 'badge-warning' };
  if (now > end) return { label: 'پایان‌یافته', cls: 'badge-muted' };
  return { label: 'در حال اجرا', cls: 'badge-success' };
}

const emptyForm = {
  name: '',
  description: '',
  startDate: toInputDate(new Date()),
  endDate: toInputDate(new Date(Date.now() + 14 * 86400000)),
  pricingModel: 'package' as PricingModel,
  wholesalePercentage: '12',
  retailPercentage: '20',
  discountPercent: '5',
  customerType: 'both' as 'retail' | 'wholesale' | 'both',
  priority: '10',
  fixedPrices: [] as FixedPriceForm[],
  packageRules: [emptyPackageRule()] as PackageRuleForm[],
};

export default function FestivalsPage() {
  const [festivals, setFestivals] = useState<Festival[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Festival | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [filter, setFilter] = useState<'all' | 'current'>('all');

  const reload = async () => {
    const qs = filter === 'current' ? '?current=true' : '';
    const [fRes, pRes] = await Promise.all([
      fetch(`/api/festivals${qs}`),
      fetch('/api/products'),
    ]);
    const fData = await fRes.json();
    const pData = await pRes.json();
    setFestivals(Array.isArray(fData) ? fData : []);
    setProducts(Array.isArray(pData) ? pData : []);
  };

  useEffect(() => {
    (async () => {
      try {
        await reload();
      } finally {
        setLoading(false);
      }
    })();
  }, [filter]);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (f: Festival) => {
    setEditing(f);
    setForm({
      name: f.name,
      description: f.description || '',
      startDate: toInputDate(f.startDate),
      endDate: toInputDate(f.endDate),
      pricingModel: f.pricingModel,
      wholesalePercentage: String(f.wholesalePercentage ?? 12),
      retailPercentage: String(f.retailPercentage ?? 20),
      discountPercent: String(f.discountPercent ?? 0),
      customerType: f.customerType || 'both',
      priority: String(f.priority ?? 0),
      fixedPrices:
        f.fixedPrices?.map((row) => ({
          product: typeof row.product === 'object' ? row.product._id : String(row.product),
          wholesalePrice: row.wholesalePrice != null ? String(row.wholesalePrice) : '',
          retailPrice: row.retailPrice != null ? String(row.retailPrice) : '',
        })) || [],
      packageRules:
        f.packageRules?.map((r) => ({
          name: r.name,
          discountPercent: r.discountPercent != null ? String(r.discountPercent) : '',
          fixedPackagePrice: r.fixedPackagePrice != null ? String(r.fixedPackagePrice) : '',
          items: r.items.map((i) => ({
            product: typeof i.product === 'object' ? i.product._id : String(i.product),
            minQuantity: String(i.minQuantity),
          })),
        })) || [emptyPackageRule()],
    });
    setShowModal(true);
  };

  const buildPayload = () => {
    const payload: Record<string, unknown> = {
      name: form.name,
      description: form.description || undefined,
      startDate: form.startDate,
      endDate: form.endDate,
      pricingModel: form.pricingModel,
      customerType: form.customerType,
      priority: Number(form.priority) || 0,
      discountPercent: Number(form.discountPercent) || 0,
      isActive: true,
    };

    if (form.pricingModel === 'percentage') {
      payload.wholesalePercentage = Number(form.wholesalePercentage) || 0;
      payload.retailPercentage = Number(form.retailPercentage) || 0;
    }
    if (form.pricingModel === 'fixed') {
      payload.fixedPrices = form.fixedPrices
        .filter((r) => r.product)
        .map((r) => ({
          product: r.product,
          wholesalePrice: r.wholesalePrice ? Number(r.wholesalePrice) : undefined,
          retailPrice: r.retailPrice ? Number(r.retailPrice) : undefined,
        }));
    }
    if (form.pricingModel === 'package') {
      payload.packageRules = form.packageRules.map((r) => ({
        name: r.name || 'پکیج جشنواره',
        items: r.items
          .filter((i) => i.product)
          .map((i) => ({ product: i.product, minQuantity: Number(i.minQuantity) || 1 })),
        discountPercent: r.discountPercent ? Number(r.discountPercent) : undefined,
        fixedPackagePrice: r.fixedPackagePrice ? Number(r.fixedPackagePrice) : undefined,
      }));
    }
    return payload;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const url = editing ? `/api/festivals/${editing._id}` : '/api/festivals';
      const method = editing ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildPayload()),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.message || data.error || 'خطا در ذخیره');
        return;
      }
      setShowModal(false);
      await reload();
    } finally {
      setSubmitting(false);
    }
  };

  const productName = (ref: Product | string) => {
    if (typeof ref === 'object' && ref?.name) return ref.name;
    return products.find((p) => p._id === ref)?.name || '—';
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-10 h-10 rounded-full border-2 border-[var(--accent)] border-t-transparent animate-spin" />
      </div>
    );
  }

  const activeCount = festivals.filter((f) => festivalStatus(f).label === 'در حال اجرا').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="page-title">جشنواره فروش</h1>
          <p className="page-subtitle">
            کمپین زمان‌دار با سه مدل قیمت — پکیج ترکیبی مثل ۲۰ نایلون + ۱۰ کارتن
          </p>
        </div>
        <button type="button" className="btn btn-accent" onClick={openCreate}>
          + جشنواره جدید
        </button>
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <div className="stat-tile">
          <p className="label">کل جشنواره‌ها</p>
          <p className="value">{festivals.length}</p>
        </div>
        <div className="stat-tile">
          <p className="label">در حال اجرا</p>
          <p className="value" style={{ color: 'var(--success)' }}>
            {activeCount}
          </p>
        </div>
        <div className="stat-tile">
          <p className="label">مدل‌های قیمت</p>
          <p className="text-sm mt-2 leading-relaxed">درصدی · ثابت · پکیج تخفیف</p>
        </div>
      </div>

      <div className="flex gap-1 p-1 rounded-xl bg-[var(--surface-2)] w-fit">
        <button
          type="button"
          className={`px-4 py-2 rounded-lg text-sm font-semibold ${
            filter === 'all' ? 'bg-[var(--bg)] shadow-sm' : 'text-[var(--muted)]'
          }`}
          onClick={() => setFilter('all')}
        >
          همه
        </button>
        <button
          type="button"
          className={`px-4 py-2 rounded-lg text-sm font-semibold ${
            filter === 'current' ? 'bg-[var(--bg)] shadow-sm' : 'text-[var(--muted)]'
          }`}
          onClick={() => setFilter('current')}
        >
          فعال الان
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {festivals.length === 0 ? (
          <div className="card empty-state col-span-full">
            هنوز جشنواره‌ای نیست. یک کمپین با پکیج تخفیف بسازید.
          </div>
        ) : (
          festivals.map((f) => {
            const st = festivalStatus(f);
            return (
              <div key={f._id} className="card p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-lg">{f.name}</h3>
                    {f.description && (
                      <p className="text-sm text-[var(--muted)] mt-1">{f.description}</p>
                    )}
                  </div>
                  <span className={`badge ${st.cls}`}>{st.label}</span>
                </div>

                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="badge badge-info">{modelLabel[f.pricingModel]}</span>
                  <span className="badge badge-muted">
                    {formatPersianDate(f.startDate)} تا{' '}
                    {formatPersianDate(f.endDate)}
                  </span>
                  <span className="badge badge-muted">اولویت {f.priority}</span>
                </div>

                <div className="rounded-xl bg-[var(--surface-2)] p-3 text-sm space-y-1">
                  {f.pricingModel === 'percentage' && (
                    <p>
                      عمده {f.wholesalePercentage}٪ · خرد {f.retailPercentage}٪
                      {f.discountPercent ? ` · تخفیف ${f.discountPercent}٪` : ''}
                    </p>
                  )}
                  {f.pricingModel === 'fixed' && (
                    <p>{f.fixedPrices?.length || 0} محصول با قیمت جشنواره</p>
                  )}
                  {f.pricingModel === 'package' &&
                    f.packageRules?.map((r) => (
                      <p key={r.name}>
                        <strong>{r.name}:</strong>{' '}
                        {r.items.map((i) => `${i.minQuantity} ${productName(i.product)}`).join(' + ')}
                        {r.discountPercent != null && ` → ${r.discountPercent}٪ تخفیف`}
                        {r.fixedPackagePrice != null &&
                          ` → قیمت ثابت ${r.fixedPackagePrice.toLocaleString('fa-IR')}`}
                      </p>
                    ))}
                </div>

                <div className="flex gap-2">
                  <button type="button" className="btn btn-secondary flex-1" onClick={() => openEdit(f)}>
                    ویرایش
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost text-red-600"
                    onClick={async () => {
                      if (!confirm('حذف شود؟')) return;
                      await fetch(`/api/festivals/${f._id}`, { method: 'DELETE' });
                      reload();
                    }}
                  >
                    حذف
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal-panel max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="px-6 py-4 border-b border-[var(--border)]">
              <h3 className="font-bold text-lg">{editing ? 'ویرایش جشنواره' : 'جشنواره جدید'}</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">نام *</label>
                  <input
                    required
                    className="form-input"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="جشنواره نوروز ۱۴۰۵"
                  />
                </div>
                <div>
                  <label className="form-label">اولویت</label>
                  <input
                    type="number"
                    className="form-input"
                    value={form.priority}
                    onChange={(e) => setForm({ ...form, priority: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="form-label">توضیح</label>
                <textarea
                  className="form-textarea"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>

              <div className="grid md:grid-cols-3 gap-3">
                <div>
                  <label className="form-label">شروع *</label>
                  <input
                    required
                    type="date"
                    className="form-input"
                    value={form.startDate}
                    onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                  />
                </div>
                <div>
                  <label className="form-label">پایان *</label>
                  <input
                    required
                    type="date"
                    className="form-input"
                    value={form.endDate}
                    onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                  />
                </div>
                <div>
                  <label className="form-label">مخاطب</label>
                  <select
                    className="form-select"
                    value={form.customerType}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        customerType: e.target.value as 'retail' | 'wholesale' | 'both',
                      })
                    }
                  >
                    <option value="both">همه</option>
                    <option value="wholesale">عمده</option>
                    <option value="retail">خرد</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="form-label">مدل قیمت *</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['percentage', 'fixed', 'package'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      className={`btn h-auto py-3 text-xs ${
                        form.pricingModel === m ? 'btn-primary' : 'btn-secondary'
                      }`}
                      onClick={() => setForm({ ...form, pricingModel: m })}
                    >
                      {modelLabel[m]}
                    </button>
                  ))}
                </div>
              </div>

              {form.pricingModel === 'percentage' && (
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="form-label">٪ عمده</label>
                    <input
                      type="number"
                      className="form-input"
                      value={form.wholesalePercentage}
                      onChange={(e) => setForm({ ...form, wholesalePercentage: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="form-label">٪ خرد</label>
                    <input
                      type="number"
                      className="form-input"
                      value={form.retailPercentage}
                      onChange={(e) => setForm({ ...form, retailPercentage: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="form-label">تخفیف ٪</label>
                    <input
                      type="number"
                      className="form-input"
                      value={form.discountPercent}
                      onChange={(e) => setForm({ ...form, discountPercent: e.target.value })}
                    />
                  </div>
                </div>
              )}

              {form.pricingModel === 'fixed' && (
                <div className="space-y-3">
                  <button
                    type="button"
                    className="btn btn-secondary h-8 text-xs"
                    onClick={() =>
                      setForm({
                        ...form,
                        fixedPrices: [
                          ...form.fixedPrices,
                          { product: '', wholesalePrice: '', retailPrice: '' },
                        ],
                      })
                    }
                  >
                    + محصول
                  </button>
                  {form.fixedPrices.map((row, i) => (
                    <div key={i} className="grid grid-cols-12 gap-2">
                      <div className="col-span-5">
                        <select
                          className="form-select"
                          value={row.product}
                          onChange={(e) => {
                            const next = [...form.fixedPrices];
                            next[i] = { ...next[i], product: e.target.value };
                            setForm({ ...form, fixedPrices: next });
                          }}
                        >
                          <option value="">محصول...</option>
                          {products.map((p) => (
                            <option key={p._id} value={p._id}>
                              {p.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-span-3">
                        <input
                          type="number"
                          className="form-input"
                          placeholder="عمده"
                          value={row.wholesalePrice}
                          onChange={(e) => {
                            const next = [...form.fixedPrices];
                            next[i] = { ...next[i], wholesalePrice: e.target.value };
                            setForm({ ...form, fixedPrices: next });
                          }}
                        />
                      </div>
                      <div className="col-span-3">
                        <input
                          type="number"
                          className="form-input"
                          placeholder="خرد"
                          value={row.retailPrice}
                          onChange={(e) => {
                            const next = [...form.fixedPrices];
                            next[i] = { ...next[i], retailPrice: e.target.value };
                            setForm({ ...form, fixedPrices: next });
                          }}
                        />
                      </div>
                      <div className="col-span-1">
                        <button
                          type="button"
                          className="btn btn-ghost w-full"
                          onClick={() =>
                            setForm({
                              ...form,
                              fixedPrices: form.fixedPrices.filter((_, j) => j !== i),
                            })
                          }
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {form.pricingModel === 'package' && (
                <div className="space-y-4">
                  <p className="text-xs text-[var(--muted)]">
                    نمونه: ۲۰ نایلون + ۱۰ کارتن قند → ۱۲٪ تخفیف جشنواره
                  </p>
                  {form.packageRules.map((rule, ri) => (
                    <div key={ri} className="rounded-xl border border-[var(--border)] p-4 space-y-3">
                      <div className="grid md:grid-cols-3 gap-3">
                        <div>
                          <label className="form-label">نام پکیج</label>
                          <input
                            className="form-input"
                            value={rule.name}
                            onChange={(e) => {
                              const next = [...form.packageRules];
                              next[ri] = { ...next[ri], name: e.target.value };
                              setForm({ ...form, packageRules: next });
                            }}
                          />
                        </div>
                        <div>
                          <label className="form-label">تخفیف ٪</label>
                          <input
                            type="number"
                            className="form-input"
                            value={rule.discountPercent}
                            onChange={(e) => {
                              const next = [...form.packageRules];
                              next[ri] = { ...next[ri], discountPercent: e.target.value };
                              setForm({ ...form, packageRules: next });
                            }}
                          />
                        </div>
                        <div>
                          <label className="form-label">قیمت ثابت پکیج</label>
                          <input
                            type="number"
                            className="form-input"
                            value={rule.fixedPackagePrice}
                            onChange={(e) => {
                              const next = [...form.packageRules];
                              next[ri] = { ...next[ri], fixedPackagePrice: e.target.value };
                              setForm({ ...form, packageRules: next });
                            }}
                          />
                        </div>
                      </div>
                      {rule.items.map((item, ii) => (
                        <div key={ii} className="grid grid-cols-12 gap-2">
                          <div className="col-span-8">
                            <select
                              className="form-select"
                              value={item.product}
                              onChange={(e) => {
                                const next = [...form.packageRules];
                                const items = [...next[ri].items];
                                items[ii] = { ...items[ii], product: e.target.value };
                                next[ri] = { ...next[ri], items };
                                setForm({ ...form, packageRules: next });
                              }}
                            >
                              <option value="">محصول...</option>
                              {products.map((p) => (
                                <option key={p._id} value={p._id}>
                                  {p.name}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="col-span-4">
                            <input
                              type="number"
                              className="form-input"
                              value={item.minQuantity}
                              onChange={(e) => {
                                const next = [...form.packageRules];
                                const items = [...next[ri].items];
                                items[ii] = { ...items[ii], minQuantity: e.target.value };
                                next[ri] = { ...next[ri], items };
                                setForm({ ...form, packageRules: next });
                              }}
                              placeholder="حداقل تعداد"
                            />
                          </div>
                        </div>
                      ))}
                      <button
                        type="button"
                        className="btn btn-secondary h-8 text-xs"
                        onClick={() => {
                          const next = [...form.packageRules];
                          next[ri] = {
                            ...next[ri],
                            items: [...next[ri].items, { product: '', minQuantity: '5' }],
                          };
                          setForm({ ...form, packageRules: next });
                        }}
                      >
                        + قلم
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button type="button" className="btn btn-secondary flex-1" onClick={() => setShowModal(false)}>
                  انصراف
                </button>
                <button type="submit" disabled={submitting} className="btn btn-accent flex-1">
                  {submitting ? '...' : 'ذخیره جشنواره'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
