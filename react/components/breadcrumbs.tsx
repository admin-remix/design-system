import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib/cn';
import { ChevronRightIcon } from '../lib/icons';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
  separator?: ReactNode;
  renderLink?: (item: BreadcrumbItem, className: string) => ReactNode;
}

export function Breadcrumbs({
  items,
  separator,
  renderLink,
  className,
  ...props
}: BreadcrumbsProps) {
  if (items.length === 0) return null;

  return (
    <nav
      data-slot="breadcrumbs"
      aria-label="Breadcrumb"
      className={cn('ar-r-breadcrumbs', className)}
      {...props}
    >
      <ol className="ar-r-breadcrumbs__list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="ar-r-breadcrumbs__item">
              {index > 0 ? (
                <span className="ar-r-breadcrumbs__sep" aria-hidden="true">
                  {separator ?? <ChevronRightIcon width={14} height={14} />}
                </span>
              ) : null}
              {isLast ? (
                <span className="ar-r-breadcrumbs__current" aria-current="page">
                  {item.label}
                </span>
              ) : renderLink ? (
                renderLink(item, 'ar-r-breadcrumbs__link')
              ) : item.href ? (
                <a href={item.href} onClick={item.onClick} className="ar-r-breadcrumbs__link">
                  {item.label}
                </a>
              ) : (
                <span className="ar-r-breadcrumbs__text">{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
