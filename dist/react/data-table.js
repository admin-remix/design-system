'use client';
import {
  FilterBar
} from "./chunk-7ITYPDL3.js";
import {
  Pagination
} from "./chunk-XBMUBLCZ.js";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "./chunk-LMXSZTDZ.js";
import {
  Button
} from "./chunk-6UOESDLT.js";
import {
  Checkbox
} from "./chunk-MONLUVRG.js";
import {
  AlertCircleIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  ChevronsUpDownIcon,
  ColumnsIcon,
  InboxIcon
} from "./chunk-4KKWBFWX.js";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/data-table/DataTable.tsx
import {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
import {
  flexRender,
  getCoreRowModel,
  getExpandedRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable
} from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";

// react/components/empty-state.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function EmptyState({
  icon,
  title,
  description,
  action,
  secondaryAction,
  compact = false,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      "data-slot": "empty-state",
      className: cn("ar-r-state", compact && "ar-r-state--compact", className),
      ...props,
      children: [
        /* @__PURE__ */ jsx("div", { className: "ar-r-state__icon", "aria-hidden": "true", children: icon ?? /* @__PURE__ */ jsx(InboxIcon, { width: 22, height: 22 }) }),
        /* @__PURE__ */ jsx("h3", { className: "ar-r-state__title", children: title }),
        description ? /* @__PURE__ */ jsx("p", { className: "ar-r-state__description", children: description }) : null,
        action || secondaryAction ? /* @__PURE__ */ jsxs("div", { className: "ar-r-state__actions", children: [
          action,
          secondaryAction
        ] }) : null
      ]
    }
  );
}

// react/components/error-state.tsx
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function ErrorState({
  icon,
  title = "Something went wrong",
  description = "We could not load this section. Try again or return to the previous page.",
  details,
  action,
  secondaryAction,
  compact = false,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs2(
    "div",
    {
      "data-slot": "error-state",
      role: "alert",
      className: cn("ar-r-state ar-r-state--error", compact && "ar-r-state--compact", className),
      ...props,
      children: [
        /* @__PURE__ */ jsx2("div", { className: "ar-r-state__icon ar-r-state__icon--error", "aria-hidden": "true", children: icon ?? /* @__PURE__ */ jsx2(AlertCircleIcon, { width: 22, height: 22 }) }),
        /* @__PURE__ */ jsx2("h3", { className: "ar-r-state__title", children: title }),
        description ? /* @__PURE__ */ jsx2("p", { className: "ar-r-state__description", children: description }) : null,
        details ? /* @__PURE__ */ jsx2("pre", { className: "ar-r-state__details", children: details }) : null,
        action || secondaryAction ? /* @__PURE__ */ jsxs2("div", { className: "ar-r-state__actions", children: [
          action,
          secondaryAction
        ] }) : null
      ]
    }
  );
}

// react/components/skeleton.tsx
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
function Skeleton({ circle = false, className, ...props }) {
  return /* @__PURE__ */ jsx3(
    "div",
    {
      "data-slot": "skeleton",
      "aria-hidden": "true",
      className: cn("ar-r-skeleton", circle && "ar-r-skeleton--circle", className),
      ...props
    }
  );
}
function SkeletonTable({ rows = 6, columns = 5, className, ...props }) {
  return /* @__PURE__ */ jsxs3(
    "div",
    {
      "data-slot": "skeleton-table",
      role: "status",
      "aria-label": "Loading table data",
      className: cn("ar-r-skeleton-table", className),
      ...props,
      children: [
        /* @__PURE__ */ jsx3("div", { className: "ar-r-skeleton-table__head", children: Array.from({ length: columns }, (_, c) => /* @__PURE__ */ jsx3(Skeleton, { className: "ar-r-skeleton-table__cell ar-r-skeleton-table__cell--head" }, c)) }),
        Array.from({ length: rows }, (_, r) => /* @__PURE__ */ jsx3("div", { className: "ar-r-skeleton-table__row", children: Array.from({ length: columns }, (_2, c) => /* @__PURE__ */ jsx3(
          Skeleton,
          {
            className: "ar-r-skeleton-table__cell",
            style: { width: c === 0 ? "85%" : `${55 + (r * 17 + c * 23) % 35}%` }
          },
          c
        )) }, r))
      ]
    }
  );
}

// react/components/data-table/column-fit.ts
function fitVisibleColumnIds(columns, containerWidth, reservedWidth = 0, manualOverrides = {}) {
  const visibility = {};
  const budget = Math.max(0, containerWidth - reservedWidth);
  if (containerWidth <= 0) {
    for (const col of columns) {
      if (col.id in manualOverrides) {
        visibility[col.id] = manualOverrides[col.id];
      } else {
        visibility[col.id] = !col.meta?.defaultHidden;
      }
    }
    return visibility;
  }
  let used = 0;
  const candidates = [];
  columns.forEach((col, order) => {
    const minWidth = col.meta?.minWidth ?? 120;
    if (col.id in manualOverrides) {
      visibility[col.id] = manualOverrides[col.id];
      if (manualOverrides[col.id]) used += minWidth;
      return;
    }
    if (col.meta?.alwaysVisible) {
      visibility[col.id] = true;
      used += minWidth;
      return;
    }
    if (col.meta?.defaultHidden) {
      visibility[col.id] = false;
      return;
    }
    candidates.push({
      col,
      priority: col.meta?.priority ?? 50,
      minWidth,
      order
    });
  });
  candidates.sort((a, b) => a.priority !== b.priority ? a.priority - b.priority : a.order - b.order);
  let visibleCount = Object.values(visibility).filter(Boolean).length;
  for (const item of candidates) {
    if (visibleCount === 0 || used + item.minWidth <= budget) {
      visibility[item.col.id] = true;
      used += item.minWidth;
      visibleCount += 1;
    } else {
      visibility[item.col.id] = false;
    }
  }
  return visibility;
}

// react/components/data-table/DataTable.tsx
import { Fragment as Fragment2, jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
var SELECT_COL_ID = "__ar_select";
var EXPAND_COL_ID = "__ar_expand";
function columnLabel(col, fallbackId) {
  if (typeof col.header === "string" && col.header.trim()) return col.header;
  return fallbackId;
}
function resolveColumnId(col, index) {
  if (col.id) return col.id;
  if ("accessorKey" in col && typeof col.accessorKey === "string") return col.accessorKey;
  return `col_${index}`;
}
function DataTable({
  data,
  columns,
  getRowId,
  renderSubComponent,
  getRowCanExpand,
  expandPosition = "end",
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
  searchPlaceholder = "Filter rows\u2026",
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
  emptyTitle = "No results found",
  emptyDescription = "Try adjusting your search or filter criteria, or add a new record.",
  emptyAction,
  maxHeight = 560,
  virtualizeThreshold = 50,
  estimateRowHeight = 46,
  pagination,
  onRowClick,
  "aria-label": ariaLabel = "Data table",
  className
}) {
  const scrollRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [internalSorting, setInternalSorting] = useState([]);
  const [internalExpanded, setInternalExpanded] = useState({});
  const [internalSelection, setInternalSelection] = useState({});
  const [internalSearch, setInternalSearch] = useState("");
  const [manualColumnOverrides, setManualColumnOverrides] = useState({});
  const [runningBulkId, setRunningBulkId] = useState(null);
  const sorting = controlledSorting ?? internalSorting;
  const expanded = controlledExpanded ?? internalExpanded;
  const rowSelection = controlledSelection ?? internalSelection;
  const search = controlledSearch ?? internalSearch;
  const handleSortingChange = useCallback(
    (updater) => {
      const next = typeof updater === "function" ? updater(sorting) : updater;
      if (onSortingChange) onSortingChange(next);
      else setInternalSorting(next);
    },
    [sorting, onSortingChange]
  );
  const handleExpandedChange = useCallback(
    (updater) => {
      const next = typeof updater === "function" ? updater(expanded) : updater;
      if (onExpandedChange) onExpandedChange(next);
      else setInternalExpanded(next);
    },
    [expanded, onExpandedChange]
  );
  const handleSelectionChange = useCallback(
    (updater) => {
      const next = typeof updater === "function" ? updater(rowSelection) : updater;
      if (onRowSelectionChange) onRowSelectionChange(next);
      else setInternalSelection(next);
    },
    [rowSelection, onRowSelectionChange]
  );
  const handleSearchChange = useCallback(
    (next) => {
      if (onSearchChange) onSearchChange(next);
      else setInternalSearch(next);
    },
    [onSearchChange]
  );
  useEffect(() => {
    const node = scrollRef.current;
    if (!node) return;
    const update = () => setContainerWidth(node.clientWidth);
    update();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? node.clientWidth;
      setContainerWidth(Math.round(width));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const dataColumnSpecs = useMemo(
    () => columns.map((col, idx) => ({
      id: resolveColumnId(col, idx),
      label: columnLabel(col, resolveColumnId(col, idx)),
      meta: col.meta
    })),
    [columns]
  );
  const reservedWidth = (selectable ? 44 : 0) + (renderSubComponent ? 44 : 0);
  const columnVisibility = useMemo(
    () => fitVisibleColumnIds(dataColumnSpecs, containerWidth, reservedWidth, manualColumnOverrides),
    [dataColumnSpecs, containerWidth, reservedWidth, manualColumnOverrides]
  );
  const hiddenCount = useMemo(
    () => dataColumnSpecs.filter((col) => columnVisibility[col.id] === false).length,
    [dataColumnSpecs, columnVisibility]
  );
  const allColumns = useMemo(() => {
    const list = [];
    if (selectable) {
      list.push({
        id: SELECT_COL_ID,
        enableSorting: false,
        enableHiding: false,
        size: 44,
        header: ({ table: table2 }) => /* @__PURE__ */ jsx4("div", { className: "ar-r-table__check-cell", children: /* @__PURE__ */ jsx4(
          Checkbox,
          {
            "aria-label": "Select all rows",
            checked: table2.getIsAllRowsSelected() ? true : table2.getIsSomeRowsSelected() ? "indeterminate" : false,
            onCheckedChange: (checked) => table2.toggleAllRowsSelected(checked === true)
          }
        ) }),
        cell: ({ row }) => /* @__PURE__ */ jsx4(
          "div",
          {
            className: "ar-r-table__check-cell",
            onClick: (event) => event.stopPropagation(),
            children: /* @__PURE__ */ jsx4(
              Checkbox,
              {
                "aria-label": `Select row ${row.index + 1}`,
                checked: row.getIsSelected(),
                disabled: !row.getCanSelect(),
                onCheckedChange: (checked) => row.toggleSelected(checked === true)
              }
            )
          }
        )
      });
    }
    const expandCol = renderSubComponent ? {
      id: EXPAND_COL_ID,
      enableSorting: false,
      enableHiding: false,
      size: 44,
      header: () => /* @__PURE__ */ jsx4("span", { className: "ar-r-sr-only", children: "Expand row" }),
      cell: ({ row }) => {
        if (!row.getCanExpand()) return null;
        const isExpanded = row.getIsExpanded();
        return /* @__PURE__ */ jsx4(
          "button",
          {
            type: "button",
            "data-slot": "row-expand-trigger",
            "aria-expanded": isExpanded,
            "aria-label": isExpanded ? `Collapse row ${row.index + 1}` : `Expand row ${row.index + 1}`,
            className: "ar-r-table__expand-btn",
            onClick: (event) => {
              event.stopPropagation();
              row.toggleExpanded();
            },
            children: isExpanded ? /* @__PURE__ */ jsx4(ChevronDownIcon, { width: 16, height: 16 }) : /* @__PURE__ */ jsx4(ChevronRightIcon, { width: 16, height: 16 })
          }
        );
      }
    } : null;
    if (expandCol && expandPosition === "start") {
      list.push(expandCol);
    }
    list.push(...columns);
    if (expandCol && expandPosition === "end") {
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
      globalFilter: searchable && !onSearchChange ? search : void 0
    },
    manualSorting,
    enableRowSelection: selectable,
    getRowCanExpand: (row) => renderSubComponent ? getRowCanExpand ? getRowCanExpand(row) : true : false,
    onSortingChange: handleSortingChange,
    onExpandedChange: handleExpandedChange,
    onRowSelectionChange: handleSelectionChange,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: manualSorting ? void 0 : getSortedRowModel(),
    getFilteredRowModel: searchable && !onSearchChange ? getFilteredRowModel() : void 0,
    getExpandedRowModel: renderSubComponent ? getExpandedRowModel() : void 0
  });
  const rows = table.getRowModel().rows;
  const selectedRows = table.getSelectedRowModel().rows;
  const shouldVirtualize = rows.length >= virtualizeThreshold;
  const rowVirtualizer = useVirtualizer({
    count: shouldVirtualize ? rows.length : 0,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => estimateRowHeight,
    overscan: 10,
    enabled: shouldVirtualize
  });
  const virtualItems = shouldVirtualize ? rowVirtualizer.getVirtualItems() : [];
  const paddingTop = shouldVirtualize && virtualItems.length > 0 ? virtualItems[0].start : 0;
  const paddingBottom = shouldVirtualize && virtualItems.length > 0 ? rowVirtualizer.getTotalSize() - virtualItems[virtualItems.length - 1].end : 0;
  const visibleColCount = Math.max(1, table.getVisibleLeafColumns().length);
  const hasToolbarContent = showToolbar ?? Boolean(
    searchable || filterSlot || activeFilters && activeFilters.length > 0 || toolbarActions || showColumnChooser
  );
  const errorMessage = error instanceof Error ? error.message : typeof error === "string" ? error : null;
  const isFiltered = Boolean(search.trim() || activeFilters && activeFilters.length > 0);
  async function runBulkAction(action) {
    if (runningBulkId) return;
    setRunningBulkId(action.id);
    try {
      await action.onAction(selectedRows.map((row) => row.original));
    } finally {
      setRunningBulkId(null);
    }
  }
  const columnChooserNode = showColumnChooser ? /* @__PURE__ */ jsxs4(DropdownMenu, { children: [
    /* @__PURE__ */ jsxs4(DropdownMenuTrigger, { className: "ar-r-btn ar-r-btn--secondary ar-r-btn--sm", children: [
      /* @__PURE__ */ jsx4(ColumnsIcon, { width: 14, height: 14 }),
      /* @__PURE__ */ jsx4("span", { children: "Columns" }),
      hiddenCount > 0 ? /* @__PURE__ */ jsxs4("span", { className: "ar-r-table__hidden-pill", children: [
        hiddenCount,
        " hidden"
      ] }) : null
    ] }),
    /* @__PURE__ */ jsxs4(DropdownMenuContent, { align: "end", children: [
      /* @__PURE__ */ jsx4(DropdownMenuLabel, { children: "Toggle columns" }),
      dataColumnSpecs.map((spec) => {
        const isVisible = columnVisibility[spec.id] !== false;
        const pinned = Boolean(spec.meta?.alwaysVisible);
        return /* @__PURE__ */ jsx4(
          DropdownMenuCheckboxItem,
          {
            value: spec.id,
            checked: isVisible,
            disabled: pinned,
            closeOnSelect: false,
            onCheckedChange: (checked) => setManualColumnOverrides((prev) => ({ ...prev, [spec.id]: checked })),
            children: spec.label
          },
          spec.id
        );
      }),
      Object.keys(manualColumnOverrides).length > 0 ? /* @__PURE__ */ jsxs4(Fragment2, { children: [
        /* @__PURE__ */ jsx4(DropdownMenuSeparator, {}),
        /* @__PURE__ */ jsx4(DropdownMenuItem, { value: "__reset", onSelect: () => setManualColumnOverrides({}), children: "Reset to auto-fit" })
      ] }) : null
    ] })
  ] }) : null;
  const renderRowPair = (row, virtualIndex) => {
    const isExpanded = row.getIsExpanded();
    const isSelected = row.getIsSelected();
    return /* @__PURE__ */ jsxs4(Fragment, { children: [
      /* @__PURE__ */ jsx4(
        "tr",
        {
          "data-slot": "table-row",
          "data-index": virtualIndex,
          "data-selected": isSelected ? "" : void 0,
          "data-expanded": isExpanded ? "" : void 0,
          ref: shouldVirtualize ? rowVirtualizer.measureElement : void 0,
          className: cn(
            "ar-r-table__row",
            onRowClick && "ar-r-table__row--clickable",
            isSelected && "ar-r-table__row--selected"
          ),
          onClick: onRowClick ? () => onRowClick(row.original) : void 0,
          children: row.getVisibleCells().map((cell) => {
            const meta = cell.column.columnDef.meta;
            const isUtility = cell.column.id === SELECT_COL_ID || cell.column.id === EXPAND_COL_ID;
            const raw = cell.getValue();
            const tip = !isUtility && (typeof raw === "string" || typeof raw === "number") ? String(raw) : void 0;
            return /* @__PURE__ */ jsx4(
              "td",
              {
                "data-align": meta?.align,
                title: tip,
                className: cn(
                  "ar-r-table__cell",
                  isUtility && "ar-r-table__cell--utility",
                  cell.column.id === EXPAND_COL_ID && "ar-r-table__cell--expand"
                ),
                children: flexRender(cell.column.columnDef.cell, cell.getContext())
              },
              cell.id
            );
          })
        }
      ),
      isExpanded && renderSubComponent ? /* @__PURE__ */ jsx4("tr", { "data-slot": "table-expanded-row", className: "ar-r-table__expanded-row", children: /* @__PURE__ */ jsx4("td", { colSpan: visibleColCount, className: "ar-r-table__expanded-cell", children: renderSubComponent(row) }) }) : null
    ] }, row.id);
  };
  return /* @__PURE__ */ jsxs4("div", { "data-slot": "data-table", className: cn("ar-r-table-shell", className), children: [
    hasToolbarContent ? /* @__PURE__ */ jsx4("div", { className: "ar-r-table-shell__toolbar", children: /* @__PURE__ */ jsx4(
      FilterBar,
      {
        search: searchable ? search : void 0,
        onSearchChange: searchable ? handleSearchChange : void 0,
        searchPlaceholder,
        filters: filterSlot,
        activeFilters,
        onClearFilters,
        summary: !loading && !errorMessage ? /* @__PURE__ */ jsxs4("span", { className: "ar-r-table-shell__count", children: [
          rows.length.toLocaleString(),
          " ",
          rows.length === 1 ? "row" : "rows"
        ] }) : null,
        actions: /* @__PURE__ */ jsxs4(Fragment2, { children: [
          columnChooserNode,
          toolbarActions
        ] })
      }
    ) }) : null,
    selectable && selectedRows.length > 0 ? /* @__PURE__ */ jsxs4(
      "div",
      {
        "data-slot": "bulk-action-bar",
        role: "region",
        "aria-label": "Bulk actions",
        className: "ar-r-table-shell__bulk",
        children: [
          /* @__PURE__ */ jsxs4("span", { className: "ar-r-table-shell__bulk-count", children: [
            /* @__PURE__ */ jsx4("strong", { children: selectedRows.length.toLocaleString() }),
            " selected"
          ] }),
          /* @__PURE__ */ jsxs4("div", { className: "ar-r-table-shell__bulk-actions", children: [
            bulkActions?.map((action) => /* @__PURE__ */ jsxs4(
              Button,
              {
                size: "sm",
                variant: action.destructive ? "destructive" : "secondary",
                disabled: action.disabled || Boolean(runningBulkId),
                loading: runningBulkId === action.id,
                onClick: () => runBulkAction(action),
                children: [
                  action.icon,
                  action.label
                ]
              },
              action.id
            )),
            /* @__PURE__ */ jsx4(
              Button,
              {
                size: "sm",
                variant: "ghost",
                onClick: () => table.resetRowSelection(),
                children: "Clear selection"
              }
            )
          ] })
        ]
      }
    ) : null,
    /* @__PURE__ */ jsx4(
      "div",
      {
        ref: scrollRef,
        "data-slot": "table-viewport",
        className: "ar-r-table-shell__viewport",
        style: {
          maxHeight: typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight
        },
        children: loading ? /* @__PURE__ */ jsx4("div", { className: "ar-r-table-shell__state", children: /* @__PURE__ */ jsx4(SkeletonTable, { rows: skeletonRows, columns: Math.min(5, Math.max(3, columns.length)) }) }) : errorMessage ? /* @__PURE__ */ jsx4("div", { className: "ar-r-table-shell__state", children: /* @__PURE__ */ jsx4(
          ErrorState,
          {
            compact: true,
            title: "Unable to load table",
            description: errorMessage,
            action: onRetry ? /* @__PURE__ */ jsx4(Button, { variant: "primary", size: "sm", onClick: onRetry, children: "Retry" }) : void 0
          }
        ) }) : rows.length === 0 ? /* @__PURE__ */ jsx4("div", { className: "ar-r-table-shell__state", children: /* @__PURE__ */ jsx4(
          EmptyState,
          {
            compact: true,
            title: emptyTitle,
            description: emptyDescription,
            action: emptyAction ?? (isFiltered ? /* @__PURE__ */ jsx4(
              Button,
              {
                variant: "secondary",
                size: "sm",
                onClick: () => {
                  handleSearchChange("");
                  onClearFilters?.();
                },
                children: "Clear filters"
              }
            ) : void 0)
          }
        ) }) : /* @__PURE__ */ jsxs4("table", { "aria-label": ariaLabel, className: "ar-r-table", children: [
          /* @__PURE__ */ jsx4("thead", { className: "ar-r-table__head", children: table.getHeaderGroups().map((headerGroup) => /* @__PURE__ */ jsx4("tr", { children: headerGroup.headers.map((header) => {
            const meta = header.column.columnDef.meta;
            const isUtility = header.column.id === SELECT_COL_ID || header.column.id === EXPAND_COL_ID;
            const canSort = header.column.getCanSort();
            const sortState = header.column.getIsSorted();
            const ariaSort = !canSort ? void 0 : sortState === "asc" ? "ascending" : sortState === "desc" ? "descending" : "none";
            return /* @__PURE__ */ jsx4(
              "th",
              {
                scope: "col",
                "aria-sort": ariaSort,
                "data-align": meta?.align,
                style: isUtility ? { width: 44, minWidth: 44 } : meta?.minWidth ? { minWidth: meta.minWidth } : void 0,
                className: cn(
                  "ar-r-table__th",
                  isUtility && "ar-r-table__th--utility",
                  header.column.id === EXPAND_COL_ID && "ar-r-table__th--expand"
                ),
                children: header.isPlaceholder ? null : canSort ? /* @__PURE__ */ jsxs4(
                  "button",
                  {
                    type: "button",
                    className: "ar-r-table__sort-btn",
                    onClick: header.column.getToggleSortingHandler(),
                    children: [
                      /* @__PURE__ */ jsx4("span", { children: flexRender(header.column.columnDef.header, header.getContext()) }),
                      /* @__PURE__ */ jsx4("span", { className: "ar-r-table__sort-icon", "aria-hidden": "true", children: sortState === "asc" ? /* @__PURE__ */ jsx4(ChevronUpIcon, { width: 14, height: 14 }) : sortState === "desc" ? /* @__PURE__ */ jsx4(ChevronDownIcon, { width: 14, height: 14 }) : /* @__PURE__ */ jsx4(ChevronsUpDownIcon, { width: 14, height: 14 }) })
                    ]
                  }
                ) : flexRender(header.column.columnDef.header, header.getContext())
              },
              header.id
            );
          }) }, headerGroup.id)) }),
          /* @__PURE__ */ jsx4("tbody", { className: "ar-r-table__body", children: shouldVirtualize ? /* @__PURE__ */ jsxs4(Fragment2, { children: [
            paddingTop > 0 ? /* @__PURE__ */ jsx4("tr", { "aria-hidden": "true", children: /* @__PURE__ */ jsx4("td", { colSpan: visibleColCount, style: { height: paddingTop, padding: 0, border: 0 } }) }) : null,
            virtualItems.map((virtualRow) => {
              const row = rows[virtualRow.index];
              return row ? renderRowPair(row, virtualRow.index) : null;
            }),
            paddingBottom > 0 ? /* @__PURE__ */ jsx4("tr", { "aria-hidden": "true", children: /* @__PURE__ */ jsx4("td", { colSpan: visibleColCount, style: { height: paddingBottom, padding: 0, border: 0 } }) }) : null
          ] }) : rows.map((row) => renderRowPair(row)) })
        ] })
      }
    ),
    pagination ? /* @__PURE__ */ jsx4("div", { className: "ar-r-table-shell__footer", children: /* @__PURE__ */ jsx4(Pagination, { ...pagination }) }) : null
  ] });
}
export {
  DataTable,
  fitVisibleColumnIds
};
