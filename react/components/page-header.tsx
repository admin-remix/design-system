import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib/cn';

export interface PageHeaderProps extends HTMLAttributes<HTMLElement> {
  title: string;
  description?: string;
  breadcrumbs?: ReactNode;
  badge?: ReactNode;
  actions?: ReactNode;
}

export function PageHeader({
  title,
  description,
  breadcrumbs,
  badge,
  actions,
  className,
  ...props
}: PageHeaderProps) {
  return (
    <header data-slot="page-header" className={cn('ar-r-page-header', className)} {...props}>
      {breadcrumbs ? <div className="ar-r-page-header__breadcrumbs">{breadcrumbs}</div> : null}
      <div className="ar-r-page-header__row">
        <div className="ar-r-page-header__heading">
          <div className="ar-r-page-header__title-row">
            <h1 className="ar-r-page-header__title">{title}</h1>
            {badge ? <div className="ar-r-page-header__badge">{badge}</div> : null}
          </div>
          {description ? <p className="ar-r-page-header__description">{description}</p> : null}
        </div>
        {actions ? <div className="ar-r-page-header__actions">{actions}</div> : null}
      </div>
    </header>
  );
}
