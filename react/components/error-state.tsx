import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib/cn';
import { AlertCircleIcon } from '../lib/icons';

export interface ErrorStateProps extends HTMLAttributes<HTMLDivElement> {
  icon?: ReactNode;
  title?: string;
  description?: string;
  details?: string;
  action?: ReactNode;
  secondaryAction?: ReactNode;
  compact?: boolean;
}

export function ErrorState({
  icon,
  title = 'Something went wrong',
  description = 'We could not load this section. Try again or return to the previous page.',
  details,
  action,
  secondaryAction,
  compact = false,
  className,
  ...props
}: ErrorStateProps) {
  return (
    <div
      data-slot="error-state"
      role="alert"
      className={cn('ar-r-state ar-r-state--error', compact && 'ar-r-state--compact', className)}
      {...props}
    >
      <div className="ar-r-state__icon ar-r-state__icon--error" aria-hidden="true">
        {icon ?? <AlertCircleIcon width={22} height={22} />}
      </div>
      <h3 className="ar-r-state__title">{title}</h3>
      {description ? <p className="ar-r-state__description">{description}</p> : null}
      {details ? <pre className="ar-r-state__details">{details}</pre> : null}
      {action || secondaryAction ? (
        <div className="ar-r-state__actions">
          {action}
          {secondaryAction}
        </div>
      ) : null}
    </div>
  );
}
