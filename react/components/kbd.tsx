import type { HTMLAttributes } from 'react';
import { cn } from '../lib/cn';

export interface KbdProps extends HTMLAttributes<HTMLElement> {
  className?: string;
}

/** Keyboard shortcut chip — server-safe. */
export function Kbd({ className, ...props }: KbdProps) {
  return <kbd data-slot="kbd" className={cn('ar-r-kbd', className)} {...props} />;
}
