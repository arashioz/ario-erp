'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  Package,
  Users,
  ShoppingCart,
  FileText,
  Sparkles,
  PartyPopper,
  Warehouse,
  LayoutDashboard,
  Settings,
  X,
  Database,
} from 'lucide-react';
import { cn } from '@/lib/cn';

const commands = [
  { href: '/admin/products', label: 'محصولات', icon: Package, group: 'ناوبری' },
  { href: '/admin/catalog', label: 'کاتالوگ', icon: Package, group: 'ناوبری' },
  { href: '/admin/categories', label: 'دسته‌بندی', icon: Package, group: 'ناوبری' },
  { href: '/admin/orders', label: 'سفارش‌ها', icon: ShoppingCart, group: 'ناوبری' },
  { href: '/admin/customers', label: 'مشتریان', icon: Users, group: 'ناوبری' },
  { href: '/admin/customer-lookup', label: 'جستجوی شماره', icon: Search, group: 'ناوبری' },
  { href: '/admin/sales-plans', label: 'پلن فروش', icon: Sparkles, group: 'فروش' },
  { href: '/admin/festivals', label: 'جشنواره', icon: PartyPopper, group: 'فروش' },
  { href: '/admin/sales-invoices', label: 'فاکتور فروش', icon: FileText, group: 'فروش' },
  { href: '/admin/marketers', label: 'بازاریاب', icon: Users, group: 'فروش' },
  { href: '/admin/purchase-invoices', label: 'فاکتور خرید', icon: Warehouse, group: 'عملیات' },
  { href: '/admin/reports', label: 'گزارش‌ها', icon: FileText, group: 'عملیات' },
  { href: '/admin/warehouses', label: 'انبار', icon: Warehouse, group: 'عملیات' },
  { href: '/admin/db-explorer', label: 'کوئری دیتابیس', icon: Database, group: 'عملیات' },
  { href: '/admin/settings', label: 'تنظیمات', icon: Settings, group: 'عملیات' },
];

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState('');

  useEffect(() => {
    if (!open) setQ('');
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
        else document.dispatchEvent(new CustomEvent('admin:open-command'));
      }
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const filtered = useMemo(() => {
    const query = q.trim();
    if (!query) return commands;
    return commands.filter((c) => c.label.includes(query) || c.href.includes(query));
  }, [q]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh]"
      role="dialog"
      aria-modal
      dir="rtl"
    >
      <button type="button" className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm" onClick={onClose} aria-label="بستن" />
      <div className="relative w-full max-w-xl rounded-2xl bg-[var(--surface)] shadow-[var(--shadow-lg)] border border-[var(--border)] overflow-hidden">
        <div className="flex items-center gap-3 px-4 h-14 border-b border-[var(--border)]">
          <Search size={18} className="text-[var(--muted)] shrink-0" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="جستجو در پنل… (⌘K)"
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-[var(--muted)]"
          />
          <button type="button" onClick={onClose} className="admin-focus h-8 w-8 rounded-lg hover:bg-[var(--surface-2)] flex items-center justify-center">
            <X size={16} />
          </button>
        </div>
        <ul className="max-h-80 overflow-y-auto p-2">
          {filtered.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <button
                  type="button"
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-right',
                    'hover:bg-[var(--surface-2)] transition-colors admin-focus',
                  )}
                  onClick={() => {
                    router.push(item.href);
                    onClose();
                  }}
                >
                  <span className="h-8 w-8 rounded-lg bg-[var(--surface-2)] flex items-center justify-center text-[var(--muted)]">
                    <Icon size={16} strokeWidth={1.75} />
                  </span>
                  <span className="flex-1 font-medium">{item.label}</span>
                  <span className="text-[10px] text-[var(--muted)]">{item.group}</span>
                </button>
              </li>
            );
          })}
          {filtered.length === 0 && (
            <li className="px-4 py-8 text-center text-sm text-[var(--muted)]">نتیجه‌ای یافت نشد</li>
          )}
        </ul>
        <div className="px-4 py-2.5 border-t border-[var(--border)] flex gap-3 text-[10px] text-[var(--muted)]">
          <span>↵ رفتن</span>
          <span>esc بستن</span>
          <span>⌘K میانبر</span>
        </div>
      </div>
    </div>
  );
}
