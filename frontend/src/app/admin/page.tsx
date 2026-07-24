'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { formatPrice } from '@/lib/currency/config';
import { StatCard } from '@/components/admin/StatCard';
import { Panel, PanelHeader } from '@/components/admin/Panel';
import { AreaChart, BarChart } from '@/components/admin/Charts';
import {
  Banknote,
  ShoppingCart,
  Users,
  Package,
  Plus,
  Sparkles,
  PartyPopper,
  FileText,
  ArrowUpLeft,
  AlertTriangle,
  MapPin,
  Activity,
  Bell,
  Clock,
  Search,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { useRouter } from 'next/navigation';
import { useAutoPhoneSearch, normalizePhone } from '@/hooks/useAutoPhoneSearch';
import { formatPersianDate } from '@/lib/persian-date';

interface DashStats {
  customerCount?: number;
  monthlySales?: number;
  monthlySalesCount?: number;
  dailySales?: number;
  dailySalesCount?: number;
  lowStockCount?: number;
  totalItems?: number;
  wholesaleSales?: number;
  retailSales?: number;
  monthlyProfit?: number;
  monthlyTrend?: Array<{ key: string; label: string; revenue: number; count: number }>;
  recentInvoices?: Array<{
    _id: string;
    invoiceNumber: string;
    totalAmount: number;
    paymentStatus?: string;
    date?: string;
    customer?: { name?: string; address?: string } | null;
  }>;
  recentOrders?: Array<{
    _id: string;
    orderNumber: string;
    customerName?: string;
    city?: string;
    totalAmount: number;
    status: string;
  }>;
  recentCustomers?: Array<{
    _id: string;
    name: string;
    customerType?: string;
    createdAt?: string;
    phone?: string;
  }>;
  topProducts?: Array<{ name: string; sold: number; revenue: number }>;
  topCustomers?: Array<{ name: string; orders: number; total: number }>;
  topCities?: Array<{ name: string; pct: number; total: number }>;
  lowStockProducts?: Array<{ name: string; stock: number; minStock: number }>;
  activities?: Array<{ text: string; time: string; tone: 'accent' | 'warning' | 'success' }>;
  topMarketers?: Array<{ name?: string; totalSales: number; invoiceCount: number }>;
}

function DashboardPhoneSearch() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<{
    name?: string;
    invoiceCount?: number;
    totalAmount?: number;
  } | null>(null);

  const go = async (raw?: string) => {
    const p = normalizePhone(raw ?? phone);
    if (p.length < 10) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/stats/customer/${encodeURIComponent(p)}`);
      if (!res.ok) {
        setPreview(null);
        return;
      }
      const data = await res.json();
      if (!data.customer && !(data.invoices?.length > 0)) {
        setPreview(null);
        return;
      }
      setPreview({
        name: data.customer?.name,
        invoiceCount: data.summary?.invoiceCount,
        totalAmount: data.summary?.totalAmount,
      });
      sessionStorage.setItem('lookup_phone', p);
      router.push(`/admin/customer-lookup?phone=${encodeURIComponent(p)}`);
    } finally {
      setLoading(false);
    }
  };

  useAutoPhoneSearch(phone, (p) => go(p));

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/60 p-3 space-y-2 max-w-lg">
      <p className="text-xs font-medium text-[var(--muted)]">جستجوی سریع مشتری با شماره (خودکار)</p>
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
          <input
            className="form-input !pr-9 h-10"
            dir="ltr"
            placeholder="09xxxxxxxxx"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        {loading && <span className="text-xs text-[var(--muted)] self-center">…</span>}
      </div>
      {preview && (
        <p className="text-xs text-[var(--muted)]">
          {preview.name || 'مشتری'} · {preview.invoiceCount ?? 0} فاکتور ·{' '}
          {(preview.totalAmount || 0).toLocaleString('fa-IR')} تومان
        </p>
      )}
    </div>
  );
}

const PAY_LABEL: Record<string, string> = {
  paid: 'پرداخت شده',
  partial: 'نیمه‌پرداخت',
  unpaid: 'پرداخت‌نشده',
};

const ORDER_STATUS: Record<string, string> = {
  pending: 'در انتظار',
  confirmed: 'تأیید شده',
  preparing: 'آماده‌سازی',
  delivered: 'ارسال شده',
  cancelled: 'لغو',
};

function statusClass(status: string) {
  if (status.includes('پرداخت') || status.includes('ارسال') || status.includes('تحویل'))
    return 'badge-success';
  if (status.includes('انتظار')) return 'badge-warning';
  return 'badge-info';
}

function relativeJoined(iso?: string) {
  if (!iso) return '—';
  const d = new Date(iso);
  const diff = Date.now() - d.getTime();
  const days = Math.floor(diff / 86400000);
  if (days <= 0) return 'امروز';
  if (days === 1) return 'دیروز';
  return `${days.toLocaleString('fa-IR')} روز پیش`;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashStats | null>(null);
  const [festivals, setFestivals] = useState<Array<{ _id: string; name: string }>>([]);
  const [plansCount, setPlansCount] = useState(0);
  const [creditReminders, setCreditReminders] = useState<{
    overdue: Array<{
      _id: string;
      invoiceNumber: string;
      totalAmount: number;
      paymentDueDate?: string;
      customer?: { name?: string; phone?: string };
      payments?: { creditAmount?: number };
    }>;
    upcoming: Array<{
      _id: string;
      invoiceNumber: string;
      totalAmount: number;
      paymentDueDate?: string;
      customer?: { name?: string; phone?: string };
      payments?: { creditAmount?: number };
    }>;
  }>({ overdue: [], upcoming: [] });
  const [dateReminders, setDateReminders] = useState<{
    overdueCount: number;
    todayCount: number;
    total: number;
    items: Array<{
      id: string;
      source: string;
      title: string;
      body: string;
      remindAt: string;
      overdue: boolean;
      href: string;
      phone?: string;
      canMarkPaid?: boolean;
    }>;
  }>({ overdueCount: 0, todayCount: 0, total: 0, items: [] });
  const [loading, setLoading] = useState(true);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'صبح بخیر' : hour < 18 ? 'روز بخیر' : 'عصر بخیر';

  useEffect(() => {
    (async () => {
      try {
        const [sRes, fRes, pRes, rRes, remRes] = await Promise.all([
          fetch('/api/stats/dashboard').catch(() => null),
          fetch('/api/festivals?current=true').catch(() => null),
          fetch('/api/sales-plans?active=true').catch(() => null),
          fetch('/api/sales-invoices/payment-reminders?days=7').catch(() => null),
          fetch('/api/reminders?view=dashboard&days=14').catch(() => null),
        ]);
        if (sRes?.ok) setStats(await sRes.json());
        if (fRes?.ok) {
          const data = await fRes.json();
          setFestivals(Array.isArray(data) ? data : []);
        }
        if (pRes?.ok) {
          const data = await pRes.json();
          setPlansCount(Array.isArray(data) ? data.length : 0);
        }
        if (rRes?.ok) {
          const data = await rRes.json();
          setCreditReminders({
            overdue: Array.isArray(data.overdue) ? data.overdue : [],
            upcoming: Array.isArray(data.upcoming) ? data.upcoming : [],
          });
        }
        if (remRes?.ok) {
          const data = await remRes.json();
          setDateReminders({
            overdueCount: data.overdueCount || 0,
            todayCount: data.todayCount || 0,
            total: data.total || 0,
            items: Array.isArray(data.items) ? data.items : [],
          });
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const trend = stats?.monthlyTrend || [];
  const revenueSeries = trend.map((t) => t.revenue);
  const ordersSeries = trend.map((t) => t.count);
  const monthLabels = trend.map((t) => t.label);
  const sparkRevenue = revenueSeries.length
    ? revenueSeries.map((v) => Math.max(1, Math.round(v / 1_000_000) || 1))
    : [0];
  const sparkOrders = ordersSeries.length ? ordersSeries.map((v) => Math.max(0, v)) : [0];
  const sparkCustomers = sparkOrders;
  const sparkProducts = sparkRevenue;

  const recentOrders =
    (stats?.recentOrders || []).map((o) => ({
      id: o.orderNumber,
      customer: o.customerName || '—',
      city: o.city || '—',
      amount: o.totalAmount || 0,
      status: ORDER_STATUS[o.status] || o.status,
    })) || [];

  const recentInvoicesAsOrders =
    recentOrders.length === 0
      ? (stats?.recentInvoices || []).map((inv) => ({
          id: inv.invoiceNumber,
          customer: inv.customer?.name || '—',
          city: inv.customer?.address?.slice(0, 20) || '—',
          amount: inv.totalAmount || 0,
          status: PAY_LABEL[inv.paymentStatus || 'unpaid'] || inv.paymentStatus || '—',
        }))
      : recentOrders;

  const recentCustomers = (stats?.recentCustomers || []).map((c) => ({
    name: c.name,
    type: c.customerType === 'wholesale' ? 'عمده' : 'خرد',
    plan: c.phone || '—',
    joined: relativeJoined(c.createdAt),
  }));

  const activities = stats?.activities?.length
    ? stats.activities
    : [{ text: 'هنوز رویدادی ثبت نشده', time: '—', tone: 'accent' as const }];

  const notifications = [
    ...(dateReminders.overdueCount > 0
      ? [
          {
            title: 'یادآور عقب‌افتاده',
            body: `${dateReminders.overdueCount} مورد`,
            time: 'الان',
          },
        ]
      : []),
    ...(dateReminders.todayCount > 0
      ? [
          {
            title: 'یادآور امروز',
            body: `${dateReminders.todayCount} مورد`,
            time: 'امروز',
          },
        ]
      : []),
    ...(creditReminders.overdue.length > 0
      ? [
          {
            title: 'نسیه سررسید گذشته',
            body: `${creditReminders.overdue.length} فاکتور`,
            time: 'الان',
          },
        ]
      : []),
    ...(creditReminders.upcoming.length > 0
      ? [
          {
            title: 'نسیه ۷ روز آینده',
            body: `${creditReminders.upcoming.length} فاکتور`,
            time: 'هفته',
          },
        ]
      : []),
    ...(festivals.slice(0, 1).map((f) => ({
      title: 'جشنواره فعال',
      body: f.name,
      time: 'فعال',
    })) || []),
    ...(stats?.lowStockCount
      ? [
          {
            title: 'هشدار موجودی',
            body: `${stats.lowStockCount} محصول زیر حداقل`,
            time: 'الان',
          },
        ]
      : []),
  ];
  if (notifications.length === 0) {
    notifications.push({ title: 'وضعیت پایدار', body: 'اعلان مهمی نیست', time: '—' });
  }

  const topProducts = (stats?.topProducts || []).map((p) => ({
    name: p.name,
    sold: p.sold || 0,
    revenue: p.revenue || 0,
  }));

  const topCustomers = (stats?.topCustomers || []).map((c) => ({
    name: c.name,
    orders: c.orders || 0,
    total: c.total || 0,
  }));

  const provinces = stats?.topCities || [];
  const inventoryAlerts = (stats?.lowStockProducts || []).map((a) => ({
    name: a.name,
    stock: a.stock,
    min: a.minStock,
  }));

  return (
    <div className="flex w-full flex-col gap-5 sm:gap-6">
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-sm)]"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 80% at 100% 0%, var(--hero-spot), transparent 55%)',
          }}
        />
        <div className="relative grid grid-cols-1 gap-5 p-5 sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-6 lg:p-6">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-wide text-[var(--muted)]">
                {greeting} · آریو قند
              </p>
              <h1 className="mt-1.5 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                نمای کلی عملیات فروش عمده
              </h1>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-[var(--muted)]">
                امروز{' '}
                {loading
                  ? '…'
                  : `${stats?.dailySalesCount ?? 0} فاکتور و ${formatPrice(stats?.dailySales ?? 0)} فروش`}{' '}
                ثبت شده. {plansCount} پلن فعال و {festivals.length} جشنواره در جریان است.
              </p>
            </div>

            <DashboardPhoneSearch />

            <div className="flex flex-wrap gap-2">
              <Link href="/admin/sales-invoices" className="btn btn-primary h-10 gap-1.5 rounded-xl text-sm">
                <Plus size={15} />
                فاکتور جدید
              </Link>
              <Link href="/admin/sales-plans" className="btn btn-secondary h-10 gap-1.5 rounded-xl text-sm">
                <Sparkles size={15} />
                پلن فروش
              </Link>
              <Link href="/admin/festivals" className="btn btn-ghost h-10 gap-1.5 rounded-xl text-sm">
                <PartyPopper size={15} />
                جشنواره
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 lg:col-span-5">
            {[
              { label: 'فروش امروز', value: loading ? '…' : formatPrice(stats?.dailySales ?? 0) },
              { label: 'فاکتور امروز', value: loading ? '…' : String(stats?.dailySalesCount ?? 0) },
              { label: 'پلن فعال', value: String(plansCount) },
              { label: 'جشنواره', value: String(festivals.length) },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 sm:px-3.5 sm:py-3"
              >
                <p className="text-[11px] font-medium text-[var(--muted)]">{item.label}</p>
                <p className="mt-1 truncate text-sm font-semibold tracking-tight tabular-nums sm:text-base">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {dateReminders.items.length > 0 && (
        <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="font-bold text-amber-950 text-sm">
              یادآورها بر اساس تاریخ ({dateReminders.total})
              {dateReminders.overdueCount > 0 && (
                <span className="text-red-700 mr-2">· {dateReminders.overdueCount} عقب‌افتاده</span>
              )}
              {dateReminders.todayCount > 0 && (
                <span className="text-amber-800 mr-2">· {dateReminders.todayCount} امروز</span>
              )}
            </h3>
            <div className="flex gap-3 text-xs">
              <Link href="/admin/reminders" className="text-amber-900 underline">
                نوت جدید
              </Link>
              <Link href="/admin/follow-ups" className="text-amber-900 underline">
                تماس فروش
              </Link>
            </div>
          </div>
          <ul className="space-y-2 max-h-56 overflow-y-auto">
            {dateReminders.items.slice(0, 12).map((it) => (
              <li
                key={`${it.source}-${it.id}`}
                className={`flex justify-between gap-2 text-sm rounded-xl px-3 py-2 ${
                  it.overdue ? 'bg-red-100/80' : 'bg-white/80'
                }`}
              >
                <div className="min-w-0">
                  <p className="font-medium truncate">{it.title}</p>
                  {it.body && <p className="text-xs text-stone-600 truncate">{it.body}</p>}
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    {formatPersianDate(it.remindAt)}
                    {it.phone ? ` · ${it.phone}` : ''}
                    {it.overdue ? ' · عقب‌افتاده' : ''}
                  </p>
                </div>
                <div className="flex flex-col gap-1 shrink-0 self-center">
                  {it.canMarkPaid && (
                    <button
                      type="button"
                      className="text-xs px-2 py-1 rounded-lg bg-emerald-600 text-white"
                      onClick={async () => {
                        const res = await fetch(`/api/sales-invoices/${it.id}/mark-paid`, {
                          method: 'PATCH',
                        });
                        if (res.ok) {
                          setDateReminders((prev) => ({
                            ...prev,
                            items: prev.items.filter((x) => x.id !== it.id),
                            total: Math.max(0, prev.total - 1),
                            overdueCount: it.overdue
                              ? Math.max(0, prev.overdueCount - 1)
                              : prev.overdueCount,
                          }));
                        } else {
                          alert('خطا در ثبت تسویه');
                        }
                      }}
                    >
                      واریز شد ✓
                    </button>
                  )}
                  <Link href={it.href} className="text-xs text-blue-700 underline text-center">
                    مشاهده
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(creditReminders.overdue.length > 0 || creditReminders.upcoming.length > 0) && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-red-200 bg-red-50/80 p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-red-900 text-sm">
                نسیه‌های سررسید گذشته ({creditReminders.overdue.length})
              </h3>
              <Link href="/admin/sales-invoices" className="text-xs text-red-700 underline">
                فاکتورها
              </Link>
            </div>
            <ul className="space-y-2 max-h-48 overflow-y-auto">
              {creditReminders.overdue.slice(0, 8).map((inv) => (
                <li
                  key={inv._id}
                  className="flex justify-between gap-2 text-sm bg-white/70 rounded-xl px-3 py-2"
                >
                  <div className="min-w-0">
                    <p className="font-medium truncate">
                      {inv.customer?.name || '—'} · {inv.invoiceNumber}
                    </p>
                    <p className="text-[11px] text-red-700/80">
                      سررسید {formatPersianDate(inv.paymentDueDate)}
                    </p>
                  </div>
                  <span className="shrink-0 font-semibold tabular-nums">
                    {formatPrice(inv.payments?.creditAmount || inv.totalAmount || 0)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-amber-900 text-sm">
                نسیه تا ۷ روز آینده ({creditReminders.upcoming.length})
              </h3>
              <Link href="/admin/sales-invoices" className="text-xs text-amber-800 underline">
                پیگیری
              </Link>
            </div>
            <ul className="space-y-2 max-h-48 overflow-y-auto">
              {creditReminders.upcoming.slice(0, 8).map((inv) => (
                <li
                  key={inv._id}
                  className="flex justify-between gap-2 text-sm bg-white/70 rounded-xl px-3 py-2"
                >
                  <div className="min-w-0">
                    <p className="font-medium truncate">
                      {inv.customer?.name || '—'} · {inv.invoiceNumber}
                    </p>
                    <p className="text-[11px] text-amber-800/80">
                      سررسید {formatPersianDate(inv.paymentDueDate)}
                    </p>
                  </div>
                  <span className="shrink-0 font-semibold tabular-nums">
                    {formatPrice(inv.payments?.creditAmount || inv.totalAmount || 0)}
                  </span>
                </li>
              ))}
              {creditReminders.upcoming.length === 0 && (
                <li className="text-sm text-amber-800/70 py-2">موردی در ۷ روز نیست</li>
              )}
            </ul>
          </div>
        </section>
      )}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="درآمد ماه"
          value={loading ? '…' : formatPrice(stats?.monthlySales ?? 0)}
          trend={
            stats?.monthlyProfit != null
              ? `سود ${formatPrice(stats.monthlyProfit)}`
              : '—'
          }
          trendUp
          spark={sparkRevenue}
          icon={Banknote}
          tone="accent"
          delay={0.05}
        />
        <StatCard
          label="فاکتور ماه"
          value={loading ? '…' : String(stats?.monthlySalesCount ?? 0)}
          trend={`عمده ${formatPrice(stats?.wholesaleSales ?? 0)}`}
          trendUp
          spark={sparkOrders}
          icon={ShoppingCart}
          tone="success"
          delay={0.1}
        />
        <StatCard
          label="مشتریان"
          value={loading ? '…' : String(stats?.customerCount ?? 0)}
          trend={`${stats?.topMarketers?.length || 0} بازاریاب فعال فروش`}
          trendUp
          spark={sparkCustomers}
          icon={Users}
          tone="accent"
          delay={0.15}
        />
        <StatCard
          label="موجودی اقلام"
          value={loading ? '…' : String(stats?.totalItems ?? 0)}
          trend={stats?.lowStockCount ? `${stats.lowStockCount} هشدار` : 'پایدار'}
          trendUp={!stats?.lowStockCount}
          spark={sparkProducts}
          icon={Package}
          tone={stats?.lowStockCount ? 'warning' : 'success'}
          delay={0.2}
        />
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Panel>
            <PanelHeader
              title="روند فروش"
              subtitle="۱۲ ماه اخیر · داده واقعی"
              action={
                <Link
                  href="/admin/reports"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]"
                >
                  گزارش‌ها <ArrowUpLeft size={12} />
                </Link>
              }
            />
            <AreaChart data={revenueSeries.length ? revenueSeries : [0]} />
            <div className="mt-3 flex flex-wrap gap-4 text-xs text-[var(--muted)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" /> درآمد
              </span>
              <span>
                عمده {formatPrice(stats?.wholesaleSales ?? 0)} · خرد{' '}
                {formatPrice(stats?.retailSales ?? 0)}
              </span>
            </div>
          </Panel>
        </div>
        <div className="lg:col-span-5">
          <Panel>
            <PanelHeader title="تعداد فاکتور ماهانه" subtitle="۱۲ ماه" />
            <BarChart
              data={ordersSeries.length ? ordersSeries.slice(-8) : [0]}
              labels={monthLabels.length ? monthLabels.slice(-8) : ['—']}
            />
          </Panel>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <Panel padded={false}>
            <div className="px-5 pt-5 sm:px-6 sm:pt-6">
              <PanelHeader
                title={recentOrders.length ? 'آخرین سفارش‌ها' : 'آخرین فاکتورها'}
                action={
                  <Link
                    href={recentOrders.length ? '/admin/orders' : '/admin/sales-invoices'}
                    className="text-xs font-medium text-[var(--accent)]"
                  >
                    مشاهده همه
                  </Link>
                }
              />
            </div>
            <div className="overflow-x-auto">
              <table className="admin-table min-w-[520px]">
                <thead>
                  <tr>
                    <th>کد</th>
                    <th>مشتری</th>
                    <th>شهر/آدرس</th>
                    <th>مبلغ</th>
                    <th>وضعیت</th>
                  </tr>
                </thead>
                <tbody>
                  {recentInvoicesAsOrders.length === 0 && !loading && (
                    <tr>
                      <td colSpan={5} className="text-center text-[var(--muted)] py-8">
                        هنوز سفارشی نیست
                      </td>
                    </tr>
                  )}
                  {recentInvoicesAsOrders.map((o, i) => (
                    <tr key={o.id + i} className={i % 2 === 1 ? 'bg-[var(--surface-2)]/40' : undefined}>
                      <td className="font-mono text-xs font-medium" dir="ltr">
                        {o.id}
                      </td>
                      <td>{o.customer}</td>
                      <td className="text-[var(--muted)]">{o.city}</td>
                      <td className="tabular-nums">{formatPrice(o.amount)}</td>
                      <td>
                        <span className={cn('badge', statusClass(o.status))}>{o.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>

        <div className="xl:col-span-5">
          <Panel padded={false}>
            <div className="px-5 pt-5 sm:px-6 sm:pt-6">
              <PanelHeader
                title="مشتریان اخیر"
                action={
                  <Link href="/admin/customers" className="text-xs font-medium text-[var(--accent)]">
                    همه
                  </Link>
                }
              />
            </div>
            <ul className="divide-y divide-[var(--border)]">
              {recentCustomers.length === 0 && (
                <li className="px-5 py-8 text-center text-sm text-[var(--muted)]">مشتری جدیدی نیست</li>
              )}
              {recentCustomers.map((c) => (
                <li
                  key={c.name + c.plan}
                  className="flex items-center gap-3 px-5 py-3.5 transition-colors hover:bg-[var(--surface-2)]/50 sm:px-6"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-sm font-semibold text-[var(--accent)]">
                    {c.name.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{c.name}</p>
                    <p className="text-[11px] text-[var(--muted)]">
                      {c.type} · <span dir="ltr">{c.plan}</span>
                    </p>
                  </div>
                  <span className="shrink-0 text-[10px] text-[var(--muted)]">{c.joined}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <div className="xl:col-span-6">
          <Panel>
            <PanelHeader title="فعالیت‌ها" subtitle="از فاکتور و موجودی واقعی" />
            <ul className="space-y-3.5">
              {activities.map((a, i) => (
                <li key={a.text + i} className="flex gap-3">
                  <span
                    className={cn(
                      'mt-1.5 h-2 w-2 shrink-0 rounded-full',
                      a.tone === 'success' && 'bg-[var(--success)]',
                      a.tone === 'warning' && 'bg-[var(--warning)]',
                      a.tone === 'accent' && 'bg-[var(--accent)]',
                    )}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm leading-snug">{a.text}</p>
                    <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-[var(--muted)]">
                      <Clock size={11} /> {a.time}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <div className="xl:col-span-6">
          <Panel>
            <PanelHeader
              title="اعلان‌ها"
              action={
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Bell size={14} />
                </span>
              }
            />
            <ul className="space-y-2.5">
              {notifications.map((n) => (
                <li
                  key={n.title + n.body}
                  className="flex items-start justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 transition-colors hover:border-[var(--accent)]/25"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{n.title}</p>
                    <p className="mt-0.5 text-xs text-[var(--muted)]">{n.body}</p>
                  </div>
                  <span className="shrink-0 text-[10px] text-[var(--muted)]">{n.time}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Panel>
          <PanelHeader title="محصولات برتر ماه" />
          <ul className="space-y-3.5">
            {topProducts.length === 0 && (
              <li className="text-sm text-[var(--muted)]">فروشی در این ماه نیست</li>
            )}
            {topProducts.map((p, i) => (
              <li key={p.name} className="flex items-center gap-3">
                <span className="w-4 font-mono text-xs text-[var(--muted)]">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{p.name}</p>
                  <p className="text-[11px] text-[var(--muted)]">
                    {p.sold.toLocaleString('fa-IR')} فروش · {formatPrice(p.revenue)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel>
          <PanelHeader title="مشتریان برتر ماه" />
          <ul className="space-y-3.5">
            {topCustomers.length === 0 && (
              <li className="text-sm text-[var(--muted)]">داده‌ای نیست</li>
            )}
            {topCustomers.map((c) => (
              <li key={c.name}>
                <div className="flex justify-between gap-2 text-sm">
                  <span className="truncate font-medium">{c.name}</span>
                  <span className="shrink-0 text-xs text-[var(--muted)]">{c.orders} فاکتور</span>
                </div>
                <p className="mt-1 text-[11px] tabular-nums text-[var(--muted)]">
                  {formatPrice(c.total)}
                </p>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel>
          <PanelHeader title="مناطق فروش" />
          <ul className="space-y-3.5">
            {provinces.length === 0 && (
              <li className="text-sm text-[var(--muted)]">آدرس مشتری ثبت نشده</li>
            )}
            {provinces.map((p) => (
              <li key={p.name}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <MapPin size={12} className="shrink-0 text-[var(--muted)]" />
                    {p.name}
                  </span>
                  <span className="text-xs text-[var(--muted)]">{p.pct}٪</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-2)]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, p.pct)}%` }}
                    transition={{ duration: 0.6 }}
                    className="h-full rounded-full bg-[var(--accent)]"
                  />
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel>
          <PanelHeader
            title="هشدار موجودی"
            action={
              <span className="text-[var(--warning)]">
                <AlertTriangle size={16} />
              </span>
            }
          />
          <ul className="space-y-2.5">
            {inventoryAlerts.length === 0 && (
              <li className="text-sm text-[var(--muted)]">همه محصولات بالای حداقل‌اند</li>
            )}
            {inventoryAlerts.map((a) => (
              <li
                key={a.name}
                className="rounded-xl border border-[rgba(217,119,6,0.2)] bg-[rgba(217,119,6,0.06)] px-3 py-2.5"
              >
                <p className="text-sm font-medium">{a.name}</p>
                <p className="mt-0.5 text-[11px] text-[var(--muted)]">
                  موجودی {a.stock} · حداقل {a.min}
                </p>
              </li>
            ))}
          </ul>
          <Link
            href="/admin/purchase-invoices"
            className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]"
          >
            <Activity size={12} /> ثبت فاکتور خرید
          </Link>
        </Panel>
      </section>

      <section className="grid grid-cols-2 gap-3 pb-1 md:grid-cols-4 md:gap-4">
        {[
          { href: '/admin/sales-plans', label: 'طراحی پلن', icon: Sparkles },
          { href: '/admin/festivals', label: 'جشنواره', icon: PartyPopper },
          { href: '/admin/sales-invoices', label: 'فاکتور', icon: FileText },
          { href: '/admin/customers', label: 'مشتریان', icon: Users },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="admin-panel flex items-center gap-3 p-3.5 sm:p-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <Icon size={16} />
              </span>
              <span className="truncate text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
