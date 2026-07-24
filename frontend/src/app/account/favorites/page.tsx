import { products } from '@/lib/data/demo';
import { ProductCard } from '@/components/products/ProductCard';

export default function AccountFavoritesPage() {
  const favs = products.filter((p) => p.featured).slice(0, 3);
  return (
    <div className="max-w-5xl space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">علاقه‌مندی‌ها</h1>
      <p className="text-sm text-[var(--muted)]">محصولات ذخیره‌شده (دمو)</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {favs.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </div>
  );
}
