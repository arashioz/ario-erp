import Link from 'next/link';
import { Container } from '@/components/ui/Section';
import { platformModules } from '@/lib/modules/registry';

const columns = [
  {
    title: 'محصولات',
    links: [
      { href: '/products', label: 'همه محصولات' },
      { href: '/products?category=loaf', label: 'قند کله' },
      { href: '/products?category=cube', label: 'قند حبه' },
      { href: '/products?category=industrial', label: 'صنعتی' },
    ],
  },
  {
    title: 'شرکت',
    links: [
      { href: '/about', label: 'درباره ما' },
      { href: '/contact', label: 'تماس' },
      { href: '/wholesale', label: 'همکاری عمده' },
      { href: '/login', label: 'پنل مشتری' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)] mt-auto">
      <Container className="py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="h-9 w-9 rounded-xl bg-[var(--fg)] text-[var(--bg)] flex items-center justify-center font-black text-sm">
                آ
              </span>
              <p className="font-bold tracking-tight">آریو قند</p>
            </div>
            <p className="text-sm text-[var(--muted)] max-w-sm leading-relaxed">
              پلتفرم عمده‌فروشی قند و شکر با تمرکز بر کیفیت، شفافیت قیمت و تجربه دیجیتال در سطح جهانی.
            </p>
            <p className="text-xs text-[var(--muted)]">
              آماده برای ماژول‌های آینده:{' '}
              {platformModules
                .slice(0, 4)
                .map((m) => m.nameFa)
                .join(' · ')}
              …
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="md:col-span-2 space-y-3">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--muted)]">
                {col.title}
              </p>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-[var(--fg)]/80 hover:text-[var(--accent)]">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--muted)]">
              تماس سریع
            </p>
            <p className="text-sm text-[var(--fg)]">۰۲۱-۹۱۰۰۰۰۰۰</p>
            <p className="text-sm text-[var(--muted)]">wholesale@arioqand.ir</p>
            <p className="text-sm text-[var(--muted)]">تهران، ایران</p>
            <Link href="/admin/login" className="inline-block text-xs text-[var(--muted)] hover:text-[var(--fg)] pt-2">
              ورود مدیریت →
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row justify-between gap-3 text-xs text-[var(--muted)]">
          <p>© {new Date().getFullYear()} آریو قند — نسخه دمو فاز ۱</p>
          <p>ساختار آماده برای چندزبانه، چندارز و ماژول‌های ERP</p>
        </div>
      </Container>
    </footer>
  );
}
