'use client';

import { useEffect, useState, useRef } from 'react';
import { mediaUrl, formatMoney } from '@/lib/media';

interface Category {
  _id: string;
  name: string;
}

interface Product {
  _id: string;
  name: string;
  barcode?: string;
  category: { _id: string; name: string };
  purchasePrice: number;
  lastPurchasePrice?: number;
  wholesalePrice?: number;
  retailPrice?: number;
  supermarketPrice?: number;
  wholesalePercentage?: number;
  retailPercentage?: number;
  supermarketPercentage?: number;
  stock: number;
  minStock?: number;
  unit: string;
  unitMode?: 'package' | 'kilo';
  weightPerPackage?: number;
  isActive: boolean;
  hideFromCatalog?: boolean;
  image?: string;
  sortOrder?: number;
}

const emptyForm = {
  name: '',
  barcode: '',
  category: '',
  purchasePrice: '',
  costKilo: '',
  costInputMode: 'package' as 'package' | 'kilo',
  wholesalePrice: '',
  retailPrice: '',
  supermarketPrice: '',
  wholesalePercentage: '',
  retailPercentage: '',
  supermarketPercentage: '',
  stock: '0',
  minStock: '0',
  unit: 'بسته',
  unitMode: 'package' as 'package' | 'kilo',
  weightPerPackage: '',
  image: '',
  hideFromCatalog: false,
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [newCat, setNewCat] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const newCatRef = useRef<HTMLInputElement>(null);
  const [reorderMode, setReorderMode] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [savingOrder, setSavingOrder] = useState(false);
  const [showPricing, setShowPricing] = useState(false);
  const [applyingPricing, setApplyingPricing] = useState(false);
  const [pricingForm, setPricingForm] = useState({
    wholesalePercentage: '10',
    retailPercentage: '20',
    supermarketPercentage: '15',
    onlyEmpty: false,
    recalcFixedPrices: true,
  });

  useEffect(() => {
    (async () => {
      try {
        const [pRes, cRes, sRes] = await Promise.all([
          fetch('/api/products'),
          fetch('/api/categories'),
          fetch('/api/app-settings'),
        ]);
        const pData = await pRes.json();
        const cData = await cRes.json();
        const sData = await sRes.json().catch(() => ({}));
        setProducts(Array.isArray(pData) ? pData : []);
        setCategories(Array.isArray(cData) ? cData : []);
        if (sData && !sData.error) {
          setPricingForm((f) => ({
            ...f,
            wholesalePercentage: String(sData.defaultWholesalePercentage ?? 10),
            retailPercentage: String(sData.defaultRetailPercentage ?? 20),
            supermarketPercentage: String(sData.defaultSupermarketPercentage ?? 15),
          }));
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const reloadAll = async () => {
    const [pRes, cRes] = await Promise.all([fetch('/api/products'), fetch('/api/categories')]);
    const pData = await pRes.json();
    const cData = await cRes.json();
    setProducts(Array.isArray(pData) ? pData : []);
    setCategories(Array.isArray(cData) ? cData : []);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('فقط تصویر مجاز است');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert('حداکثر حجم ۵ مگابایت');
      return;
    }

    setUploading(true);
    try {
      const body = new FormData();
      body.append('file', file);
      const res = await fetch('/api/uploads', { method: 'POST', body });
      const data = await res.json();
      if (!res.ok) {
        alert(data.message || 'خطا در آپلود');
        return;
      }
      setForm((prev) => ({ ...prev, image: data.url }));
    } catch {
      alert('خطا در ارتباط با سرور آپلود');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const url = editing ? `/api/products/${editing._id}` : '/api/products';
      const method = editing ? 'PATCH' : 'POST';
      const payload: Record<string, unknown> = {
        name: form.name,
        category: form.category,
        purchasePrice: Number(form.purchasePrice),
        unit: form.unit,
        unitMode: form.unitMode,
        minStock: Number(form.minStock),
        image: form.image || undefined,
        hideFromCatalog: form.hideFromCatalog,
      };
      // موجودی فقط از فاکتور خرید — هنگام ساخت صفر می‌ماند
      if (!editing) {
        // stock intentionally omitted
      }
      if (form.barcode) payload.barcode = form.barcode;
      if (form.weightPerPackage) payload.weightPerPackage = Number(form.weightPerPackage);
      if (form.wholesalePrice) payload.wholesalePrice = Number(form.wholesalePrice);
      if (form.retailPrice) payload.retailPrice = Number(form.retailPrice);
      if (form.supermarketPrice) payload.supermarketPrice = Number(form.supermarketPrice);
      if (form.wholesalePercentage)
        payload.wholesalePercentage = Number(form.wholesalePercentage);
      if (form.retailPercentage) payload.retailPercentage = Number(form.retailPercentage);
      if (form.supermarketPercentage)
        payload.supermarketPercentage = Number(form.supermarketPercentage);

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json();
        alert(err.message || 'خطا در ذخیره');
        return;
      }
      setShowModal(false);
      setEditing(null);
      setForm(emptyForm);
      await reloadAll();
    } finally {
      setSubmitting(false);
    }
  };

  const openEdit = (p: Product) => {
    setEditing(p);
    const wpp = Number(p.weightPerPackage) || 0;
    const pkg = Number(p.purchasePrice) || 0;
    setForm({
      name: p.name,
      barcode: p.barcode || '',
      category: p.category?._id || '',
      purchasePrice: String(pkg),
      costKilo: wpp > 0 && pkg > 0 ? String(Math.round(pkg / wpp)) : '',
      costInputMode: 'package',
      wholesalePrice: p.wholesalePrice?.toString() || '',
      retailPrice: p.retailPrice?.toString() || '',
      supermarketPrice: p.supermarketPrice?.toString() || '',
      wholesalePercentage: p.wholesalePercentage?.toString() || '',
      retailPercentage: p.retailPercentage?.toString() || '',
      supermarketPercentage: p.supermarketPercentage?.toString() || '',
      stock: String(p.stock),
      minStock: String(p.minStock || 0),
      unit: p.unit || 'بسته',
      unitMode: p.unitMode || 'package',
      weightPerPackage: p.weightPerPackage?.toString() || '',
      image: p.image || '',
      hideFromCatalog: p.hideFromCatalog || false,
    });
    setShowModal(true);
  };

  const applyLastPurchase = async () => {
    if (!editing?.lastPurchasePrice) {
      alert('هنوز قیمت آخرین خرید ثبت نشده — اول فاکتور خرید بزنید');
      return;
    }
    const last = editing.lastPurchasePrice;
    const wpp = Number(form.weightPerPackage) || 0;
    setForm((prev) => ({
      ...prev,
      purchasePrice: String(last),
      costKilo: wpp > 0 ? String(Math.round(last / wpp)) : prev.costKilo,
      costInputMode: 'package',
    }));
    const res = await fetch(`/api/products/${editing._id}/use-last-purchase-price`, {
      method: 'POST',
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      alert(err.message || err.error || 'خطا در اعمال آخرین خرید');
      return;
    }
    await reloadAll();
    alert('قیمت پایه از آخرین خرید تنظیم شد');
  };

  const syncCostFromPackage = (pkgStr: string, wppStr = form.weightPerPackage) => {
    const pkg = Number(pkgStr) || 0;
    const wpp = Number(wppStr) || 0;
    setForm((prev) => ({
      ...prev,
      purchasePrice: pkgStr,
      costKilo: wpp > 0 && pkg > 0 ? String(Math.round(pkg / wpp)) : prev.costKilo,
    }));
  };

  const syncCostFromKilo = (kiloStr: string, wppStr = form.weightPerPackage) => {
    const kilo = Number(kiloStr) || 0;
    const wpp = Number(wppStr) || 0;
    setForm((prev) => ({
      ...prev,
      costKilo: kiloStr,
      purchasePrice: wpp > 0 && kilo > 0 ? String(Math.round(kilo * wpp)) : prev.purchasePrice,
    }));
  };

  const addCategory = async () => {
    const name = newCat.trim();
    if (!name) {
      newCatRef.current?.focus();
      return;
    }
    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });
      const cat = await res.json().catch(() => ({}));
      if (!res.ok) {
        alert(cat.message || cat.error || 'خطا در افزودن دسته‌بندی');
        return;
      }
      if (!cat._id) {
        alert('دسته‌بندی اضافه نشد — پاسخ سرور نادرست است');
        return;
      }
      setCategories((c) => [...c, cat]);
      setForm((f) => ({ ...f, category: cat._id }));
      setNewCat('');
    } catch {
      alert('خطا در ارتباط با سرور');
    }
  };

  const onPct = (field: 'wholesale' | 'retail' | 'supermarket', value: string) => {
    const pct = Number(value) || 0;
    const base = Number(form.purchasePrice) || 0;
    const price = base > 0 ? Math.round(base * (1 + pct / 100)) : 0;
    if (field === 'wholesale') {
      setForm({ ...form, wholesalePercentage: value, wholesalePrice: String(price) });
    } else if (field === 'supermarket') {
      setForm({ ...form, supermarketPercentage: value, supermarketPrice: String(price) });
    } else {
      setForm({ ...form, retailPercentage: value, retailPrice: String(price) });
    }
  };

  const moveProduct = (from: number, to: number) => {
    if (from === to || from < 0 || to < 0 || to >= products.length) return;
    setProducts((prev) => {
      const next = [...prev];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
  };

  const saveOrder = async () => {
    setSavingOrder(true);
    try {
      const items = products.map((p, i) => ({ id: p._id, sortOrder: (i + 1) * 10 }));
      const res = await fetch('/api/products/reorder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        alert(data.message || 'خطا در ذخیره ترتیب');
        return;
      }
      await reloadAll();
      alert('ترتیب کاتالوگ ذخیره شد');
      setReorderMode(false);
    } finally {
      setSavingOrder(false);
    }
  };

  const applyGlobalPricing = async () => {
    if (
      !confirm(
        pricingForm.onlyEmpty
          ? 'درصد سود فقط روی محصولاتی که قیمت/درصد ندارند اعمال شود؟'
          : 'درصد سود روی همه محصولات اعمال شود؟ قیمت‌های فعلی بازنویسی می‌شوند.',
      )
    ) {
      return;
    }
    setApplyingPricing(true);
    try {
      const res = await fetch('/api/products/apply-pricing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          wholesalePercentage: Number(pricingForm.wholesalePercentage) || 0,
          retailPercentage: Number(pricingForm.retailPercentage) || 0,
          supermarketPercentage: Number(pricingForm.supermarketPercentage) || 0,
          onlyEmpty: pricingForm.onlyEmpty,
          recalcFixedPrices: pricingForm.recalcFixedPrices,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        alert(data.message || 'خطا در اعمال قیمت‌دهی');
        return;
      }
      await reloadAll();
      alert(`${Number(data.updated || 0).toLocaleString('fa-IR')} محصول به‌روز شد`);
      setShowPricing(false);
    } finally {
      setApplyingPricing(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-10 h-10 rounded-full border-2 border-amber-600 border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="page-title">محصولات</h2>
          <p className="page-subtitle">قیمت بسته‌ای: عمده · سوپرمارکت · تکی — زیر هر کدام قیمت هر کیلو</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={`btn ${showPricing ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setShowPricing((v) => !v)}
          >
            قیمت‌دهی کلی
          </button>
          <button
            type="button"
            className={`btn ${reorderMode ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setReorderMode((v) => !v)}
          >
            {reorderMode ? 'خروج از چیدمان' : 'چیدمان کاتالوگ'}
          </button>
          <a href="/admin/catalog" className="btn btn-secondary">
            کاتالوگ نمایشی
          </a>
          <button
            className="btn btn-primary"
            onClick={() => {
              setEditing(null);
              setForm(emptyForm);
              setShowModal(true);
            }}
          >
            + محصول جدید
          </button>
        </div>
      </div>

      {showPricing && (
        <div className="card p-4 space-y-4 border border-amber-200 bg-amber-50/40">
          <div>
            <h3 className="font-bold text-stone-900">سود و قیمت‌دهی کلی</h3>
            <p className="text-xs text-stone-500 mt-1">
              درصد سود روی قیمت پایه (خرید) اعمال می‌شود. برای هر محصول جداگانه هم در ویرایش قابل تنظیم است.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label className="form-label">سود عمده %</label>
              <input
                type="number"
                min={0}
                className="form-input"
                value={pricingForm.wholesalePercentage}
                onChange={(e) =>
                  setPricingForm({ ...pricingForm, wholesalePercentage: e.target.value })
                }
              />
            </div>
            <div>
              <label className="form-label">سود سوپرمارکت %</label>
              <input
                type="number"
                min={0}
                className="form-input"
                value={pricingForm.supermarketPercentage}
                onChange={(e) =>
                  setPricingForm({ ...pricingForm, supermarketPercentage: e.target.value })
                }
              />
            </div>
            <div>
              <label className="form-label">سود تکی %</label>
              <input
                type="number"
                min={0}
                className="form-input"
                value={pricingForm.retailPercentage}
                onChange={(e) =>
                  setPricingForm({ ...pricingForm, retailPercentage: e.target.value })
                }
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={pricingForm.recalcFixedPrices}
                onChange={(e) =>
                  setPricingForm({ ...pricingForm, recalcFixedPrices: e.target.checked })
                }
              />
              محاسبه مجدد قیمت ثابت از درصد
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={pricingForm.onlyEmpty}
                onChange={(e) =>
                  setPricingForm({ ...pricingForm, onlyEmpty: e.target.checked })
                }
              />
              فقط محصولات بدون قیمت/درصد
            </label>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            disabled={applyingPricing}
            onClick={applyGlobalPricing}
          >
            {applyingPricing ? '…' : 'اعمال روی محصولات'}
          </button>
        </div>
      )}

      {reorderMode && (
        <div className="card p-4 space-y-3 border border-sky-200 bg-sky-50/40">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-stone-700">
              با درگ‌اند‌دراپ ترتیب نمایش کاتالوگ را بچینید، بعد ذخیره کنید.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              disabled={savingOrder}
              onClick={saveOrder}
            >
              {savingOrder ? '…' : 'ذخیره ترتیب'}
            </button>
          </div>
          <ul className="space-y-2">
            {products.map((p, index) => (
              <li
                key={p._id}
                draggable
                onDragStart={() => setDragIndex(index)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragIndex == null) return;
                  moveProduct(dragIndex, index);
                  setDragIndex(null);
                }}
                onDragEnd={() => setDragIndex(null)}
                className={`flex items-center gap-3 rounded-xl border bg-white px-3 py-2 cursor-grab active:cursor-grabbing ${
                  dragIndex === index ? 'border-sky-400 opacity-60' : 'border-stone-200'
                }`}
              >
                <span className="text-stone-400 text-lg select-none" aria-hidden>
                  ⋮⋮
                </span>
                <span className="w-8 text-xs tabular-nums text-stone-400">
                  {(index + 1).toLocaleString('fa-IR')}
                </span>
                <span className="flex-1 font-medium text-sm text-stone-900 truncate">{p.name}</span>
                <span className="text-[11px] text-stone-400">{p.category?.name || '—'}</span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    className="btn btn-ghost !px-2 !py-1 text-xs"
                    disabled={index === 0}
                    onClick={() => moveProduct(index, index - 1)}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost !px-2 !py-1 text-xs"
                    disabled={index === products.length - 1}
                    onClick={() => moveProduct(index, index + 1)}
                  >
                    ↓
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {!reorderMode && (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        {products.map((p) => {
          const img = mediaUrl(p.image);
          const wholesalePkg =
            p.wholesalePrice ||
            Math.round(p.purchasePrice * (1 + (p.wholesalePercentage || 0) / 100));
          const retailPkg =
            p.retailPrice ||
            Math.round(p.purchasePrice * (1 + (p.retailPercentage || 0) / 100));
          const superPkg =
            p.supermarketPrice ||
            retailPkg ||
            Math.round(
              p.purchasePrice *
                (1 + (p.supermarketPercentage || p.retailPercentage || 0) / 100),
            );
          const w = Number(p.weightPerPackage) || 0;
          const isKiloMode = p.unitMode === 'kilo';
          const perKg = (pkg: number) => {
            if (!(pkg > 0)) return 0;
            if (isKiloMode) return Math.round(pkg);
            if (w > 0) return Math.round(pkg / w);
            return 0;
          };
          const wholesaleKg = perKg(wholesalePkg);
          const retailKg = perKg(retailPkg);
          const superKg = perKg(superPkg);
          return (
            <div key={p._id} className="card hover:shadow-md transition-shadow overflow-hidden">
              <div className="aspect-square bg-stone-100 relative overflow-hidden">
                {img ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={img} alt={p.name} className={`w-full h-full object-cover ${p.hideFromCatalog ? 'opacity-50' : ''}`} />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-stone-300 font-black text-3xl">
                    ق
                  </div>
                )}
                <span
                  className={`absolute top-2 left-2 badge text-[10px] ${p.stock <= (p.minStock || 0) ? 'badge-danger' : 'badge-success'}`}
                >
                  {formatMoney(p.stock)}
                </span>
                {p.hideFromCatalog && (
                  <span className="absolute top-2 right-2 text-[9px] bg-amber-500 text-white px-1.5 py-0.5 rounded-full font-bold">
                    مخفی
                  </span>
                )}
              </div>
              <div className="p-2.5 space-y-2">
                <div>
                  <h3 className="font-bold text-stone-900 text-sm leading-snug line-clamp-2">
                    {p.name}
                  </h3>
                  <p className="text-[10px] text-stone-400 mt-0.5">
                    {p.category?.name || '—'}
                    {w > 0 ? ` · بسته ${w} کیلو` : isKiloMode ? ' · فروش کیلویی' : ''}
                  </p>
                </div>
                <div className="space-y-1.5 text-[11px]">
                  {(
                    [
                      {
                        key: 'wholesale',
                        label: 'عمده',
                        pkg: wholesalePkg,
                        kg: wholesaleKg,
                        box: 'bg-stone-50',
                        labelCls: 'text-stone-600',
                        valueCls: 'text-stone-900',
                      },
                      {
                        key: 'supermarket',
                        label: 'سوپرمارکت',
                        pkg: superPkg,
                        kg: superKg,
                        box: 'bg-amber-50',
                        labelCls: 'text-amber-800',
                        valueCls: 'text-amber-950',
                      },
                      {
                        key: 'retail',
                        label: 'تکی',
                        pkg: retailPkg,
                        kg: retailKg,
                        box: 'bg-emerald-50',
                        labelCls: 'text-emerald-800',
                        valueCls: 'text-emerald-950',
                      },
                    ] as const
                  ).map((row) => (
                    <div key={row.key} className={`rounded-md ${row.box} px-2 py-1.5`}>
                      <div className="flex justify-between gap-1 items-baseline">
                        <span className={row.labelCls}>{row.label} (بسته)</span>
                        <span className={`font-bold tabular-nums ${row.valueCls}`}>
                          {row.pkg > 0 ? formatMoney(row.pkg) : '—'}
                        </span>
                      </div>
                      <div className="flex justify-between gap-1 items-baseline mt-0.5 text-[10px] opacity-80">
                        <span className={row.labelCls}>هر کیلو</span>
                        <span className={`font-semibold tabular-nums ${row.valueCls}`}>
                          {row.kg > 0
                            ? formatMoney(row.kg)
                            : isKiloMode
                              ? formatMoney(row.pkg)
                              : '—'}
                        </span>
                      </div>
                    </div>
                  ))}
                  {!isKiloMode && !(w > 0) && (
                    <p className="text-[10px] text-amber-700/80 text-center">
                      وزن بسته را وارد کنید تا قیمت کیلویی محاسبه شود
                    </p>
                  )}
                </div>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => openEdit(p)}
                    className="btn btn-secondary flex-1 !py-1.5 text-xs"
                  >
                    ویرایش
                  </button>
                  <button
                    onClick={async () => {
                      if (!confirm('حذف شود؟')) return;
                      await fetch(`/api/products/${p._id}`, { method: 'DELETE' });
                      reloadAll();
                    }}
                    className="btn btn-ghost text-red-600 !py-1.5 text-xs px-2"
                  >
                    حذف
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      )}

      {!reorderMode && products.length === 0 && (
        <div className="card p-12 text-center text-stone-400">هنوز محصولی نیست</div>
      )}

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div
            className="modal-panel w-full max-w-5xl max-h-[94vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-stone-100 sticky top-0 bg-white z-10">
              <h3 className="font-bold text-lg">{editing ? 'ویرایش محصول' : 'محصول جدید'}</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
              {/* Image upload */}
              <div className="flex gap-4 items-start">
                <div className="w-28 h-28 rounded-xl bg-stone-100 border border-dashed border-stone-300 overflow-hidden shrink-0 flex items-center justify-center">
                  {form.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={mediaUrl(form.image)!} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-xs text-stone-400 text-center px-2">بدون عکس</span>
                  )}
                </div>
                <div className="flex-1 space-y-2">
                  <label className="form-label">عکس محصول</label>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    onChange={handleUpload}
                    className="form-input text-sm"
                  />
                  <p className="text-xs text-stone-400">
                    {uploading ? 'در حال آپلود...' : 'JPG/PNG/WebP — حداکثر ۵MB'}
                  </p>
                  {form.image && (
                    <button
                      type="button"
                      className="text-xs text-red-600"
                      onClick={() => setForm({ ...form, image: '' })}
                    >
                      حذف عکس
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">نام *</label>
                  <input
                    required
                    className="form-input"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="form-label">بارکد</label>
                  <input
                    className="form-input"
                    value={form.barcode}
                    onChange={(e) => setForm({ ...form, barcode: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="form-label">دسته‌بندی *</label>
                <div className="flex gap-2">
                  <select
                    required
                    className="form-select flex-1"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    <option value="">انتخاب...</option>
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-2 mt-2">
                  <input
                    ref={newCatRef}
                    className="form-input"
                    placeholder="دسته جدید"
                    value={newCat}
                    onChange={(e) => setNewCat(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addCategory();
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={addCategory}
                    className="btn btn-secondary whitespace-nowrap disabled:opacity-50"
                    disabled={!newCat.trim()}
                  >
                    + افزودن دسته
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="form-label">وزن هر بسته (کیلو)</label>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    className="form-input"
                    value={form.weightPerPackage}
                    onChange={(e) => {
                      const wpp = e.target.value;
                      const w = Number(wpp) || 0;
                      if (form.costInputMode === 'kilo') {
                        const kilo = Number(form.costKilo) || 0;
                        setForm((prev) => ({
                          ...prev,
                          weightPerPackage: wpp,
                          purchasePrice:
                            w > 0 && kilo > 0
                              ? String(Math.round(kilo * w))
                              : prev.purchasePrice,
                        }));
                      } else {
                        const pkg = Number(form.purchasePrice) || 0;
                        setForm((prev) => ({
                          ...prev,
                          weightPerPackage: wpp,
                          costKilo:
                            w > 0 && pkg > 0
                              ? String(Math.round(pkg / w))
                              : prev.costKilo,
                        }));
                      }
                    }}
                    placeholder="مثلاً ۵۰"
                  />
                </div>
                <div>
                  <label className="form-label">حالت فروش</label>
                  <select
                    className="form-input"
                    value={form.unitMode}
                    onChange={(e) =>
                      setForm({ ...form, unitMode: e.target.value as 'package' | 'kilo' })
                    }
                  >
                    <option value="package">بسته</option>
                    <option value="kilo">کیلو</option>
                  </select>
                </div>
              </div>

              <div className="rounded-xl border border-stone-200 bg-stone-50/80 p-3 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-stone-700">قیمت پایه / تمام‌شده</p>
                  <div className="flex rounded-lg overflow-hidden border border-stone-200 text-xs">
                    <button
                      type="button"
                      className={`px-3 py-1.5 ${form.costInputMode === 'package' ? 'bg-blue-600 text-white' : 'bg-white text-stone-600'}`}
                      onClick={() => setForm({ ...form, costInputMode: 'package' })}
                    >
                      به بسته
                    </button>
                    <button
                      type="button"
                      className={`px-3 py-1.5 ${form.costInputMode === 'kilo' ? 'bg-blue-600 text-white' : 'bg-white text-stone-600'}`}
                      onClick={() => setForm({ ...form, costInputMode: 'kilo' })}
                      disabled={!form.weightPerPackage}
                      title={!form.weightPerPackage ? 'اول وزن بسته را وارد کنید' : undefined}
                    >
                      به کیلو
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="form-label">قیمت پایه هر بسته *</label>
                    <input
                      required
                      type="number"
                      min={0}
                      className="form-input"
                      value={form.purchasePrice}
                      onChange={(e) => syncCostFromPackage(e.target.value)}
                      disabled={form.costInputMode === 'kilo'}
                    />
                  </div>
                  <div>
                    <label className="form-label">قیمت پایه هر کیلو</label>
                    <input
                      type="number"
                      min={0}
                      className="form-input"
                      placeholder="مثلاً ۲۰۰۰۰۰"
                      value={form.costKilo}
                      onChange={(e) => syncCostFromKilo(e.target.value)}
                      disabled={form.costInputMode === 'package' || !form.weightPerPackage}
                    />
                    {!form.weightPerPackage && (
                      <p className="text-[10px] text-stone-400 mt-0.5">
                        برای ورود کیلویی، وزن بسته را وارد کنید
                      </p>
                    )}
                  </div>
                </div>
                {editing?.lastPurchasePrice != null && editing.lastPurchasePrice > 0 && (
                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-600">
                    <span>
                      آخرین خرید:{' '}
                      <strong>{editing.lastPurchasePrice.toLocaleString('fa-IR')}</strong> تومان/بسته
                      {form.weightPerPackage && (
                        <>
                          {' '}
                          (
                          {Math.round(
                            editing.lastPurchasePrice / Number(form.weightPerPackage),
                          ).toLocaleString('fa-IR')}{' '}
                          /کیلو)
                        </>
                      )}
                    </span>
                    <button
                      type="button"
                      onClick={applyLastPurchase}
                      className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 font-medium hover:bg-amber-200"
                    >
                      استفاده از آخرین خرید
                    </button>
                  </div>
                )}
                <p className="text-[11px] text-stone-500">
                  بعد از فاکتور خرید، قیمت پایه به‌صورت میانگین موزون به‌روز می‌شود. برای جایگزین کردن با
                  آخرین خرید از دکمه بالا استفاده کنید. هر زمان هم می‌توانید دستی تغییر دهید.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                <div>
                  <label className="form-label">٪ عمده</label>
                  <input
                    type="number"
                    className="form-input"
                    value={form.wholesalePercentage}
                    onChange={(e) => onPct('wholesale', e.target.value)}
                  />
                </div>
                <div>
                  <label className="form-label">٪ سوپرمارکتی</label>
                  <input
                    type="number"
                    className="form-input"
                    value={form.supermarketPercentage}
                    onChange={(e) => onPct('supermarket', e.target.value)}
                  />
                </div>
                <div>
                  <label className="form-label">٪ تکی</label>
                  <input
                    type="number"
                    className="form-input"
                    value={form.retailPercentage}
                    onChange={(e) => onPct('retail', e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                <div>
                  <label className="form-label">
                    قیمت عمده {form.unitMode === 'kilo' ? '(هر کیلو)' : '(هر بسته)'}
                  </label>
                  <input
                    type="number"
                    className="form-input"
                    value={form.wholesalePrice}
                    onChange={(e) => setForm({ ...form, wholesalePrice: e.target.value })}
                  />
                  {form.unitMode !== 'kilo' &&
                    form.weightPerPackage &&
                    Number(form.wholesalePrice) > 0 && (
                      <p className="text-[11px] text-stone-500 mt-1">
                        ={' '}
                        {Math.round(
                          Number(form.wholesalePrice) / Number(form.weightPerPackage),
                        ).toLocaleString('fa-IR')}{' '}
                        تومان / کیلو
                      </p>
                    )}
                </div>
                <div>
                  <label className="form-label">
                    قیمت سوپرمارکتی {form.unitMode === 'kilo' ? '(هر کیلو)' : '(هر بسته)'}
                  </label>
                  <input
                    type="number"
                    className="form-input"
                    value={form.supermarketPrice}
                    onChange={(e) => setForm({ ...form, supermarketPrice: e.target.value })}
                  />
                  {form.unitMode !== 'kilo' &&
                    form.weightPerPackage &&
                    Number(form.supermarketPrice) > 0 && (
                      <p className="text-[11px] text-stone-500 mt-1">
                        ={' '}
                        {Math.round(
                          Number(form.supermarketPrice) / Number(form.weightPerPackage),
                        ).toLocaleString('fa-IR')}{' '}
                        تومان / کیلو
                      </p>
                    )}
                </div>
                <div>
                  <label className="form-label">
                    قیمت تکی {form.unitMode === 'kilo' ? '(هر کیلو)' : '(هر بسته)'}
                  </label>
                  <input
                    type="number"
                    className="form-input"
                    value={form.retailPrice}
                    onChange={(e) => setForm({ ...form, retailPrice: e.target.value })}
                  />
                  {form.unitMode !== 'kilo' &&
                    form.weightPerPackage &&
                    Number(form.retailPrice) > 0 && (
                      <p className="text-[11px] text-stone-500 mt-1">
                        ={' '}
                        {Math.round(
                          Number(form.retailPrice) / Number(form.weightPerPackage),
                        ).toLocaleString('fa-IR')}{' '}
                        تومان / کیلو
                      </p>
                    )}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div>
                  <label className="form-label">واحد نمایش</label>
                  <input
                    className="form-input"
                    value={form.unit}
                    onChange={(e) => setForm({ ...form, unit: e.target.value })}
                    placeholder="بسته / کیسه / کیلو"
                  />
                </div>
                <div>
                  <label className="form-label">موجودی (از فاکتور خرید)</label>
                  <input
                    type="number"
                    className="form-input bg-stone-100"
                    value={editing ? form.stock : '0'}
                    disabled
                    readOnly
                  />
                  <p className="text-[11px] text-stone-400 mt-1">
                    موجودی دستی نیست — با ثبت فاکتور خرید اضافه می‌شود
                  </p>
                </div>
                <div>
                  <label className="form-label">حداقل موجودی</label>
                  <input
                    type="number"
                    className="form-input"
                    value={form.minStock}
                    onChange={(e) => setForm({ ...form, minStock: e.target.value })}
                  />
                </div>
              </div>

              {form.weightPerPackage && Number(form.weightPerPackage) > 0 && (
                <div className="rounded-xl bg-blue-50 border border-blue-100 px-3 py-2 text-sm space-y-1">
                  <p className="font-medium text-blue-900">قیمت هر کیلو</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-blue-950">
                    {Number(form.purchasePrice) > 0 && (
                      <span>
                        تمام‌شده:{' '}
                        <strong>
                          {Math.round(
                            Number(form.purchasePrice) / Number(form.weightPerPackage),
                          ).toLocaleString('fa-IR')}
                        </strong>
                      </span>
                    )}
                    {Number(form.wholesalePrice) > 0 && (
                      <span>
                        عمده:{' '}
                        <strong>
                          {Math.round(
                            Number(form.wholesalePrice) / Number(form.weightPerPackage),
                          ).toLocaleString('fa-IR')}
                        </strong>
                      </span>
                    )}
                    {Number(form.retailPrice) > 0 && (
                      <span>
                        تکی:{' '}
                        <strong>
                          {Math.round(
                            Number(form.retailPrice) / Number(form.weightPerPackage),
                          ).toLocaleString('fa-IR')}
                        </strong>
                      </span>
                    )}
                    {Number(form.supermarketPrice) > 0 && (
                      <span>
                        سوپرمارکت:{' '}
                        <strong>
                          {Math.round(
                            Number(form.supermarketPrice) / Number(form.weightPerPackage),
                          ).toLocaleString('fa-IR')}
                        </strong>
                      </span>
                    )}
                  </div>
                </div>
              )}

              <label className="flex items-center gap-3 cursor-pointer select-none rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
                <input
                  type="checkbox"
                  checked={form.hideFromCatalog}
                  onChange={(e) => setForm({ ...form, hideFromCatalog: e.target.checked })}
                  className="w-4 h-4 accent-amber-600"
                />
                <div>
                  <p className="text-sm font-semibold text-amber-900">مخفی از کاتالوگ و سایت</p>
                  <p className="text-xs text-amber-700">موجودی دارد ولی در سایت و کاتالوگ نمایش داده نمی‌شود</p>
                </div>
              </label>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary flex-1">
                  انصراف
                </button>
                <button type="submit" disabled={submitting || uploading} className="btn btn-primary flex-1">
                  {submitting ? '...' : 'ذخیره'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
