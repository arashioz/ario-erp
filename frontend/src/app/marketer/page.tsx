'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useMarketerAuth } from '@/context/MarketerAuthContext';
import { CustomerLookup } from '@/components/shared/CustomerLookup';
import { Search, MapPinned, PhoneCall, Images, FileText, Target } from 'lucide-react';

export default function MarketerDashboardPage() {
  const { marketer } = useMarketerAuth();
  const [monthlySales, setMonthlySales] = useState(0);
  const [invoiceCount, setInvoiceCount] = useState(0);
  const [target, setTarget] = useState(0);
  const [followTodo, setFollowTodo] = useState(0);

  useEffect(() => {
    if (!marketer?._id) return;
    (async () => {
      try {
        const [sRes, mRes, fRes] = await Promise.all([
          fetch(`/api/stats/marketers?marketerId=${marketer._id}`),
          fetch(`/api/marketers/${marketer._id}`),
          fetch('/api/follow-ups?days=30'),
        ]);
        if (sRes.ok) {
          const s = await sRes.json();
          const mine = (s.marketers || []).find((x: { _id: string }) => x._id === marketer._id);
          setMonthlySales(mine?.monthlySales || s.monthlySales || 0);
          setInvoiceCount(mine?.invoiceCount || s.monthlyCount || 0);
        }
        if (mRes.ok) {
          const m = await mRes.json();
          setTarget(Number(m.monthlyRevenueTarget) || 0);
        }
        if (fRes.ok) {
          const f = await fRes.json();
          const items = Array.isArray(f.items) ? f.items : [];
          setFollowTodo(items.filter((i: { followUp?: { done?: boolean } }) => !i.followUp?.done).length);
        }
      } catch {
        /* ignore */
      }
    })();
  }, [marketer?._id]);

  const pct = target > 0 ? Math.min(100, Math.round((monthlySales / target) * 100)) : 0;

  const cards = [
    {
      href: '/marketer/invoice',
      title: 'فاکتور روی نقشه',
      desc: 'GPS، آدرس خودکار، قیمت و ثبت',
      icon: MapPinned,
      tone: 'bg-emerald-50 text-emerald-700',
    },
    {
      href: '/marketer/catalog',
      title: 'کاتالوگ با عکس',
      desc: 'نمایش محصول به مشتری',
      icon: Images,
      tone: 'bg-violet-50 text-violet-700',
    },
    {
      href: '/marketer/invoices',
      title: 'فاکتورهای من',
      desc: 'لیست بر اساس روز',
      icon: FileText,
      tone: 'bg-blue-50 text-blue-700',
    },
    {
      href: '/marketer/follow-ups',
      title: 'یادآور تماس',
      desc: `${followTodo} مشتری برای پیگیری`,
      icon: PhoneCall,
      tone: 'bg-amber-50 text-amber-800',
    },
    {
      href: '/marketer/customers',
      title: 'جستجوی مشتری',
      desc: 'با شماره موبایل',
      icon: Search,
      tone: 'bg-sky-50 text-sky-700',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">سلام، {marketer?.name || 'بازاریاب'}</h1>
        <p className="text-sm text-gray-500 mt-1" dir="ltr">
          {marketer?.phone}
        </p>
      </div>

      <div className="card p-5 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-gray-800">
          <Target size={16} className="text-amber-600" />
          فروش ماه و تارگت
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-amber-50 p-3">
            <p className="text-xs text-amber-800/70">فروش این ماه</p>
            <p className="text-lg font-bold text-amber-900">
              {monthlySales.toLocaleString('fa-IR')} ت
            </p>
            <p className="text-[11px] text-amber-800/60">{invoiceCount} فاکتور</p>
          </div>
          <div className="rounded-xl bg-stone-50 p-3">
            <p className="text-xs text-stone-500">تارگت ادمین</p>
            <p className="text-lg font-bold text-stone-800">
              {target > 0 ? `${target.toLocaleString('fa-IR')} ت` : 'تعیین نشده'}
            </p>
            {target > 0 && <p className="text-[11px] text-stone-500">{pct}٪ محقق شده</p>}
          </div>
        </div>
        {target > 0 && (
          <div className="h-2 rounded-full bg-stone-100 overflow-hidden">
            <div className="h-full bg-amber-500 rounded-full" style={{ width: `${pct}%` }} />
          </div>
        )}
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.href}
              href={c.href}
              className="card p-4 hover:border-amber-200 transition-colors flex items-start gap-3"
            >
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${c.tone}`}>
                <Icon size={18} />
              </div>
              <div>
                <p className="font-bold text-gray-800">{c.title}</p>
                <p className="text-sm text-gray-500 mt-0.5">{c.desc}</p>
              </div>
            </Link>
          );
        })}
      </div>

      <CustomerLookup title="جستجوی سریع مشتری" />
    </div>
  );
}
