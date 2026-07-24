import { cn } from '@/lib/cn';
import type { ReactNode } from 'react';

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn('mx-auto w-full max-w-6xl px-5 md:px-8', className)}>{children}</div>;
}

export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn('py-20 md:py-28', className)}>
      {children}
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--muted)] mb-3">
      {children}
    </p>
  );
}

export function Heading({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        'text-3xl md:text-4xl font-semibold tracking-tight text-[var(--fg)] leading-[1.15]',
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function Subcopy({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={cn('text-[var(--muted)] text-base md:text-lg leading-relaxed max-w-2xl', className)}>
      {children}
    </p>
  );
}
