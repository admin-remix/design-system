'use client';

import {
  Pagination as UiPagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from '@ui-sdk/react/pagination';
import { cn } from '../lib/cn';
import { ChevronLeftIcon, ChevronRightIcon, EllipsisIcon } from '../lib/icons';

export interface PaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  totalItems?: number;
  pageSize?: number;
  pageSizeOptions?: number[];
  onPageSizeChange?: (pageSize: number) => void;
  'aria-label'?: string;
  className?: string;
}

export function Pagination({
  page,
  pageCount,
  onPageChange,
  totalItems,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
  'aria-label': ariaLabel = 'Pagination',
  className,
}: PaginationProps) {
  const safeCount = Math.max(1, pageCount);
  const safePage = Math.min(Math.max(1, page), safeCount);
  const rangeStart =
    totalItems !== undefined && pageSize !== undefined && totalItems > 0
      ? (safePage - 1) * pageSize + 1
      : null;
  const rangeEnd =
    totalItems !== undefined && pageSize !== undefined && totalItems > 0
      ? Math.min(safePage * pageSize, totalItems)
      : null;

  return (
    <div data-slot="pagination-bar" className={cn('ar-r-pagination-bar', className)}>
      <div className="ar-r-pagination-bar__meta">
        {rangeStart !== null && rangeEnd !== null && totalItems !== undefined ? (
          <span className="ar-r-pagination-bar__range">
            Showing <strong>{rangeStart.toLocaleString()}</strong>–<strong>{rangeEnd.toLocaleString()}</strong> of{' '}
            <strong>{totalItems.toLocaleString()}</strong>
          </span>
        ) : null}
        {onPageSizeChange && pageSize !== undefined && pageSizeOptions && pageSizeOptions.length > 0 ? (
          <label className="ar-r-pagination-bar__size">
            <span>Rows</span>
            <select
              aria-label="Rows per page"
              value={pageSize}
              onChange={(event) => onPageSizeChange(Number(event.target.value))}
              className="ar-r-pagination-bar__select"
            >
              {pageSizeOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </div>

      <UiPagination
        aria-label={ariaLabel}
        page={safePage}
        pageCount={safeCount}
        onPageChange={(next) => onPageChange(next)}
        className="ar-r-pagination"
      >
        <PaginationList className="ar-r-pagination__list">
          {({ items }) => (
            <>
              <PaginationItem>
                <PaginationPrevious className="ar-r-pagination__btn" aria-label="Previous page">
                  <ChevronLeftIcon width={15} height={15} />
                  <span className="ar-r-pagination__step-text">Previous</span>
                </PaginationPrevious>
              </PaginationItem>
              {items.map((item) => (
                <PaginationItem key={item}>
                  {typeof item === 'number' ? (
                    <PaginationLink page={item} className="ar-r-pagination__page" />
                  ) : (
                    <PaginationEllipsis className="ar-r-pagination__ellipsis">
                      <EllipsisIcon width={14} height={14} />
                    </PaginationEllipsis>
                  )}
                </PaginationItem>
              ))}
              <PaginationItem>
                <PaginationNext className="ar-r-pagination__btn" aria-label="Next page">
                  <span className="ar-r-pagination__step-text">Next</span>
                  <ChevronRightIcon width={15} height={15} />
                </PaginationNext>
              </PaginationItem>
            </>
          )}
        </PaginationList>
      </UiPagination>
    </div>
  );
}
