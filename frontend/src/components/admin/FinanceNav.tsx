'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/admin/official-invoices', label: 'فاکتور رسمی' },
  { href: '/admin/proforma-invoices', label: 'پیش‌فاکتور' },
  { href: '/admin/tax', label: 'مالیات و VAT' },
  { href: '/admin/moodian', label: 'سامانه مودیان' },
  { href: '/admin/company', label: 'اطلاعات شرکت' },
];

export function FinanceNav() {
  const pathname = usePathname();
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {links.map((l) => {
        const active = pathname === l.href || pathname.startsWith(l.href + '/');
        return (
          <Link
            key={l.href}
            href={l.href}
            className={`px-3 py-1.5 rounded-lg text-sm border ${
              active
                ? 'bg-[var(--accent)] text-white border-transparent'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--fg)]'
            }`}
          >
            {l.label}
          </Link>
        );
      })}
    </div>
  );
}
