'use client';

import {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  flexRender,
  getCoreRowModel,
  getExpandedRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ExpandedState,
  type Row,
  type RowSelectionState,
  type SortingState,
  type VisibilityState,
} from '@tanstack/react-table';
import { useVirtualizer } from '@tanstack/react-virtual';
import { cn } from '../../lib/cn';
import {
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  ChevronUpIcon,
  ColumnsIcon,
} from '../../lib/icons';
import { Button } from '../button';
import { Checkbox } from '../checkbox';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../dropdown-menu';
import { EmptyState } from '../empty-state';
import { ErrorState } from '../error-state';
import { Pagination, type PaginationProps } from '../pagination';
import { SkeletonTable } from '../skeleton';
import { FilterBar, type ActiveFilterChip } from '../toolbar';
import { fitVisibleColumnIds, type ColumnFitMeta } from './column-fit';

export type HarborColumnMeta = ColumnFitMeta;

export interface DataTableBulkAction<TData> {
  id: string;
  label: string;
  icon?: ReactNode;
  destructive?: boolean;
  disabled?: boolean;
  onAction: (rows: TData[]) => void | Promise<void>;
}

export interface DataTableProps<TData> {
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

const SELECT_COL_ID = '__ar_select';
const EXPAND_COL_ID = '__ar_expand';

function columnLabel<TData>(col: ColumnDef<TData, unknown>, fallbackId: string): string {
  if (typeof col.header === 'string' && col.header.trim()) return col.header;
  return fallbackId;
}

function resolveColumnId<TData>(col: ColumnDef<TData, unknown>, index: number): string {
  if (col.id) return col.id;
  if ('accessorKey' in col && typeof col.accessorKey === 'string') return col.accessorKey;
  return `col_${index}`;
}

export function DataTable<TData>({
  data,
  columns,
  getRowId,
  renderSubComponent,
  getRowCanExpand,
  expandPosition = 'end',
  expanded: controlledExpanded,
  onExpandedChange,
  selectable = false,
  rowSelection: controlledSelection,
  onRowSelectionChange,
  bulkActions,
  sorting: controlledSorting,
  onSortingChange,
  manualSorting = false,
  searchable = false,
  searchValue: controlledSearch,
  onSearchChange,
  searchPlaceholder = 'Filter rows…',
  filterSlot,
  activeFilters,
  onClearFilters,
  toolbarActions,
  showColumnChooser = true,
  showToolbar,
  loading = false,
  skeletonRows = 6,
  error = null,
  onRetry,
  emptyTitle = 'No results found',
  emptyDescription = 'Try adjusting your search or filter criteria, or add a new record.',
  emptyAction,
  maxHeight = 560,
  virtualizeThreshold = 50,
  estimateRowHeight = 46,
  pagination,
  onRowClick,
  'aria-label': ariaLabel = 'Data table',
  className,
}: DataTableProps<TData>) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [internalSorting, setInternalSorting] = useState<SortingState>([]);
  const [internalExpanded, setInternalExpanded] = useState<ExpandedState>({});
  const [internalSelection, setInternalSelection] = useState<RowSelectionState>({});
  const [internalSearch, setInternalSearch] = useState('');
  const [manualColumnOverrides, setManualColumnOverrides] = useState<Record<string, boolean>>({});
  const [runningBulkId, setRunningBulkId] = useState<string | null>(null);

  const sorting = controlledSorting ?? internalSorting;
  const expanded = controlledExpanded ?? internalExpanded;
  const rowSelection = controlledSelection ?? internalSelection;
  const search = controlledSearch ?? internalSearch;

  const handleSortingChange = useCallback(
    (updater: SortingState | ((prev: SortingState) => SortingState)) => {
      const next = typeof updater === 'function' ? updater(sorting) : updater;
      if (onSortingChange) onSortingChange(next);
      else setInternalSorting(next);
    },
    [sorting, onSortingChange],
  );

  const handleExpandedChange = useCallback(
    (updater: ExpandedState | ((prev: ExpandedState) => ExpandedState)) => {
      const next = typeof updater === 'function' ? updater(expanded) : updater;
      if (onExpandedChange) onExpandedChange(next);
      else setInternalExpanded(next);
    },
    [expanded, onExpandedChange],
  );

  const handleSelectionChange = useCallback(
    (updater: RowSelectionState | ((prev: RowSelectionState) => RowSelectionState)) => {
      const next = typeof updater === 'function' ? updater(rowSelection) : updater;
      if (onRowSelectionChange) onRowSelectionChange(next);
      else setInternalSelection(next);
    },
    [rowSelection, onRowSelectionChange],
  );

  const handleSearchChange = useCallback(
    (next: string) => {
      if (onSearchChange) onSearchChange(next);
      else setInternalSearch(next);
    },
    [onSearchChange],
  );

  // Measure the scroll container width for responsive priority-based column hiding.
  useEffect(() => {
    const node = scrollRef.current;
    if (!node) return;
    const update = () => setContainerWidth(node.clientWidth);
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? node.clientWidth;
      setContainerWidth(Math.round(width));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const dataColumnSpecs = useMemo(
    () =>
      columns.map((col, idx) => ({
        id: resolveColumnId(col, idx),
        label: columnLabel(col, resolveColumnId(col, idx)),
        meta: col.meta as HarborColumnMeta | undefined,
      })),
    [columns],
  );

  const reservedWidth = (selectable ? 44 : 0) + (renderSubComponent ? 44 : 0);

  const columnVisibility: VisibilityState = useMemo(
    () => fitVisibleColumnIds(dataColumnSpecs, containerWidth, reservedWidth, manualColumnOverrides),
    [dataColumnSpecs, containerWidth, reservedWidth, manualColumnOverrides],
  );

  const hiddenCount = useMemo(
    () => dataColumnSpecs.filter((col) => columnVisibility[col.id] === false).length,
    [dataColumnSpecs, columnVisibility],
  );

  const allColumns = useMemo<ColumnDef<TData, unknown>[]>(() => {
    const list: ColumnDef<TData, unknown>[] = [];

    if (selectable) {
      list.push({
        id: SELECT_COL_ID,
        enableSorting: false,
        enableHiding: false,
        size: 44,
        header: ({ table }) => (
          <div className="ar-r-table__check-cell">
            <Checkbox
              aria-label="Select all rows"
              checked={
                table.getIsAllRowsSelected()
                  ? true
                  : table.getIsSomeRowsSelected()
                    ? 'indeterminate'
                    : false
              }
              onCheckedChange={(checked) => table.toggleAllRowsSelected(checked === true)}
            />
          </div>
        ),
        cell: ({ row }) => (
          <div
            className="ar-r-table__check-cell"
            onClick={(event) => event.stopPropagation()}
          >
            <Checkbox
              aria-label={`Select row ${row.index + 1}`}
              checked={row.getIsSelected()}
              disabled={!row.getCanSelect()}
              onCheckedChange={(checked) => row.toggleSelected(checked === true)}
            />
          </div>
        ),
      });
    }

    const expandCol: ColumnDef<TData, unknown> | null = renderSubComponent
      ? {
          id: EXPAND_COL_ID,
          enableSorting: false,
          enableHiding: false,
          size: 44,
          header: () => <span className="ar-r-sr-only">Expand row</span>,
          cell: ({ row }) => {
            if (!row.getCanExpand()) return null;
            const isExpanded = row.getIsExpanded();
            return (
              <button
                type="button"
                data-slot="row-expand-trigger"
                aria-expanded={isExpanded}
                aria-label={isExpanded ? `Collapse row ${row.index + 1}` : `Expand row ${row.index + 1}`}
                className="ar-r-table__expand-btn"
                onClick={(event) => {
                  event.stopPropagation();
                  row.toggleExpanded();
                }}
              >
                {isExpanded ? (
                  <ChevronDownIcon width={16} height={16} />
                ) : (
                  <ChevronRightIcon width={16} height={16} />
                )}
              </button>
            );
          },
        }
      : null;

    if (expandCol && expandPosition === 'start') {
      list.push(expandCol);
    }

    list.push(...columns);

    if (expandCol && expandPosition === 'end') {
      list.push(expandCol);
    }

    return list;
  }, [columns, selectable, renderSubComponent, expandPosition]);

  const table = useReactTable({
    data,
    columns: allColumns,
    getRowId,
    state: {
      sorting,
      expanded,
      rowSelection,
      columnVisibility,
      globalFilter: searchable && !onSearchChange ? search : undefined,
    },
    manualSorting,
    enableRowSelection: selectable,
    getRowCanExpand: (row) => (renderSubComponent ? (getRowCanExpand ? getRowCanExpand(row) : true) : false),
    onSortingChange: handleSortingChange,
    onExpandedChange: handleExpandedChange,
    onRowSelectionChange: handleSelectionChange,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: manualSorting ? undefined : getSortedRowModel(),
    getFilteredRowModel: searchable && !onSearchChange ? getFilteredRowModel() : undefined,
    getExpandedRowModel: renderSubComponent ? getExpandedRowModel() : undefined,
  });

  const rows = table.getRowModel().rows;
  const selectedRows = table.getSelectedRowModel().rows;
  const shouldVirtualize = rows.length >= virtualizeThreshold;

  const rowVirtualizer = useVirtualizer({
    count: shouldVirtualize ? rows.length : 0,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => estimateRowHeight,
    overscan: 10,
    enabled: shouldVirtualize,
  });

  const virtualItems = shouldVirtualize ? rowVirtualizer.getVirtualItems() : [];
  const paddingTop = shouldVirtualize && virtualItems.length > 0 ? virtualItems[0].start : 0;
  const paddingBottom =
    shouldVirtualize && virtualItems.length > 0
      ? rowVirtualizer.getTotalSize() - virtualItems[virtualItems.length - 1].end
      : 0;

  const visibleColCount = Math.max(1, table.getVisibleLeafColumns().length);
  const hasToolbarContent =
    showToolbar ??
    Boolean(
      searchable ||
        filterSlot ||
        (activeFilters && activeFilters.length > 0) ||
        toolbarActions ||
        showColumnChooser,
    );

  const errorMessage = error instanceof Error ? error.message : typeof error === 'string' ? error : null;
  const isFiltered = Boolean(search.trim() || (activeFilters && activeFilters.length > 0));

  async function runBulkAction(action: DataTableBulkAction<TData>) {
    if (runningBulkId) return;
    setRunningBulkId(action.id);
    try {
      await action.onAction(selectedRows.map((row) => row.original));
    } finally {
      setRunningBulkId(null);
    }
  }

  const columnChooserNode = showColumnChooser ? (
    <DropdownMenu>
      <DropdownMenuTrigger className="ar-r-btn ar-r-btn--secondary ar-r-btn--sm">
        <ColumnsIcon width={14} height={14} />
        <span>Columns</span>
        {hiddenCount > 0 ? <span className="ar-r-table__hidden-pill">{hiddenCount} hidden</span> : null}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
        {dataColumnSpecs.map((spec) => {
          const isVisible = columnVisibility[spec.id] !== false;
          const pinned = Boolean(spec.meta?.alwaysVisible);
          return (
            <DropdownMenuCheckboxItem
              key={spec.id}
              value={spec.id}
              checked={isVisible}
              disabled={pinned}
              closeOnSelect={false}
              onCheckedChange={(checked) =>
                setManualColumnOverrides((prev) => ({ ...prev, [spec.id]: checked }))
              }
            >
              {spec.label}
            </DropdownMenuCheckboxItem>
          );
        })}
        {Object.keys(manualColumnOverrides).length > 0 ? (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem value="__reset" onSelect={() => setManualColumnOverrides({})}>
              Reset to auto-fit
            </DropdownMenuItem>
          </>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  ) : null;

  const renderRowPair = (row: Row<TData>, virtualIndex?: number) => {
    const isExpanded = row.getIsExpanded();
    const isSelected = row.getIsSelected();
    return (
      <Fragment key={row.id}>
        <tr
          data-slot="table-row"
          data-index={virtualIndex}
          data-selected={isSelected ? '' : undefined}
          data-expanded={isExpanded ? '' : undefined}
          ref={shouldVirtualize ? rowVirtualizer.measureElement : undefined}
          className={cn(
            'ar-r-table__row',
            onRowClick && 'ar-r-table__row--clickable',
            isSelected && 'ar-r-table__row--selected',
          )}
          onClick={onRowClick ? () => onRowClick(row.original) : undefined}
        >
          {row.getVisibleCells().map((cell) => {
            const meta = cell.column.columnDef.meta as HarborColumnMeta | undefined;
            const isUtility = cell.column.id === SELECT_COL_ID || cell.column.id === EXPAND_COL_ID;
            const raw = cell.getValue();
            const tip =
              !isUtility && (typeof raw === 'string' || typeof raw === 'number')
                ? String(raw)
                : undefined;
            return (
              <td
                key={cell.id}
                data-align={meta?.align}
                title={tip}
                className={cn(
                  'ar-r-table__cell',
                  isUtility && 'ar-r-table__cell--utility',
                  cell.column.id === EXPAND_COL_ID && 'ar-r-table__cell--expand',
                )}
              >
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </td>
            );
          })}
        </tr>
        {isExpanded && renderSubComponent ? (
          <tr data-slot="table-expanded-row" className="ar-r-table__expanded-row">
            <td colSpan={visibleColCount} className="ar-r-table__expanded-cell">
              {renderSubComponent(row)}
            </td>
          </tr>
        ) : null}
      </Fragment>
    );
  };

  return (
    <div data-slot="data-table" className={cn('ar-r-table-shell', className)}>
      {hasToolbarContent ? (
        <div className="ar-r-table-shell__toolbar">
          <FilterBar
            search={searchable ? search : undefined}
            onSearchChange={searchable ? handleSearchChange : undefined}
            searchPlaceholder={searchPlaceholder}
            filters={filterSlot}
            activeFilters={activeFilters}
            onClearFilters={onClearFilters}
            summary={
              !loading && !errorMessage ? (
                <span className="ar-r-table-shell__count">
                  {rows.length.toLocaleString()} {rows.length === 1 ? 'row' : 'rows'}
                </span>
              ) : null
            }
            actions={
              <>
                {columnChooserNode}
                {toolbarActions}
              </>
            }
          />
        </div>
      ) : null}

      {selectable && selectedRows.length > 0 ? (
        <div
          data-slot="bulk-action-bar"
          role="region"
          aria-label="Bulk actions"
          className="ar-r-table-shell__bulk"
        >
          <span className="ar-r-table-shell__bulk-count">
            <strong>{selectedRows.length.toLocaleString()}</strong> selected
          </span>
          <div className="ar-r-table-shell__bulk-actions">
            {bulkActions?.map((action) => (
              <Button
                key={action.id}
                size="sm"
                variant={action.destructive ? 'destructive' : 'secondary'}
                disabled={action.disabled || Boolean(runningBulkId)}
                loading={runningBulkId === action.id}
                onClick={() => runBulkAction(action)}
              >
                {action.icon}
                {action.label}
              </Button>
            ))}
            <Button
              size="sm"
              variant="ghost"
              onClick={() => table.resetRowSelection()}
            >
              Clear selection
            </Button>
          </div>
        </div>
      ) : null}

      <div
        ref={scrollRef}
        data-slot="table-viewport"
        className="ar-r-table-shell__viewport"
        style={{
          maxHeight: typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight,
        }}
      >
        {loading ? (
          <div className="ar-r-table-shell__state">
            <SkeletonTable rows={skeletonRows} columns={Math.min(5, Math.max(3, columns.length))} />
          </div>
        ) : errorMessage ? (
          <div className="ar-r-table-shell__state">
            <ErrorState
              compact
              title="Unable to load table"
              description={errorMessage}
              action={
                onRetry ? (
                  <Button variant="primary" size="sm" onClick={onRetry}>
                    Retry
                  </Button>
                ) : undefined
              }
            />
          </div>
        ) : rows.length === 0 ? (
          <div className="ar-r-table-shell__state">
            <EmptyState
              compact
              title={emptyTitle}
              description={emptyDescription}
              action={
                emptyAction ??
                (isFiltered ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      handleSearchChange('');
                      onClearFilters?.();
                    }}
                  >
                    Clear filters
                  </Button>
                ) : undefined)
              }
            />
          </div>
        ) : (
          <table aria-label={ariaLabel} className="ar-r-table">
            <thead className="ar-r-table__head">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    const meta = header.column.columnDef.meta as HarborColumnMeta | undefined;
                    const isUtility =
                      header.column.id === SELECT_COL_ID || header.column.id === EXPAND_COL_ID;
                    const canSort = header.column.getCanSort();
                    const sortState = header.column.getIsSorted();
                    const ariaSort = !canSort
                      ? undefined
                      : sortState === 'asc'
                        ? 'ascending'
                        : sortState === 'desc'
                          ? 'descending'
                          : 'none';

                    return (
                      <th
                        key={header.id}
                        scope="col"
                        aria-sort={ariaSort}
                        data-align={meta?.align}
                        style={
                          isUtility
                            ? { width: 44, minWidth: 44 }
                            : meta?.minWidth
                              ? { minWidth: meta.minWidth }
                              : undefined
                        }
                        className={cn(
                          'ar-r-table__th',
                          isUtility && 'ar-r-table__th--utility',
                          header.column.id === EXPAND_COL_ID && 'ar-r-table__th--expand',
                        )}
                      >
                        {header.isPlaceholder ? null : canSort ? (
                          <button
                            type="button"
                            className="ar-r-table__sort-btn"
                            onClick={header.column.getToggleSortingHandler()}
                          >
                            <span>
                              {flexRender(header.column.columnDef.header, header.getContext())}
                            </span>
                            <span className="ar-r-table__sort-icon" aria-hidden="true">
                              {sortState === 'asc' ? (
                                <ChevronUpIcon width={14} height={14} />
                              ) : sortState === 'desc' ? (
                                <ChevronDownIcon width={14} height={14} />
                              ) : (
                                <ChevronsUpDownIcon width={14} height={14} />
                              )}
                            </span>
                          </button>
                        ) : (
                          flexRender(header.column.columnDef.header, header.getContext())
                        )}
                      </th>
                    );
                  })}
                </tr>
              ))}
            </thead>
            <tbody className="ar-r-table__body">
              {shouldVirtualize ? (
                <>
                  {paddingTop > 0 ? (
                    <tr aria-hidden="true">
                      <td colSpan={visibleColCount} style={{ height: paddingTop, padding: 0, border: 0 }} />
                    </tr>
                  ) : null}
                  {virtualItems.map((virtualRow) => {
                    const row = rows[virtualRow.index];
                    return row ? renderRowPair(row, virtualRow.index) : null;
                  })}
                  {paddingBottom > 0 ? (
                    <tr aria-hidden="true">
                      <td colSpan={visibleColCount} style={{ height: paddingBottom, padding: 0, border: 0 }} />
                    </tr>
                  ) : null}
                </>
              ) : (
                rows.map((row) => renderRowPair(row))
              )}
            </tbody>
          </table>
        )}
      </div>

      {pagination ? (
        <div className="ar-r-table-shell__footer">
          <Pagination {...pagination} />
        </div>
      ) : null}
    </div>
  );
}
