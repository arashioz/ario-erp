'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import type { DemoProduct } from '@/lib/data/demo';
import { categoryLabels } from '@/lib/data/demo';
import { formatPrice } from '@/lib/currency/config';
import { ProductCard } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/Button';
import { Container, Section, Eyebrow, Heading } from '@/components/ui/Section';
import { cn } from '@/lib/cn';

export function ProductDetailsView({
  product,
  related,
}: {
  product: DemoProduct;
  related: DemoProduct[];
}) {
  const [size, setSize] = useState(product.sizes[0]);
  const [gallery, setGallery] = useState(0);
  const slides = [0, 1, 2];

  return (
    <Section className="!pt-12">
      <Container>
        <div className="text-sm text-[var(--muted)] mb-8">
          <Link href="/products" className="hover:text-[var(--fg)]">
            محصولات
          </Link>
          <span className="mx-2">/</span>
          <span>{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
          <div>
            <div
              className={cn(
                'relative aspect-[4/3] rounded-[1.75rem] overflow-hidden border border-[var(--border)] bg-gradient-to-br mb-4',
                product.imageGradient,
              )}
            >
              <motion.div
                key={gallery}
                initial={{ opacity: 0.4, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.5),transparent_55%)]"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-4xl md:text-5xl font-black tracking-tighter text-[var(--fg)]/25">
                  {product.nameEn.split(' ')[0]}
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              {slides.map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setGallery(i)}
                  className={cn(
                    'h-20 flex-1 rounded-xl border bg-gradient-to-br transition-all',
                    product.imageGradient,
                    gallery === i ? 'border-[var(--accent)] ring-2 ring-[var(--ring)]' : 'border-[var(--border)] opacity-70',
                  )}
                />
              ))}
            </div>
          </div>

          <div>
            <Eyebrow>{categoryLabels[product.category]}</Eyebrow>
            <Heading className="!text-3xl md:!text-4xl mb-3">{product.name}</Heading>
            <p className="text-[var(--muted)] leading-relaxed mb-6">{product.description}</p>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 mb-6">
              <p className="text-sm text-[var(--muted)] mb-1">قیمت از (دمو)</p>
              <p className="text-2xl font-semibold tracking-tight">{formatPrice(product.priceFrom)}</p>
              <p className="text-xs text-[var(--muted)] mt-2">قیمت نهایی پس از درخواست پیش‌فاکتور اعلام می‌شود.</p>
            </div>

            <div className="mb-6">
              <p className="text-sm font-semibold mb-3">سایزهای موجود</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={cn(
                      'px-4 py-2 rounded-full text-sm border',
                      size === s
                        ? 'bg-[var(--fg)] text-[var(--bg)] border-transparent'
                        : 'border-[var(--border)] text-[var(--muted)]',
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-8 text-sm">
              <Spec label="وزن" value={product.weight} />
              <Spec label="بسته‌بندی" value={product.packaging} />
              <Spec label="خلوص" value={product.purity} />
              <Spec label="رطوبت" value={product.moisture} />
            </div>

            <div className="flex flex-wrap gap-3">
              <Button href="/wholesale" variant="accent" size="lg">
                درخواست پیش‌فاکتور
              </Button>
              <Button href="/contact" variant="secondary" size="lg">
                تماس با فروش
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <Eyebrow>Related</Eyebrow>
          <Heading className="mb-8">محصولات مرتبط</Heading>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[var(--border)] p-3 bg-[var(--surface)]">
      <p className="text-xs text-[var(--muted)] mb-1">{label}</p>
      <p className="font-medium text-[var(--fg)] leading-snug">{value}</p>
    </div>
  );
}
