'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { cn } from '@/lib/cn';

const nav = [
  { href: '/account', label: 'داشبورد' },
  { href: '/account/orders', label: 'سفارش‌ها' },
  { href: '/account/invoices', label: 'فاکتورها' },
  { href: '/account/favorites', label: 'علاقه‌مندی‌ها' },
  { href: '/account/profile', label: 'پروفایل' },
];

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('ario-customer')) {
      router.replace('/login');
      return;
    }
    setReady(true);
  }, [router]);

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-8 w-8 rounded-full border-2 border-[var(--accent)] border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <aside className="md:w-64 border-b md:border-b-0 md:border-l border-[var(--border)] bg-[var(--surface)] md:min-h-screen p-5 shrink-0">
        <div className="flex items-center justify-between mb-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="h-9 w-9 rounded-xl bg-[var(--fg)] text-[var(--bg)] flex items-center justify-center font-black text-sm">
              آ
            </span>
            <div>
              <p className="font-bold text-sm">پنل مشتری</p>
              <p className="text-[10px] text-[var(--muted)]">نسخه دمو</p>
            </div>
          </Link>
          <ThemeToggle />
        </div>
        <nav className="flex md:flex-col gap-1 overflow-x-auto pb-2 md:pb-0">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'px-3 py-2.5 rounded-xl text-sm whitespace-nowrap transition-colors',
                  active
                    ? 'bg-[var(--fg)] text-[var(--bg)] font-semibold'
                    : 'text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--fg)]',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <button
          type="button"
          onClick={() => {
            localStorage.removeItem('ario-customer');
            router.push('/login');
          }}
          className="hidden md:block mt-8 text-sm text-[var(--muted)] hover:text-[var(--fg)]"
        >
          خروج
        </button>
      </aside>
      <main className="flex-1 p-5 md:p-8">{children}</main>
    </div>
  );
}
