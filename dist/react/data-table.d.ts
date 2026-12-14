import * as react from 'react';
import { ReactNode } from 'react';
import { ColumnDef, Row, ExpandedState, RowSelectionState, SortingState } from '@tanstack/react-table';
export { ColumnDef, ExpandedState, Row, RowSelectionState, SortingState } from '@tanstack/react-table';
import { PaginationProps } from './pagination.js';
import { ActiveFilterChip } from './toolbar.js';
import '@ui-sdk/react/toolbar';

interface ColumnFitMeta {
    /** Lower number = higher priority (1 stays visible longest; default 50). */
    priority?: number;
    /** Minimum pixel width budgeted when fitting columns into the container. */
    minWidth?: number;
    /** Pin column so responsive hiding never drops it. */
    alwaysVisible?: boolean;
    /** Hide by default until the user toggles it on via the column chooser. */
    defaultHidden?: boolean;
    /** Optional text alignment. */
    align?: 'left' | 'center' | 'right';
}
interface ColumnFitSpec {
    id: string;
    meta?: ColumnFitMeta;
}
/**
 * Pure responsive column-fitting algorithm.
 * Given an ordered list of data columns and the available viewport width,
 * returns the set of column IDs that fit without overflowing.
 *
 * Manual user overrides (`true` = force show, `false` = force hide) always win,
 * allowing horizontal scroll inside the table container if the user opts into
 * more columns than the container width.
 */
declare function fitVisibleColumnIds(columns: ColumnFitSpec[], containerWidth: number, reservedWidth?: number, manualOverrides?: Record<string, boolean>): Record<string, boolean>;

type HarborColumnMeta = ColumnFitMeta;
interface DataTableBulkAction<TData> {
    id: string;
    label: string;
    icon?: ReactNode;
    destructive?: boolean;
    disabled?: boolean;
    onAction: (rows: TData[]) => void | Promise<void>;
}
interface DataTableProps<TData> {
    data: TData[];
    columns: ColumnDef<TData, unknown>[];
    getRowId?: (row: TData, index: number) => string;
    /** Expandable detail panel. Caret sits on the RIGHT by default (`expandPosition="end"`). */
    renderSubComponent?: (row: Row<TData>) => ReactNode;
    getRowCanExpand?: (row: Row<TData>) => boolean;
    expandPosition?: 'end' | 'start';
    expanded?: ExpandedState;
    onExpandedChange?: (expanded: ExpandedState) => void;
    /** Row selection & sticky bulk action bar. */
    selectable?: boolean;
    rowSelection?: RowSelectionState;
    onRowSelectionChange?: (selection: RowSelectionState) => void;
    bulkActions?: DataTableBulkAction<TData>[];
    /** Sorting (client-side by default; pass `manualSorting` + `onSortingChange` for server-side). */
    sorting?: SortingState;
    onSortingChange?: (sorting: SortingState) => void;
    manualSorting?: boolean;
    /** Toolbar, search, and filters. */
    searchable?: boolean;
    searchValue?: string;
    onSearchChange?: (value: string) => void;
    searchPlaceholder?: string;
    filterSlot?: ReactNode;
    activeFilters?: ActiveFilterChip[];
    onClearFilters?: () => void;
    toolbarActions?: ReactNode;
    showColumnChooser?: boolean;
    showToolbar?: boolean;
    /** States. */
    loading?: boolean;
    skeletonRows?: number;
    error?: string | Error | null;
    onRetry?: () => void;
    emptyTitle?: string;
    emptyDescription?: string;
    emptyAction?: ReactNode;
    /** Virtualization & sizing. */
    maxHeight?: number | string;
    virtualizeThreshold?: number;
    estimateRowHeight?: number;
    /** Optional integrated pagination bar. */
    pagination?: PaginationProps;
    /** Row click handler (optional). */
    onRowClick?: (row: TData) => void;
    'aria-label'?: string;
    className?: string;
}
declare function DataTable<TData>({ data, columns, getRowId, renderSubComponent, getRowCanExpand, expandPosition, expanded: controlledExpanded, onExpandedChange, selectable, rowSelection: controlledSelection, onRowSelectionChange, bulkActions, sorting: controlledSorting, onSortingChange, manualSorting, searchable, searchValue: controlledSearch, onSearchChange, searchPlaceholder, filterSlot, activeFilters, onClearFilters, toolbarActions, showColumnChooser, showToolbar, loading, skeletonRows, error, onRetry, emptyTitle, emptyDescription, emptyAction, maxHeight, virtualizeThreshold, estimateRowHeight, pagination, onRowClick, 'aria-label': ariaLabel, className, }: DataTableProps<TData>): react.JSX.Element;

export { DataTable, fitVisibleColumnIds };
export type { ColumnFitMeta, ColumnFitSpec, DataTableBulkAction, DataTableProps, HarborColumnMeta };
