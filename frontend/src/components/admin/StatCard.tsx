'use client';

import { cn } from '@/lib/cn';
import { Sparkline } from './Charts';
import type { LucideIcon } from 'lucide-react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export function StatCard({
  label,
  value,
  trend,
  trendUp = true,
  spark,
  icon: Icon,
  tone = 'accent',
  delay = 0,
}: {
  label: string;
  value: string;
  trend: string;
  trendUp?: boolean;
  spark: number[];
  icon: LucideIcon;
  tone?: 'accent' | 'success' | 'warning' | 'danger';
  delay?: number;
}) {
  const tones = {
    accent: { fg: 'var(--accent)', bg: 'var(--accent-soft)' },
    success: { fg: 'var(--success)', bg: 'rgba(5,150,105,0.1)' },
    warning: { fg: 'var(--warning)', bg: 'rgba(217,119,6,0.1)' },
    danger: { fg: 'var(--danger)', bg: 'rgba(220,38,38,0.1)' },
  }[tone];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="admin-panel group flex h-full flex-col p-4 sm:p-5"
    >
      <div className="flex items-start justify-between gap-2">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl sm:h-10 sm:w-10"
          style={{ background: tones.bg, color: tones.fg }}
        >
          <Icon size={18} strokeWidth={1.75} />
        </div>
        <div
          className={cn(
            'inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[11px] font-semibold',
            trendUp
              ? 'bg-[rgba(5,150,105,0.1)] text-[var(--success)]'
              : 'bg-[rgba(220,38,38,0.1)] text-[var(--danger)]',
          )}
        >
          {trendUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {trend}
        </div>
      </div>
      <p className="mt-3 text-xs font-medium text-[var(--muted)] sm:mt-4 sm:text-[13px]">{label}</p>
      <p className="mt-1 truncate text-xl font-semibold leading-none tracking-tight tabular-nums sm:text-2xl">
        {value}
      </p>
      <div className="mt-auto pt-3 sm:pt-4">
        <Sparkline data={spark} color={tones.fg} />
      </div>
    </motion.div>
  );
}
