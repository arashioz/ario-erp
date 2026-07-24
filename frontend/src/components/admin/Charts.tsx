'use client';

import { cn } from '@/lib/cn';
import { motion } from 'framer-motion';

export function Sparkline({
  data,
  className,
  color = 'var(--accent)',
  fill = true,
}: {
  data: number[];
  className?: string;
  color?: string;
  fill?: boolean;
}) {
  if (!data.length) return null;
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;
  const w = 100;
  const h = 32;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1 || 1)) * w;
    const y = h - ((v - min) / range) * (h - 4) - 2;
    return `${x},${y}`;
  });
  const line = points.join(' ');
  const area = `0,${h} ${line} ${w},${h}`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={cn('w-full h-8', className)} preserveAspectRatio="none">
      {fill && (
        <motion.polygon
          points={area}
          fill={color}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.12 }}
          transition={{ duration: 0.5 }}
        />
      )}
      <motion.polyline
        points={line}
        fill="none"
        stroke={color}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      />
    </svg>
  );
}

export function AreaChart({
  data,
  labels,
  className,
  color = 'var(--accent)',
}: {
  data: number[];
  labels?: string[];
  className?: string;
  color?: string;
}) {
  if (!data.length) return null;
  const max = Math.max(...data, 1);
  const w = 400;
  const h = 160;
  const pad = 8;
  const points = data.map((v, i) => {
    const x = pad + (i / (data.length - 1 || 1)) * (w - pad * 2);
    const y = h - pad - (v / max) * (h - pad * 2);
    return { x, y, v };
  });
  const line = points.map((p) => `${p.x},${p.y}`).join(' ');
  const area = `${pad},${h - pad} ${line} ${w - pad},${h - pad}`;

  return (
    <div className={cn('w-full', className)}>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-36 w-full sm:h-40" preserveAspectRatio="none">
        <defs>
          <linearGradient id="adminAreaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.22" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => (
          <line
            key={g}
            x1={pad}
            x2={w - pad}
            y1={pad + g * (h - pad * 2)}
            y2={pad + g * (h - pad * 2)}
            stroke="var(--border)"
            strokeWidth="1"
          />
        ))}
        <motion.polygon
          points={area}
          fill="url(#adminAreaFill)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        />
        <motion.polyline
          points={line}
          fill="none"
          stroke={color}
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="3" fill="var(--surface)" stroke={color} strokeWidth="2" />
        ))}
      </svg>
      {labels && (
        <div className="flex justify-between px-1 mt-2">
          {labels.map((l) => (
            <span key={l} className="text-[10px] text-[var(--muted)]">
              {l}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function BarChart({
  data,
  labels,
  className,
  color = 'var(--accent)',
}: {
  data: number[];
  labels: string[];
  className?: string;
  color?: string;
}) {
  const max = Math.max(...data, 1);
  // Keep chart readable: show at most 6 bars on small screens via CSS if needed
  const items = data.map((v, i) => ({ v, label: labels[i] || String(i) })).slice(0, 8);

  return (
    <div className={cn('flex h-36 items-end gap-1.5 sm:h-40 sm:gap-2', className)}>
      {items.map((item, i) => (
        <div key={item.label} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5">
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: `${Math.max(8, (item.v / max) * 100)}%` }}
            transition={{ delay: i * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full min-h-2 rounded-t-md"
            style={{
              background: `linear-gradient(180deg, ${color} 0%, color-mix(in srgb, ${color} 40%, transparent) 100%)`,
            }}
            title={String(item.v)}
          />
          <span className="w-full truncate text-center text-[9px] text-[var(--muted)] sm:text-[10px]">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
