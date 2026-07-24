'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';

const groups = [
  {
    title: 'خلاصه',
    tabs: [
      { href: '/admin/accounting', label: 'داشبورد' },
      { href: '/admin/accounting/reports', label: 'گزارش‌ها' },
    ],
  },
  {
    title: 'نقد و بانک',
    tabs: [
      { href: '/admin/accounting/cashboxes', label: 'صندوق' },
      { href: '/admin/accounting/banks', label: 'بانک' },
      { href: '/admin/accounting/payments', label: 'پرداخت/رسید' },
    ],
  },
  {
    title: 'عملیات',
    tabs: [
      { href: '/admin/accounting/expenses', label: 'هزینه' },
      { href: '/admin/accounting/income', label: 'درآمد' },
      { href: '/admin/accounting/journal', label: 'اسناد' },
    ],
  },
  {
    title: 'دفاتر',
    tabs: [
      { href: '/admin/accounting/accounts', label: 'دفتر حساب‌ها' },
      { href: '/admin/accounting/ledger', label: 'دفتر کل' },
    ],
  },
];

export function AccountingNav() {
  const pathname = usePathname();
  return (
    <div className="mb-4 space-y-2 border-b border-[var(--border)] pb-3">
      {groups.map((g) => (
        <div key={g.title} className="flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-[var(--muted)] w-16 shrink-0">
            {g.title}
          </span>
          <div className="flex flex-wrap gap-1">
            {g.tabs.map((t) => {
              const active =
                t.href === '/admin/accounting'
                  ? pathname === t.href
                  : pathname.startsWith(t.href);
              return (
                <Link
                  key={t.href}
                  href={t.href}
                  className={cn(
                    'px-3 py-1.5 text-sm rounded-lg whitespace-nowrap',
                    active
                      ? 'bg-[var(--accent)] text-white font-semibold'
                      : 'text-[var(--muted)] hover:bg-[var(--surface-2)]',
                  )}
                >
                  {t.label}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
      <p className="text-[11px] text-[var(--muted)] pt-1">
        فاکتور خرید/فروش به‌صورت خودکار در دفتر کل ثبت می‌شود ·{' '}
        <Link href="/admin/purchase-invoices" className="text-blue-600 hover:underline">
          فاکتور خرید
        </Link>
        {' · '}
        <Link href="/admin/sales-invoices" className="text-blue-600 hover:underline">
          فاکتور فروش
        </Link>
      </p>
    </div>
  );
}
