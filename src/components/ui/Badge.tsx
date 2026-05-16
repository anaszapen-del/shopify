import type { ReactNode } from 'react';

interface BadgeProps {
  variant?: 'sale' | 'new' | 'out-of-stock' | 'default';
  children: ReactNode;
}

const variantStyles: Record<NonNullable<BadgeProps['variant']>, string> = {
  sale: 'bg-[var(--color-mint)] text-white',
  new: 'bg-[var(--color-ink)] text-white',
  'out-of-stock': 'bg-[var(--color-border)] text-[var(--color-ink-muted)]',
  default: 'bg-[var(--color-ink)] text-white',
};

export default function Badge({ variant = 'default', children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-[var(--text-label)] font-mono tracking-widest uppercase ${variantStyles[variant]}`}
      style={{ fontFamily: 'var(--font-martian-mono)', fontSize: '0.625rem', letterSpacing: '0.1em' }}
    >
      {children}
    </span>
  );
}
