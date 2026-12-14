import * as react from 'react';

interface PaginationProps {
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
declare function Pagination({ page, pageCount, onPageChange, totalItems, pageSize, pageSizeOptions, onPageSizeChange, 'aria-label': ariaLabel, className, }: PaginationProps): react.JSX.Element;

export { Pagination };
export type { PaginationProps };
