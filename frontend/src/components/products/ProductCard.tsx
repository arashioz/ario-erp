'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import type { DemoProduct } from '@/lib/data/demo';
import { categoryLabels } from '@/lib/data/demo';
import { formatPrice } from '@/lib/currency/config';
import { cn } from '@/lib/cn';

export function ProductCard({ product, index = 0 }: { product: DemoProduct; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <Link href={`/products/${product.slug}`} className="block">
        <div
          className={cn(
            'relative aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--border)] bg-gradient-to-br',
            product.imageGradient,
            'transition-transform duration-500 group-hover:scale-[1.015]',
          )}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.45),transparent_55%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_55%)]" />
          <div className="absolute bottom-4 right-4 left-4 flex justify-between items-end">
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-black/50 text-white backdrop-blur">
              {categoryLabels[product.category]}
            </span>
            {!product.inStock && (
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-red-500/90 text-white">
                ناموجود
              </span>
            )}
          </div>
        </div>
        <div className="pt-4 space-y-1.5">
          <h3 className="font-semibold text-[var(--fg)] tracking-tight group-hover:text-[var(--accent)] transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-[var(--muted)] line-clamp-2">{product.shortDescription}</p>
          <p className="text-sm font-medium text-[var(--fg)] pt-1">
            از {formatPrice(product.priceFrom)}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}
