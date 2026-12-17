import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib/cn';

export type BadgeVariant = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
}

export function Badge({ variant = 'neutral', size = 'md', className, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      data-variant={variant}
      data-size={size}
      className={cn('ar-r-badge', `ar-r-badge--${variant}`, `ar-r-badge--${size}`, className)}
      {...props}
    />
  );
}

export interface StatusPillProps extends Omit<BadgeProps, 'children'> {
  children: ReactNode;
  dot?: boolean;
}

export function StatusPill({
  variant = 'neutral',
  size = 'md',
  dot = true,
  className,
  children,
  ...props
}: StatusPillProps) {
  return (
    <span
      data-slot="status-pill"
      data-variant={variant}
      data-size={size}
      className={cn('ar-r-status-pill', `ar-r-badge--${variant}`, `ar-r-badge--${size}`, className)}
      {...props}
    >
      {dot ? <span className="ar-r-status-pill__dot" aria-hidden="true" /> : null}
      <span>{children}</span>
    </span>
  );
}
