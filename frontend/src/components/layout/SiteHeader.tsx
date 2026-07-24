'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const links = [
  { href: '/', label: 'خانه' },
  { href: '/products', label: 'محصولات' },
  { href: '/about', label: 'درباره ما' },
  { href: '/contact', label: 'تماس' },
  { href: '/wholesale', label: 'ثبت‌نام عمده' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-5 md:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <span className="h-9 w-9 rounded-xl bg-[var(--fg)] text-[var(--bg)] flex items-center justify-center font-black text-sm tracking-tight">
            آ
          </span>
          <div className="leading-tight">
            <p className="font-bold text-sm tracking-tight">آریو قند</p>
            <p className="text-[10px] text-[var(--muted)] hidden sm:block">عمده‌فروشی لوکس قند و شکر</p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-3.5 py-2 rounded-full text-sm transition-colors',
                  active
                    ? 'bg-[var(--surface-2)] text-[var(--fg)] font-semibold'
                    : 'text-[var(--muted)] hover:text-[var(--fg)]',
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button href="/login" variant="ghost" size="sm" className="hidden sm:inline-flex">
            ورود مشتری
          </Button>
          <Button href="/wholesale" variant="accent" size="sm" className="hidden md:inline-flex">
            درخواست عمده
          </Button>
          <button
            type="button"
            className="lg:hidden h-9 w-9 rounded-full border border-[var(--border)] flex items-center justify-center"
            onClick={() => setOpen((v) => !v)}
            aria-label="منو"
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-[var(--border)]"
          >
            <div className="px-5 py-4 flex flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-sm text-[var(--fg)] hover:bg-[var(--surface-2)]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm text-[var(--muted)]"
              >
                ورود مشتری
              </Link>
              <Link
                href="/admin/login"
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm text-[var(--muted)]"
              >
                ورود ادمین
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
