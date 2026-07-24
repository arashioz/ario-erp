'use client';

import { useEffect, useMemo, useState } from 'react';
import { CartProvider, useCart, type CartProduct } from '@/context/CartContext';
import { Container, Section, Eyebrow, Heading, Subcopy } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';

const RETAIL_MAX_KG = 1000; // زیر ۱ تن = خرد
const WHOLESALE_MIN_KG = 2000; // از ۲ تن به بالا = عمده

function ShopInner() {
  const { lines, add, setQty, remove, clear, totalQty, totalAmount } = useCart();
  const [products, setProducts] = useState<CartProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [form, setForm] = useState({
    customerPhone: '',
    notes: '',
  });

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        setProducts(Array.isArray(data) ? data : []);
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const totalKg = useMemo(
    () =>
      lines.reduce((s, l) => {
        const wpp = Number(l.product.weightPerPackage) || 0;
        return s + (wpp > 0 ? l.quantity * wpp : 0);
      }, 0),
    [lines],
  );

  const purchaseType = useMemo((): 'retail' | 'wholesale' | 'invalid' | 'unknown' => {
    if (totalKg <= 0) return 'unknown';
    if (totalKg < RETAIL_MAX_KG) return 'retail';
    if (totalKg >= WHOLESALE_MIN_KG) return 'wholesale';
    return 'invalid';
  }, [totalKg]);

  const submitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.customerPhone.trim()) {
      alert('شماره موبایل الزامی است');
      return;
    }
    if (lines.length === 0) {
      alert('سبد خرید خالی است');
      return;
    }
    if (purchaseType === 'invalid') {
      alert(
        `وزن سفارش ${Math.round(totalKg).toLocaleString('fa-IR')} کیلو است. خرد زیر ۱ تن و عمده از ۲ تن به بالاست.`,
      );
      return;
    }
    if (purchaseType === 'unknown') {
      alert('برای محصولات وزن‌دار (کیلو در بسته) را در پنل تعریف کنید یا مقدار کافی انتخاب کنید');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerPhone: form.customerPhone.trim(),
          type: purchaseType,
          notes: form.notes || undefined,
          source: 'storefront',
          items: lines.map((l) => ({
            productId: l.product._id,
            quantity: l.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.message || 'خطا در ثبت سفارش');
        return;
      }
      setDone(data.orderNumber || 'ثبت شد');
      clear();
      setCheckoutOpen(false);
      setForm({
        customerPhone: '',
        notes: '',
      });
    } catch {
      alert('خطا در ثبت سفارش');
    } finally {
      setSubmitting(false);
    }
  };

  const typeLabel =
    purchaseType === 'wholesale'
      ? 'عمده'
      : purchaseType === 'retail'
        ? 'خرد'
        : purchaseType === 'invalid'
          ? 'بازه نامعتبر (۱–۲ تن)'
          : '—';

  return (
    <Section id="buy" className="!pt-4">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <Eyebrow>خرید سریع</Eyebrow>
            <Heading>سفارش فقط با شماره موبایل</Heading>
            <Subcopy>
              سبد را پر کنید و با شماره ثبت کنید. خرد زیر ۱ تن · عمده از ۲ تن به بالا.
            </Subcopy>
          </div>
          <button
            type="button"
            onClick={() => setCheckoutOpen(true)}
            disabled={totalQty === 0}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--fg)] text-[var(--bg)] px-5 py-3 text-sm font-semibold disabled:opacity-40"
          >
            سبد ({totalQty.toLocaleString('fa-IR')}) · {totalAmount.toLocaleString('fa-IR')} ت
          </button>
        </div>

        <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
            <p className="font-semibold text-[var(--fg)]">خرید خرد</p>
            <p className="text-[var(--muted)] mt-1">کمتر از ۱ تن (زیر ۱۰۰۰ کیلوگرم)</p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
            <p className="font-semibold text-[var(--fg)]">خرید عمده</p>
            <p className="text-[var(--muted)] mt-1">از ۲ تن به بالا (۲۰۰۰ کیلوگرم و بیشتر)</p>
          </div>
        </div>

        {done && (
          <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            سفارش شما ثبت شد · شماره: <span className="font-mono font-bold">{done}</span>
            <button type="button" className="mr-3 underline" onClick={() => setDone(null)}>
              بستن
            </button>
          </div>
        )}

        {loading ? (
          <p className="text-[var(--muted)] text-sm">در حال بارگذاری محصولات…</p>
        ) : products.length === 0 ? (
          <p className="text-[var(--muted)] text-sm">محصولی برای فروش آنلاین موجود نیست.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((p) => {
              const price = p.wholesalePrice || p.retailPrice || p.purchasePrice || 0;
              const wpp = Number(p.weightPerPackage) || 0;
              const perKg = wpp > 0 && price > 0 ? Math.round(price / wpp) : 0;
              return (
                <div
                  key={p._id}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 flex flex-col gap-3"
                >
                  <div className="flex-1">
                    <p className="font-semibold text-[var(--fg)]">{p.name}</p>
                    <p className="text-sm text-[var(--muted)] mt-1">
                      {price.toLocaleString('fa-IR')} تومان
                      {p.unit ? ` / ${p.unit}` : ''}
                    </p>
                    {wpp > 0 && (
                      <p className="text-xs text-[var(--muted)] mt-1">
                        هر بسته {wpp} کیلو
                        {perKg > 0 && <> · کیلویی ≈ {perKg.toLocaleString('fa-IR')} ت</>}
                      </p>
                    )}
                    {typeof p.stock === 'number' && (
                      <p className="text-xs text-[var(--muted)] mt-1">موجودی: {p.stock}</p>
                    )}
                  </div>
                  <Button type="button" variant="secondary" size="sm" onClick={() => add(p, 1)}>
                    افزودن به سبد
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </Container>

      {checkoutOpen && (
        <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
              <h3 className="font-bold">تکمیل سفارش</h3>
              <button
                type="button"
                className="text-sm text-[var(--muted)]"
                onClick={() => setCheckoutOpen(false)}
              >
                بستن
              </button>
            </div>
            <form onSubmit={submitOrder} className="p-5 space-y-4">
              <div className="space-y-2 max-h-40 overflow-y-auto text-sm">
                {lines.map((l) => {
                  const wpp = Number(l.product.weightPerPackage) || 0;
                  return (
                    <div key={l.product._id} className="flex items-center justify-between gap-2">
                      <span className="flex-1 truncate">
                        {l.product.name}
                        {wpp > 0 && (
                          <span className="text-[var(--muted)] text-xs block">
                            {(l.quantity * wpp).toLocaleString('fa-IR')} کیلو
                          </span>
                        )}
                      </span>
                      <input
                        type="number"
                        min={1}
                        className="form-input w-16 !py-1 text-center"
                        value={l.quantity}
                        onChange={(e) => setQty(l.product._id, Number(e.target.value) || 0)}
                      />
                      <button
                        type="button"
                        className="text-red-600 text-xs"
                        onClick={() => remove(l.product._id)}
                      >
                        حذف
                      </button>
                    </div>
                  );
                })}
              </div>

              <div
                className={`rounded-xl px-3 py-2 text-sm ${
                  purchaseType === 'invalid'
                    ? 'bg-red-50 text-red-800 border border-red-100'
                    : 'bg-amber-50 text-amber-950 border border-amber-100'
                }`}
              >
                <p>
                  وزن کل سبد:{' '}
                  <strong>{Math.round(totalKg).toLocaleString('fa-IR')}</strong> کیلو · نوع خرید:{' '}
                  <strong>{typeLabel}</strong>
                </p>
                <p className="text-xs mt-1 opacity-80">
                  خرد &lt; ۱ تن · عمده ≥ ۲ تن · بین ۱ تا ۲ تن قابل ثبت نیست
                </p>
              </div>

              <p className="font-bold text-sm">جمع: {totalAmount.toLocaleString('fa-IR')} تومان</p>
              <div>
                <label className="form-label">شماره موبایل *</label>
                <input
                  className="form-input"
                  dir="ltr"
                  required
                  value={form.customerPhone}
                  onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                  placeholder="09xxxxxxxxx"
                />
              </div>
              <div>
                <label className="form-label">توضیحات (اختیاری)</label>
                <textarea
                  className="form-input"
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="آدرس یا توضیح تحویل…"
                />
              </div>
              <button
                type="submit"
                disabled={submitting || purchaseType === 'invalid' || purchaseType === 'unknown'}
                className="btn btn-primary w-full h-11 disabled:opacity-50"
              >
                {submitting ? 'در حال ثبت…' : `ثبت سفارش (${typeLabel})`}
              </button>
            </form>
          </div>
        </div>
      )}
    </Section>
  );
}

export function StorefrontBuy() {
  return (
    <CartProvider>
      <ShopInner />
    </CartProvider>
  );
}
