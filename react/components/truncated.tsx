import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib/cn';

export interface TruncatedProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  /** Tooltip text shown when content is truncated (native title). */
  tip?: string;
  className?: string;
}

/** Single-line ellipsis with a native title tooltip — server-safe. */
export function Truncated({ children, tip, title, className, ...props }: TruncatedProps) {
  return (
    <span
      data-slot="truncated"
      title={tip ?? title}
      className={cn('ar-r-truncated', className)}
      {...props}
    >
      {children}
    </span>
  );
}
