import type { HTMLAttributes } from 'react';
import { cn } from '../lib/cn';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  circle?: boolean;
}

export function Skeleton({ circle = false, className, ...props }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn('ar-r-skeleton', circle && 'ar-r-skeleton--circle', className)}
      {...props}
    />
  );
}

export interface SkeletonTextProps extends HTMLAttributes<HTMLDivElement> {
  lines?: number;
}

export function SkeletonText({ lines = 3, className, ...props }: SkeletonTextProps) {
  return (
    <div data-slot="skeleton-text" aria-hidden="true" className={cn('ar-r-skeleton-text', className)} {...props}>
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton
          key={index}
          className="ar-r-skeleton-text__line"
          style={{ width: index === lines - 1 && lines > 1 ? '68%' : '100%' }}
        />
      ))}
    </div>
  );
}

export interface SkeletonTableProps extends HTMLAttributes<HTMLDivElement> {
  rows?: number;
  columns?: number;
}

export function SkeletonTable({ rows = 6, columns = 5, className, ...props }: SkeletonTableProps) {
  return (
    <div
      data-slot="skeleton-table"
      role="status"
      aria-label="Loading table data"
      className={cn('ar-r-skeleton-table', className)}
      {...props}
    >
      <div className="ar-r-skeleton-table__head">
        {Array.from({ length: columns }, (_, c) => (
          <Skeleton key={c} className="ar-r-skeleton-table__cell ar-r-skeleton-table__cell--head" />
        ))}
      </div>
      {Array.from({ length: rows }, (_, r) => (
        <div key={r} className="ar-r-skeleton-table__row">
          {Array.from({ length: columns }, (_, c) => (
            <Skeleton
              key={c}
              className="ar-r-skeleton-table__cell"
              style={{ width: c === 0 ? '85%' : `${55 + ((r * 17 + c * 23) % 35)}%` }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
