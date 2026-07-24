'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { MarketerAuthProvider, useMarketerAuth } from '@/context/MarketerAuthContext';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import {
  LayoutDashboard,
  Search,
  LogOut,
  ShoppingCart,
  PhoneCall,
  Images,
  FileText,
} from 'lucide-react';
import '../admin/admin-theme.css';

const nav = [
  { href: '/marketer', label: 'داشبورد', icon: LayoutDashboard },
  { href: '/marketer/invoice', label: 'فاکتور', icon: ShoppingCart },
  { href: '/marketer/catalog', label: 'کاتالوگ', icon: Images },
  { href: '/marketer/invoices', label: 'فاکتورها', icon: FileText },
  { href: '/marketer/follow-ups', label: 'یادآور', icon: PhoneCall },
  { href: '/marketer/customers', label: 'مشتری', icon: Search },
];

function MarketerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, loading, logout, marketer } = useMarketerAuth();
  const isLogin = pathname === '/marketer/login';

  useEffect(() => {
    if (!isLogin && !loading && !isAuthenticated) {
      router.push('/marketer/login');
    }
  }, [isLogin, loading, isAuthenticated, router]);

  if (isLogin) return <>{children}</>;

  if (loading) {
    return (
      <div className="admin-app flex min-h-screen items-center justify-center" dir="rtl">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-[var(--accent)] border-t-transparent" />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <div className="admin-app min-h-screen" dir="rtl">
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4 min-w-0">
            <Link href="/marketer" className="font-bold text-[var(--fg)] shrink-0">
              پنل بازاریاب
            </Link>
            <nav className="hidden lg:flex gap-1 overflow-x-auto">
              {nav.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm whitespace-nowrap ${
                      active
                        ? 'bg-[var(--accent)]/10 text-[var(--accent)] font-semibold'
                        : 'text-[var(--muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    <Icon size={14} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-[var(--muted)] hidden sm:inline">{marketer?.name}</span>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => {
                logout();
                router.push('/marketer/login');
              }}
              className="inline-flex items-center gap-1 text-xs text-[var(--muted)] hover:text-[var(--fg)]"
            >
              <LogOut size={14} />
              خروج
            </button>
          </div>
        </div>
        <div className="lg:hidden border-t border-[var(--border)] px-2 py-2 flex gap-1 overflow-x-auto">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-xs px-3 py-1.5 rounded-lg whitespace-nowrap ${
                pathname === item.href ? 'bg-[var(--accent)] text-white' : 'bg-[var(--surface-2)]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
    </div>
  );
}

export default function MarketerLayout({ children }: { children: React.ReactNode }) {
  return (
    <MarketerAuthProvider>
      <MarketerShell>{children}</MarketerShell>
    </MarketerAuthProvider>
  );
}
