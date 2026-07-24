'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { mediaUrl, formatMoney } from '@/lib/media';

export type CatalogProduct = {
  _id: string;
  name: string;
  image?: string;
  purchasePrice: number;
  wholesalePrice?: number;
  retailPrice?: number;
  supermarketPrice?: number;
  wholesalePercentage?: number;
  retailPercentage?: number;
  supermarketPercentage?: number;
  weightPerPackage?: number;
  unitMode?: 'package' | 'kilo';
  unit?: string;
  category?: { _id: string; name: string };
  isActive?: boolean;
  hideFromCatalog?: boolean;
};

function pkgPrice(
  p: CatalogProduct,
  kind: 'wholesale' | 'retail' | 'supermarket',
): number {
  if (kind === 'wholesale') {
    return (
      p.wholesalePrice ||
      Math.round(p.purchasePrice * (1 + (p.wholesalePercentage || 0) / 100))
    );
  }
  if (kind === 'retail') {
    return (
      p.retailPrice ||
      Math.round(p.purchasePrice * (1 + (p.retailPercentage || 0) / 100))
    );
  }
  return (
    p.supermarketPrice ||
    p.retailPrice ||
    Math.round(
      p.purchasePrice * (1 + (p.supermarketPercentage || p.retailPercentage || 0) / 100),
    )
  );
}

function perKgPrice(p: CatalogProduct, pkg: number): number {
  if (!(pkg > 0)) return 0;
  if (p.unitMode === 'kilo') return Math.round(pkg);
  const w = Number(p.weightPerPackage) || 0;
  if (w > 0) return Math.round(pkg / w);
  return 0;
}

type Props = {
  /** لینک برگشت در هدر */
  backHref?: string;
  backLabel?: string;
  /** اگر باشد، روی هر کارت دکمه ثبت فاکتور می‌آید */
  invoiceHrefFor?: (productId: string) => string;
  subtitle?: string;
};

export function PriceCatalog({
  backHref,
  backLabel = 'بازگشت',
  invoiceHrefFor,
  subtitle = 'قیمت بسته‌ای: عمده · سوپرمارکت · تکی — زیر هر کدام قیمت هر کیلو',
}: Props) {
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        setProducts(
          Array.isArray(data)
            ? data.filter((p: CatalogProduct) => p.isActive !== false && !p.hideFromCatalog)
            : [],
        );
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const list = useMemo(() => {
    const s = q.trim();
    if (!s) return products;
    return products.filter((p) => p.name.includes(s) || p.category?.name?.includes(s));
  }, [products, q]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 print:hidden">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">کاتالوگ محصولات</h1>
          <p className="text-sm text-stone-500 mt-1">{subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {backHref && (
            <Link href={backHref} className="btn btn-secondary text-sm">
              {backLabel}
            </Link>
          )}
          <button type="button" className="btn btn-primary text-sm" onClick={() => window.print()}>
            چاپ / PDF
          </button>
        </div>
      </div>

      <div className="print:hidden">
        <input
          className="form-input max-w-md"
          placeholder="جستجوی محصول…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      <div className="hidden print:block text-center mb-6">
        <h1 className="text-2xl font-black">آریو قند — کاتالوگ قیمت</h1>
        <p className="text-sm text-stone-500 mt-1">قیمت بسته و زیر آن هر کیلو</p>
      </div>

      {loading ? (
        <p className="text-sm text-stone-400">بارگذاری…</p>
      ) : list.length === 0 ? (
        <p className="text-sm text-stone-400">محصولی نیست</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 print:grid-cols-3 print:gap-4">
          {list.map((p) => {
            const img = mediaUrl(p.image);
            const wholesalePkg = pkgPrice(p, 'wholesale');
            const retailPkg = pkgPrice(p, 'retail');
            const supermarketPkg = pkgPrice(p, 'supermarket');
            const wholesale = perKgPrice(p, wholesalePkg);
            const retail = perKgPrice(p, retailPkg);
            const supermarket = perKgPrice(p, supermarketPkg);
            return (
              <article
                key={p._id}
                className="rounded-2xl border border-stone-200 bg-white overflow-hidden break-inside-avoid"
              >
                <div className="aspect-square bg-stone-100 relative">
                  {img ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={img} alt={p.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-stone-300 text-4xl font-black">
                      ق
                    </div>
                  )}
                </div>
                <div className="p-3 space-y-2">
                  <h2 className="font-bold text-sm leading-snug line-clamp-2 text-stone-900">
                    {p.name}
                  </h2>
                  {p.weightPerPackage ? (
                    <p className="text-[11px] text-stone-400">هر بسته {p.weightPerPackage} کیلو</p>
                  ) : null}
                  <div className="space-y-1.5 text-xs">
                    {(
                      [
                        {
                          key: 'wholesale',
                          label: 'عمده',
                          pkg: wholesalePkg,
                          kg: wholesale,
                          box: 'bg-stone-50',
                          labelCls: 'text-stone-600',
                          valueCls: 'text-stone-900',
                        },
                        {
                          key: 'supermarket',
                          label: 'سوپرمارکت',
                          pkg: supermarketPkg,
                          kg: supermarket,
                          box: 'bg-amber-50',
                          labelCls: 'text-amber-800',
                          valueCls: 'text-amber-950',
                        },
                        {
                          key: 'retail',
                          label: 'تکی',
                          pkg: retailPkg,
                          kg: retail,
                          box: 'bg-emerald-50',
                          labelCls: 'text-emerald-800',
                          valueCls: 'text-emerald-950',
                        },
                      ] as const
                    ).map((row) => (
                      <div key={row.key} className={`rounded-lg ${row.box} px-2.5 py-1.5`}>
                        <div className="flex justify-between items-baseline gap-1">
                          <span className={row.labelCls}>{row.label} (بسته)</span>
                          <span className={`font-bold tabular-nums ${row.valueCls}`}>
                            {row.pkg > 0 ? formatMoney(row.pkg) : '—'}
                          </span>
                        </div>
                        <div className="flex justify-between items-baseline gap-1 mt-0.5 text-[11px] opacity-80">
                          <span className={row.labelCls}>هر کیلو</span>
                          <span className={`font-semibold tabular-nums ${row.valueCls}`}>
                            {row.kg > 0 ? formatMoney(row.kg) : '—'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  {invoiceHrefFor && (
                    <Link
                      href={invoiceHrefFor(p._id)}
                      className="btn btn-secondary w-full text-xs !py-1.5 print:hidden"
                    >
                      ثبت فاکتور
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <style jsx global>{`
        @media print {
          nav,
          aside,
          header,
          .print\\:hidden {
            display: none !important;
          }
          body {
            background: white !important;
          }
        }
      `}</style>
    </div>
  );
}
