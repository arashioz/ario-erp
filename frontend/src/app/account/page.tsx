'use client';

import { motion } from 'framer-motion';
import { customerOrders, customerInvoices } from '@/lib/data/demo';
import { formatPrice } from '@/lib/currency/config';
import Link from 'next/link';

export default function AccountDashboard() {
  return (
    <div className="space-y-8 max-w-5xl">
      <div>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">سلام، هایپرمی تهران</h1>
        <p className="text-sm text-[var(--muted)] mt-1">خلاصه حساب عمده شما (داده نمونه)</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: 'سفارش‌های فعال', value: '۲' },
          { label: 'جمع خرید ماه', value: formatPrice(18200000) },
          { label: 'فاکتور باز', value: '۱' },
        ].map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <p className="text-sm text-[var(--muted)]">{card.label}</p>
            <p className="text-xl font-semibold mt-2 tracking-tight">{card.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Panel title="آخرین سفارش‌ها" href="/account/orders">
          {customerOrders.slice(0, 3).map((o) => (
            <div key={o.id} className="flex justify-between gap-3 py-3 border-b border-[var(--border)] last:border-0 text-sm">
              <div>
                <p className="font-medium">{o.id}</p>
                <p className="text-[var(--muted)] text-xs mt-0.5">{o.date}</p>
              </div>
              <div className="text-left">
                <p>{formatPrice(o.total)}</p>
                <p className="text-xs text-[var(--muted)]">{o.status}</p>
              </div>
            </div>
          ))}
        </Panel>
        <Panel title="فاکتورها" href="/account/invoices">
          {customerInvoices.slice(0, 3).map((inv) => (
            <div key={inv.id} className="flex justify-between gap-3 py-3 border-b border-[var(--border)] last:border-0 text-sm">
              <div>
                <p className="font-medium">{inv.id}</p>
                <p className="text-[var(--muted)] text-xs mt-0.5">{inv.date}</p>
              </div>
              <div className="text-left">
                <p>{formatPrice(inv.amount)}</p>
                <p className="text-xs text-[var(--muted)]">{inv.status}</p>
              </div>
            </div>
          ))}
        </Panel>
      </div>
    </div>
  );
}

function Panel({
  title,
  href,
  children,
}: {
  title: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex justify-between items-center mb-2">
        <h2 className="font-semibold">{title}</h2>
        <Link href={href} className="text-xs text-[var(--accent)]">
          مشاهده همه
        </Link>
      </div>
      {children}
    </div>
  );
}
