import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib/cn';
import { InboxIcon } from '../lib/icons';

export interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  secondaryAction?: ReactNode;
  compact?: boolean;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  secondaryAction,
  compact = false,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      data-slot="empty-state"
      className={cn('ar-r-state', compact && 'ar-r-state--compact', className)}
      {...props}
    >
      <div className="ar-r-state__icon" aria-hidden="true">
        {icon ?? <InboxIcon width={22} height={22} />}
      </div>
      <h3 className="ar-r-state__title">{title}</h3>
      {description ? <p className="ar-r-state__description">{description}</p> : null}
      {action || secondaryAction ? (
        <div className="ar-r-state__actions">
          {action}
          {secondaryAction}
        </div>
      ) : null}
    </div>
  );
}
