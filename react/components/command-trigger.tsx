'use client';

import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib/cn';
import { SearchIcon } from '../lib/icons';
import { Kbd } from './kbd';

export interface CommandTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  keys?: ReactNode;
  className?: string;
}

/**
 * Topbar Cmd-K affordance. Wires to the app's command palette via `onClick`.
 */
export function CommandTrigger({
  label = 'Search…',
  keys,
  className,
  type = 'button',
  ...props
}: CommandTriggerProps) {
  return (
    <button
      type={type}
      data-slot="command-trigger"
      className={cn('ar-r-command-trigger', className)}
      {...props}
    >
      <SearchIcon width={14} height={14} aria-hidden="true" />
      <span className="ar-r-command-trigger__label">{label}</span>
      <span className="ar-r-command-trigger__keys">
        {keys ?? (
          <>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </>
        )}
      </span>
    </button>
  );
}
