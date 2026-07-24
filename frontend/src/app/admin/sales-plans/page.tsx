'use client';

import { useEffect, useState } from 'react';
import { formatMoney } from '@/lib/media';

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

interface SalesPlan {
  _id: string;
  name: string;
  description?: string;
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
  isActive: boolean;
  isSuggested?: boolean;
  suggestionReason?: string;
}

interface Suggestion {
  name: string;
  description: string;
  pricingModel: PricingModel;
  wholesalePercentage?: number;
  retailPercentage?: number;
  discountPercent?: number;
  fixedPrices?: Array<{ product: string; wholesalePrice?: number; retailPrice?: number }>;
  packageRules?: Array<{
    name: string;
    items: Array<{ product: string; minQuantity: number }>;
    discountPercent: number;
  }>;
  customerType: 'retail' | 'wholesale' | 'both';
  suggestionReason: string;
  isSuggested: true;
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
  discountPercent: '10',
  fixedPackagePrice: '',
});

const emptyForm = {
  name: '',
  description: '',
  pricingModel: 'percentage' as PricingModel,
  wholesalePercentage: '15',
  retailPercentage: '25',
  discountPercent: '0',
  customerType: 'both' as 'retail' | 'wholesale' | 'both',
  fixedPrices: [] as FixedPriceForm[],
  packageRules: [emptyPackageRule()] as PackageRuleForm[],
};

export default function SalesPlansPage() {
  const [plans, setPlans] = useState<SalesPlan[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [suggestLoading, setSuggestLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<SalesPlan | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [tab, setTab] = useState<'plans' | 'suggestions'>('plans');

  const reload = async () => {
    const [pRes, prodRes] = await Promise.all([
      fetch('/api/sales-plans'),
      fetch('/api/products'),
    ]);
    const pData = await pRes.json();
    const prodData = await prodRes.json();
    setPlans(Array.isArray(pData) ? pData : []);
    setProducts(Array.isArray(prodData) ? prodData : []);
  };

  useEffect(() => {
    (async () => {
      try {
        await reload();
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const loadSuggestions = async () => {
    setSuggestLoading(true);
    try {
      const res = await fetch('/api/sales-plans/suggestions');
      const data = await res.json();
      setSuggestions(Array.isArray(data.suggestions) ? data.suggestions : []);
      setTab('suggestions');
    } finally {
      setSuggestLoading(false);
    }
  };

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (plan: SalesPlan) => {
    setEditing(plan);
    setForm({
      name: plan.name,
      description: plan.description || '',
      pricingModel: plan.pricingModel,
      wholesalePercentage: String(plan.wholesalePercentage ?? 15),
      retailPercentage: String(plan.retailPercentage ?? 25),
      discountPercent: String(plan.discountPercent ?? 0),
      customerType: plan.customerType || 'both',
      fixedPrices:
        plan.fixedPrices?.map((f) => ({
          product: typeof f.product === 'object' ? f.product._id : String(f.product),
          wholesalePrice: f.wholesalePrice != null ? String(f.wholesalePrice) : '',
          retailPrice: f.retailPrice != null ? String(f.retailPrice) : '',
        })) || [],
      packageRules:
        plan.packageRules?.map((r) => ({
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
      pricingModel: form.pricingModel,
      customerType: form.customerType,
      discountPercent: Number(form.discountPercent) || 0,
    };

    if (form.pricingModel === 'percentage') {
      payload.wholesalePercentage = Number(form.wholesalePercentage) || 0;
      payload.retailPercentage = Number(form.retailPercentage) || 0;
    }

    if (form.pricingModel === 'fixed') {
      payload.fixedPrices = form.fixedPrices
        .filter((f) => f.product)
        .map((f) => ({
          product: f.product,
          wholesalePrice: f.wholesalePrice ? Number(f.wholesalePrice) : undefined,
          retailPrice: f.retailPrice ? Number(f.retailPrice) : undefined,
        }));
    }

    if (form.pricingModel === 'package') {
      payload.packageRules = form.packageRules.map((r) => ({
        name: r.name || 'پکیج',
        items: r.items
          .filter((i) => i.product)
          .map((i) => ({
            product: i.product,
            minQuantity: Number(i.minQuantity) || 1,
          })),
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
      const url = editing ? `/api/sales-plans/${editing._id}` : '/api/sales-plans';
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
      setTab('plans');
    } finally {
      setSubmitting(false);
    }
  };

  const acceptSuggestion = async (s: Suggestion) => {
    const res = await fetch('/api/sales-plans/suggestions/accept', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(s),
    });
    const data = await res.json();
    if (!res.ok) {
      alert(data.message || 'خطا در پذیرش پیشنهاد');
      return;
    }
    await reload();
    setTab('plans');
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

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="page-title">پلن فروش</h1>
          <p className="page-subtitle">
            سه مدل قیمت: درصدی، ثابت، و پکیج تخفیف — قابل تخصیص به مشتری
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-secondary" onClick={loadSuggestions} disabled={suggestLoading}>
            {suggestLoading ? '...' : 'پیشنهاد سیستم'}
          </button>
          <button type="button" className="btn btn-primary" onClick={openCreate}>
            + پلن جدید
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        {(
          [
            { key: 'percentage', title: 'مدل درصدی', desc: '٪ سود عمده و خرد روی قیمت پایه' },
            { key: 'fixed', title: 'مدل قیمت ثابت', desc: 'تعیین قیمت مشخص برای هر محصول' },
            { key: 'package', title: 'مدل پکیج', desc: 'مثلاً ۲۰ نایلون + ۱۰ کارتن → تخفیف' },
          ] as const
        ).map((m) => (
          <div key={m.key} className="stat-tile">
            <p className="label">{m.title}</p>
            <p className="text-sm mt-2 text-[var(--fg)] leading-relaxed">{m.desc}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-1 p-1 rounded-xl bg-[var(--surface-2)] w-fit">
        <button
          type="button"
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
            tab === 'plans' ? 'bg-[var(--bg)] text-[var(--fg)] shadow-sm' : 'text-[var(--muted)]'
          }`}
          onClick={() => setTab('plans')}
        >
          پلن‌های تعریف‌شده ({plans.length})
        </button>
        <button
          type="button"
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
            tab === 'suggestions' ? 'bg-[var(--bg)] text-[var(--fg)] shadow-sm' : 'text-[var(--muted)]'
          }`}
          onClick={() => {
            if (!suggestions.length) loadSuggestions();
            else setTab('suggestions');
          }}
        >
          پیشنهادها ({suggestions.length})
        </button>
      </div>

      {tab === 'plans' && (
        <div className="card overflow-hidden">
          {plans.length === 0 ? (
            <div className="empty-state">
              هنوز پلنی تعریف نشده. از «پیشنهاد سیستم» شروع کنید یا پلن جدید بسازید.
            </div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>نام</th>
                  <th>مدل</th>
                  <th>جزئیات</th>
                  <th>مخاطب</th>
                  <th>وضعیت</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {plans.map((plan) => (
                  <tr key={plan._id}>
                    <td>
                      <div className="font-semibold">{plan.name}</div>
                      {plan.suggestionReason && (
                        <p className="text-xs text-[var(--muted)] mt-0.5">{plan.suggestionReason}</p>
                      )}
                    </td>
                    <td>
                      <span className="badge badge-info">{modelLabel[plan.pricingModel]}</span>
                      {plan.isSuggested && <span className="badge badge-muted mr-1">پیشنهادی</span>}
                    </td>
                    <td className="text-xs text-[var(--muted)] max-w-xs">
                      {plan.pricingModel === 'percentage' && (
                        <span>
                          عمده {plan.wholesalePercentage}٪ · خرد {plan.retailPercentage}٪
                          {plan.discountPercent ? ` · تخفیف ${plan.discountPercent}٪` : ''}
                        </span>
                      )}
                      {plan.pricingModel === 'fixed' && (
                        <span>{plan.fixedPrices?.length || 0} محصول با قیمت ثابت</span>
                      )}
                      {plan.pricingModel === 'package' &&
                        plan.packageRules?.map((r) => (
                          <div key={r.name}>
                            {r.name}:{' '}
                            {r.items
                              .map((i) => `${i.minQuantity} ${productName(i.product)}`)
                              .join(' + ')}
                            {r.discountPercent != null && ` → ${r.discountPercent}٪ تخفیف`}
                          </div>
                        ))}
                    </td>
                    <td className="text-sm">
                      {plan.customerType === 'both'
                        ? 'همه'
                        : plan.customerType === 'wholesale'
                          ? 'عمده'
                          : 'خرد'}
                    </td>
                    <td>
                      <span className={`badge ${plan.isActive ? 'badge-success' : 'badge-muted'}`}>
                        {plan.isActive ? 'فعال' : 'غیرفعال'}
                      </span>
                    </td>
                    <td>
                      <div className="flex gap-2 justify-end">
                        <button type="button" className="btn btn-secondary h-8 text-xs" onClick={() => openEdit(plan)}>
                          ویرایش
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost h-8 text-xs text-red-600"
                          onClick={async () => {
                            if (!confirm('حذف شود؟')) return;
                            await fetch(`/api/sales-plans/${plan._id}`, { method: 'DELETE' });
                            reload();
                          }}
                        >
                          حذف
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {tab === 'suggestions' && (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {suggestions.length === 0 ? (
            <div className="card empty-state col-span-full">
              پیشنهادی نیست — روی «پیشنهاد سیستم» بزنید تا از روی فروش‌ها ساخته شود.
            </div>
          ) : (
            suggestions.map((s, idx) => (
              <div key={idx} className="card p-5 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold">{s.name}</h3>
                    <p className="text-xs text-[var(--muted)] mt-1">{s.description}</p>
                  </div>
                  <span className="badge badge-info shrink-0">{modelLabel[s.pricingModel]}</span>
                </div>
                <p className="text-sm leading-relaxed bg-[var(--surface-2)] rounded-xl p-3">
                  {s.suggestionReason}
                </p>
                {s.pricingModel === 'percentage' && (
                  <p className="text-sm">
                    عمده {s.wholesalePercentage}٪ · خرد {s.retailPercentage}٪ · تخفیف{' '}
                    {s.discountPercent}٪
                  </p>
                )}
                {s.pricingModel === 'package' &&
                  s.packageRules?.map((r) => (
                    <p key={r.name} className="text-sm">
                      {r.items.map((i) => `${i.minQuantity} عدد`).join(' + ')} → {r.discountPercent}٪
                      تخفیف
                    </p>
                  ))}
                {s.pricingModel === 'fixed' && (
                  <p className="text-sm">{s.fixedPrices?.length || 0} محصول با قیمت ویژه</p>
                )}
                <button type="button" className="btn btn-accent w-full" onClick={() => acceptSuggestion(s)}>
                  پذیرش و ذخیره پلن
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal-panel max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="px-6 py-4 border-b border-[var(--border)]">
              <h3 className="font-bold text-lg">{editing ? 'ویرایش پلن' : 'پلن فروش جدید'}</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">نام پلن *</label>
                  <input
                    required
                    className="form-input"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="مثلاً پلن طلایی عمده"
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
                    <option value="both">عمده و خرد</option>
                    <option value="wholesale">فقط عمده</option>
                    <option value="retail">فقط خرد</option>
                  </select>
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

              <div>
                <label className="form-label">مدل قیمت‌گذاری *</label>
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
                    <label className="form-label">تخفیف کلی ٪</label>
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
                  <div className="flex justify-between items-center">
                    <label className="form-label mb-0">قیمت ثابت محصولات</label>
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
                  </div>
                  {form.fixedPrices.map((row, i) => (
                    <div key={i} className="grid grid-cols-12 gap-2 items-end">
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
                    مثال: ۲۰ نایلون + ۱۰ کارتن قند → ۱۰٪ تخفیف روی همان اقلام
                  </p>
                  {form.packageRules.map((rule, ri) => (
                    <div key={ri} className="rounded-xl border border-[var(--border)] p-4 space-y-3">
                      <div className="grid md:grid-cols-3 gap-3">
                        <div className="md:col-span-1">
                          <label className="form-label">نام پکیج</label>
                          <input
                            className="form-input"
                            value={rule.name}
                            onChange={(e) => {
                              const next = [...form.packageRules];
                              next[ri] = { ...next[ri], name: e.target.value };
                              setForm({ ...form, packageRules: next });
                            }}
                            placeholder="پکیج ویژه"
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
                          <label className="form-label">یا قیمت ثابت پکیج</label>
                          <input
                            type="number"
                            className="form-input"
                            value={rule.fixedPackagePrice}
                            onChange={(e) => {
                              const next = [...form.packageRules];
                              next[ri] = { ...next[ri], fixedPackagePrice: e.target.value };
                              setForm({ ...form, packageRules: next });
                            }}
                            placeholder={formatMoney(0)}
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
                          <div className="col-span-3">
                            <input
                              type="number"
                              className="form-input"
                              min={1}
                              value={item.minQuantity}
                              onChange={(e) => {
                                const next = [...form.packageRules];
                                const items = [...next[ri].items];
                                items[ii] = { ...items[ii], minQuantity: e.target.value };
                                next[ri] = { ...next[ri], items };
                                setForm({ ...form, packageRules: next });
                              }}
                              placeholder="تعداد"
                            />
                          </div>
                          <div className="col-span-1">
                            <button
                              type="button"
                              className="btn btn-ghost w-full"
                              onClick={() => {
                                const next = [...form.packageRules];
                                next[ri] = {
                                  ...next[ri],
                                  items: next[ri].items.filter((_, j) => j !== ii),
                                };
                                setForm({ ...form, packageRules: next });
                              }}
                            >
                              ×
                            </button>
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
                        + قلم به پکیج
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() =>
                      setForm({ ...form, packageRules: [...form.packageRules, emptyPackageRule()] })
                    }
                  >
                    + پکیج دیگر
                  </button>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button type="button" className="btn btn-secondary flex-1" onClick={() => setShowModal(false)}>
                  انصراف
                </button>
                <button type="submit" disabled={submitting} className="btn btn-primary flex-1">
                  {submitting ? '...' : 'ذخیره پلن'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
