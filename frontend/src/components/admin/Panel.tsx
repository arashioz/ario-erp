'use client';

import { cn } from '@/lib/cn';
import type { ReactNode } from 'react';

export function Panel({
  children,
  className,
  padded = true,
}: {
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <div
      className={cn(
        'admin-panel flex h-full min-w-0 flex-col overflow-hidden',
        padded && 'p-4 sm:p-5 md:p-6',
        className,
      )}
    >
      {children}
    </div>
  );
}

export function PanelHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-4 flex items-start justify-between gap-3 sm:mb-5">
      <div className="min-w-0">
        <h3 className="truncate text-sm font-semibold tracking-tight text-[var(--fg)] sm:text-[15px]">
          {title}
        </h3>
        {subtitle ? <p className="mt-0.5 text-xs text-[var(--muted)]">{subtitle}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
