'use client';

import Link from 'next/link';
import { cn } from '@/lib/cn';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

const variants = {
  primary:
    'bg-[var(--fg)] text-[var(--bg)] hover:opacity-90 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]',
  secondary:
    'bg-[var(--surface)] text-[var(--fg)] border border-[var(--border)] hover:bg-[var(--surface-2)]',
  ghost: 'bg-transparent text-[var(--fg)] hover:bg-[var(--surface-2)]',
  accent:
    'bg-[var(--accent)] text-white hover:brightness-110 shadow-[0_10px_30px_-12px_var(--accent)]',
};

const sizes = {
  sm: 'h-9 px-3.5 text-sm rounded-full',
  md: 'h-11 px-5 text-sm rounded-full',
  lg: 'h-12 px-6 text-base rounded-full',
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  href?: string;
  children: ReactNode;
};

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  className,
  children,
  ...props
}: Props) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 disabled:opacity-50 active:scale-[0.98]',
    variants[variant],
    sizes[size],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
