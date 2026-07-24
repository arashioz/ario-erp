'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { CommandPalette } from '@/components/admin/CommandPalette';
import { cn } from '@/lib/cn';
import './admin-theme.css';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  Target,
  FileText,
  BadgeCheck,
  Warehouse,
  Sparkles,
  PartyPopper,
  Truck,
  ArrowLeftRight,
  UserRound,
  ChevronLeft,
  Search,
  Bell,
  Plus,
  LogOut,
  PanelRightClose,
  PanelRightOpen,
  Globe,
  Menu,
  X,
  Database,
  Tags,
} from 'lucide-react';

type NavItem = { href: string; label: string; icon: typeof LayoutDashboard };

const mainNav: NavItem[] = [
  { href: '/admin', label: 'داشبورد', icon: LayoutDashboard },
  { href: '/admin/products', label: 'محصولات', icon: Package },
  { href: '/admin/catalog', label: 'کاتالوگ', icon: Package },
  { href: '/admin/categories', label: 'دسته‌بندی', icon: Tags },
  { href: '/admin/orders', label: 'سفارش‌ها', icon: ShoppingCart },
  { href: '/admin/customers', label: 'مشتریان', icon: Users },
  { href: '/admin/customer-lookup', label: 'جستجوی شماره', icon: Search },
];

const salesNav: NavItem[] = [
  { href: '/admin/sales-plans', label: 'پلن فروش', icon: Sparkles },
  { href: '/admin/festivals', label: 'جشنواره', icon: PartyPopper },
  { href: '/admin/sales-invoices', label: 'فاکتور فروش', icon: FileText },
  { href: '/admin/official-invoices', label: 'فاکتور رسمی', icon: FileText },
  { href: '/admin/proforma-invoices', label: 'پیش‌فاکتور', icon: FileText },
  { href: '/admin/targets', label: 'تارگت', icon: Target },
];

const opsNav: NavItem[] = [
  { href: '/admin/warehouses', label: 'انبار', icon: Warehouse },
  { href: '/admin/purchase-invoices', label: 'فاکتور خرید', icon: Truck },
  { href: '/admin/stock-movements', label: 'گردش موجودی', icon: ArrowLeftRight },
  { href: '/admin/checks', label: 'چک‌ها', icon: BadgeCheck },
  { href: '/admin/marketers', label: 'بازاریاب', icon: UserRound },
  { href: '/admin/follow-ups', label: 'یادآور تماس', icon: Search },
  { href: '/admin/reminders', label: 'نوت و یادآور', icon: Bell },
  { href: '/admin/accounting', label: 'حسابداری', icon: BarChart3 },
  { href: '/admin/tax', label: 'مالیات', icon: BarChart3 },
  { href: '/admin/moodian', label: 'سامانه مودیان', icon: BadgeCheck },
  { href: '/admin/company', label: 'اطلاعات شرکت', icon: Settings },
  { href: '/admin/reports', label: 'گزارش‌ها', icon: BarChart3 },
  { href: '/admin/db-explorer', label: 'کوئری دیتابیس', icon: Database },
  { href: '/admin/settings', label: 'تنظیمات', icon: Settings },
];

const allNav = [...mainNav, ...salesNav, ...opsNav];

function matchNav(pathname: string) {
  return allNav.find(
    (i) => pathname === i.href || (i.href !== '/admin' && pathname.startsWith(i.href)),
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { logout, isAuthenticated, loading } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [lang, setLang] = useState<'fa' | 'en'>('fa');
  const isLoginPage = pathname === '/admin/login';
  const current = matchNav(pathname);

  const openCommand = useCallback(() => setCommandOpen(true), []);

  useEffect(() => {
    if (!isLoginPage && !loading && !isAuthenticated) {
      router.push('/admin/login');
    }
  }, [isAuthenticated, loading, router, isLoginPage]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handler = () => openCommand();
    document.addEventListener('admin:open-command', handler);
    return () => document.removeEventListener('admin:open-command', handler);
  }, [openCommand]);

  if (isLoginPage) return <>{children}</>;

  if (loading) {
    return (
      <div className="admin-app flex min-h-screen items-center justify-center" dir="rtl">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-[var(--accent)] border-t-transparent" />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  const crumbs = [
    { label: 'آریو', href: '/admin' },
    ...(current && current.href !== '/admin' ? [{ label: current.label, href: current.href }] : []),
  ];

  return (
    <div className="admin-app flex min-h-screen" dir="rtl">
      {mobileOpen && (
        <button
          type="button"
          aria-label="بستن منو"
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-[2px] lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar — سمت راست */}
      <aside
        className={cn(
          'fixed inset-y-0 right-0 z-50 flex flex-col',
          'bg-[var(--sidebar)] text-[var(--sidebar-fg)]',
          'transition-[width,transform] duration-300 ease-out',
          open ? 'w-64' : 'w-[72px]',
          /* موبایل: از راست خارج می‌شود */
          mobileOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0',
        )}
      >
        <div
          className={cn(
            'relative flex h-16 shrink-0 items-center border-b border-white/[0.06]',
            open ? 'gap-3 px-4' : 'justify-center px-2',
          )}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-sm font-black text-white shadow-[0_8px_24px_-8px_rgba(37,99,235,0.7)]">
            آ
          </div>
          {open && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold tracking-tight">آریو کنسول</p>
              <p className="truncate text-[10px] text-[var(--sidebar-muted)]">عمده قند · B2B</p>
            </div>
          )}
          <button
            type="button"
            className="absolute end-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg text-white/70 hover:bg-white/10 lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="بستن"
          >
            <X size={16} />
          </button>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto px-2.5 py-4">
          <NavGroup title={open ? 'اصلی' : ''} items={mainNav} pathname={pathname} compact={!open} />
          <NavGroup title={open ? 'فروش' : ''} items={salesNav} pathname={pathname} compact={!open} />
          <NavGroup title={open ? 'عملیات' : ''} items={opsNav} pathname={pathname} compact={!open} />
        </nav>

        <div className="shrink-0 space-y-2 border-t border-white/[0.06] p-2.5">
          <div
            className={cn(
              'flex items-center rounded-xl bg-white/[0.04]',
              open ? 'gap-3 px-2.5 py-2.5' : 'justify-center py-2.5',
            )}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-xs font-bold">
              ا
            </div>
            {open && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">ادمین</p>
                <p className="truncate text-[10px] text-[var(--sidebar-muted)]">admin@ario.ir</p>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              logout();
              router.push('/admin/login');
            }}
            className={cn(
              'flex w-full items-center rounded-xl py-2.5 text-sm text-[var(--sidebar-muted)] transition-colors hover:bg-white/[0.06] hover:text-white',
              open ? 'gap-2.5 px-3' : 'justify-center',
            )}
          >
            <LogOut size={16} className="shrink-0" />
            {open && <span>خروج</span>}
          </button>
        </div>
      </aside>

      {/* محتوای اصلی — فاصله فیزیکی از راست چون سایدبار right است */}
      <div
        className={cn(
          'flex min-h-screen min-w-0 flex-1 flex-col transition-[padding] duration-300 ease-out',
          open ? 'lg:pr-64' : 'lg:pr-[72px]',
        )}
      >
        <header className="sticky top-0 z-30 h-14 shrink-0 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-xl sm:h-16">
          <div className="mx-auto flex h-full max-w-7xl items-center gap-2 px-4 sm:gap-3 sm:px-5 lg:px-6">
            <button
              type="button"
              className="admin-focus flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="منو"
            >
              <Menu size={18} />
            </button>

            <button
              type="button"
              className="admin-focus hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--fg)] lg:inline-flex"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'جمع کردن سایدبار' : 'باز کردن سایدبار'}
            >
              {open ? <PanelRightClose size={16} /> : <PanelRightOpen size={16} />}
            </button>

            <div className="hidden min-w-0 items-center gap-1.5 text-xs text-[var(--muted)] sm:flex">
              {crumbs.map((c, i) => (
                <span key={c.href} className="flex min-w-0 items-center gap-1.5">
                  {i > 0 && <ChevronLeft size={12} className="shrink-0 rotate-180 opacity-40" />}
                  <Link
                    href={c.href}
                    className={cn(
                      'truncate transition-colors hover:text-[var(--fg)]',
                      i === crumbs.length - 1 && 'font-medium text-[var(--fg)]',
                    )}
                  >
                    {c.label}
                  </Link>
                </span>
              ))}
            </div>

            <div className="flex-1" />

            <button
              type="button"
              onClick={openCommand}
              className="admin-focus hidden h-9 w-full max-w-[240px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--muted)] transition-all hover:border-[var(--accent)]/30 md:flex"
            >
              <Search size={15} className="shrink-0" />
              <span className="flex-1 truncate text-start">جستجو…</span>
              <kbd className="rounded-md bg-[var(--surface-2)] px-1.5 py-0.5 font-mono text-[10px]">⌘K</kbd>
            </button>

            <button
              type="button"
              onClick={openCommand}
              className="admin-focus flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] md:hidden"
              aria-label="جستجو"
            >
              <Search size={16} />
            </button>

            <button
              type="button"
              className="admin-focus relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--fg)]"
              aria-label="اعلان‌ها"
            >
              <Bell size={16} />
              <span className="absolute top-1.5 end-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            </button>

            <ThemeToggle className="h-9 w-9 shrink-0 rounded-xl" />

            <button
              type="button"
              onClick={() => setLang((l) => (l === 'fa' ? 'en' : 'fa'))}
              className="admin-focus flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs text-[var(--muted)] hover:text-[var(--fg)]"
              aria-label="زبان"
            >
              <Globe size={14} />
              {lang.toUpperCase()}
            </button>

            <Link
              href="/admin/festivals"
              className="btn btn-primary hidden h-9 shrink-0 gap-1.5 rounded-xl text-xs sm:inline-flex"
            >
              <Plus size={14} />
              اقدام سریع
            </Link>
          </div>
        </header>

        <main className="flex-1 overflow-x-hidden">
          <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-5 sm:py-6 lg:px-6 lg:py-7">
            {children}
          </div>
        </main>
      </div>

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  );
}

function NavGroup({
  title,
  items,
  pathname,
  compact,
}: {
  title: string;
  items: NavItem[];
  pathname: string;
  compact: boolean;
}) {
  return (
    <div>
      {title ? (
        <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--sidebar-muted)]">
          {title}
        </p>
      ) : null}
      <ul className="space-y-0.5">
        {items.map((item) => {
          const active =
            pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                title={item.label}
                className={cn(
                  'group relative flex items-center rounded-xl text-sm transition-colors duration-150',
                  compact ? 'justify-center px-0 py-2.5' : 'gap-2.5 px-3 py-2.5',
                  active
                    ? 'bg-white/10 font-medium text-white'
                    : 'text-[var(--sidebar-muted)] hover:bg-white/[0.05] hover:text-[var(--sidebar-fg)]',
                )}
              >
                {active && (
                  <span className="absolute right-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-[var(--accent)]" />
                )}
                <Icon size={17} strokeWidth={active ? 2 : 1.75} className="shrink-0" />
                {!compact && <span className="truncate">{item.label}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
