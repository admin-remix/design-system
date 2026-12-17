export interface ColumnFitMeta {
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

export interface ColumnFitSpec {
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
export function fitVisibleColumnIds(
  columns: ColumnFitSpec[],
  containerWidth: number,
  reservedWidth = 0,
  manualOverrides: Record<string, boolean> = {},
): Record<string, boolean> {
  const visibility: Record<string, boolean> = {};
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

  // 1. Honor manual overrides and alwaysVisible columns first.
  const candidates: Array<{ col: ColumnFitSpec; priority: number; minWidth: number; order: number }> = [];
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
      order,
    });
  });

  // 2. Sort remaining candidates by priority ascending, preserving definition order on ties.
  candidates.sort((a, b) => (a.priority !== b.priority ? a.priority - b.priority : a.order - b.order));

  // Ensure at least the highest-priority column is visible if none were pinned.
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
