'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Container, Section, Eyebrow, Heading, Subcopy } from '@/components/ui/Section';
import { formatPrice } from '@/lib/currency/config';
import { mediaUrl } from '@/lib/media';
import { cn } from '@/lib/cn';

type ApiProduct = {
  _id: string;
  name: string;
  stock: number;
  unit?: string;
  wholesalePrice?: number;
  retailPrice?: number;
  purchasePrice?: number;
  weightPerPackage?: number;
  image?: string;
  category?: { _id: string; name: string } | string;
  isActive?: boolean;
  hideFromCatalog?: boolean;
};

type ApiCategory = { _id: string; name: string };

export function ProductsCatalog() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [categories, setCategories] = useState<ApiCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(initialCat);
  const [inStockOnly, setInStockOnly] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [pRes, cRes] = await Promise.all([fetch('/api/products'), fetch('/api/categories')]);
        const pData = await pRes.json();
        const cData = await cRes.json();
        setProducts(
          Array.isArray(pData)
            ? pData.filter((p: ApiProduct) => p.isActive !== false && !p.hideFromCatalog)
            : [],
        );
        setCategories(Array.isArray(cData) ? cData : []);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const catId = typeof p.category === 'object' ? p.category?._id : p.category;
      if (category !== 'all' && catId !== category) return false;
      if (inStockOnly && !(p.stock > 0)) return false;
      if (query.trim() && !p.name.includes(query.trim())) return false;
      return true;
    });
  }, [products, category, inStockOnly, query]);

  const priceOf = (p: ApiProduct) =>
    p.wholesalePrice || p.retailPrice || p.purchasePrice || 0;

  return (
    <Section className="!pt-12">
      <Container>
        <Eyebrow>Catalog</Eyebrow>
        <Heading>محصولات عمده</Heading>
        <Subcopy className="mt-3 mb-10">کاتالوگ زنده از انبار آریو — قیمت و موجودی واقعی.</Subcopy>

        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجوی محصول…"
            className="flex-1 h-12 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 text-sm outline-none focus:ring-2 focus:ring-[var(--ring)]"
          />
          <label className="inline-flex items-center gap-2 h-12 px-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-sm text-[var(--muted)] cursor-pointer">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="accent-[var(--accent)]"
            />
            فقط موجود
          </label>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={cn(
              'px-4 py-2 rounded-full text-sm border transition-colors',
              category === 'all'
                ? 'bg-[var(--fg)] text-[var(--bg)] border-transparent'
                : 'border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)]',
            )}
          >
            همه
          </button>
          {categories.map((c) => (
            <button
              key={c._id}
              type="button"
              onClick={() => setCategory(c._id)}
              className={cn(
                'px-4 py-2 rounded-full text-sm border transition-colors',
                category === c._id
                  ? 'bg-[var(--fg)] text-[var(--bg)] border-transparent'
                  : 'border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)]',
              )}
            >
              {c.name}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="text-sm text-[var(--muted)]">بارگذاری محصولات…</p>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-[var(--muted)]">محصولی یافت نشد.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((p) => {
              const img = mediaUrl(p.image);
              const price = priceOf(p);
              const wpp = Number(p.weightPerPackage) || 0;
              const catName =
                typeof p.category === 'object' ? p.category?.name : undefined;
              return (
                <article
                  key={p._id}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] bg-gradient-to-br from-amber-50 to-stone-100 relative">
                    {img ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={img} alt={p.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-[var(--muted)] text-sm">
                        بدون تصویر
                      </div>
                    )}
                    {catName && (
                      <span className="absolute bottom-3 right-3 text-[11px] px-2.5 py-1 rounded-full bg-black/50 text-white">
                        {catName}
                      </span>
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col gap-1">
                    <h3 className="font-semibold text-[var(--fg)]">{p.name}</h3>
                    <p className="text-sm font-medium">
                      از {formatPrice(price)}
                      {p.unit ? ` / ${p.unit}` : ''}
                    </p>
                    {wpp > 0 && (
                      <p className="text-xs text-[var(--muted)]">
                        {wpp} کیلو/بسته · کیلویی ≈{' '}
                        {formatPrice(Math.round(price / wpp))}
                      </p>
                    )}
                    <p className="text-xs text-[var(--muted)]">موجودی: {p.stock}</p>
                    <Link
                      href="/#buy"
                      className="mt-auto pt-3 text-sm font-semibold text-[var(--accent)]"
                    >
                      سفارش سریع →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </Container>
    </Section>
  );
}
