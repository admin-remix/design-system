// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  DataTable,
  fitVisibleColumnIds,
  type ColumnDef,
} from '../react/components/data-table';

interface LicenseRow {
  id: string;
  name: string;
  vendor: string;
  seats: number;
  status: string;
  notes: string;
}

const sampleColumns: ColumnDef<LicenseRow, unknown>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
    meta: { priority: 1, minWidth: 180, alwaysVisible: true },
  },
  {
    accessorKey: 'vendor',
    header: 'Vendor',
    meta: { priority: 2, minWidth: 140 },
  },
  {
    accessorKey: 'seats',
    header: 'Seats',
    meta: { priority: 3, minWidth: 100, align: 'right' },
  },
  {
    accessorKey: 'status',
    header: 'Status',
    meta: { priority: 4, minWidth: 120 },
  },
  {
    accessorKey: 'notes',
    header: 'Internal Notes',
    meta: { priority: 10, minWidth: 220, defaultHidden: true },
  },
];

const sampleData: LicenseRow[] = [
  { id: '1', name: 'Adobe Creative Cloud', vendor: 'Adobe', seats: 40, status: 'Active', notes: 'Design team' },
  { id: '2', name: 'Figma Enterprise', vendor: 'Figma', seats: 18, status: 'Expiring', notes: 'Product & UX' },
  { id: '3', name: 'Zoom Workplace', vendor: 'Zoom', seats: 120, status: 'Active', notes: 'District-wide' },
];

afterEach(() => {
  cleanup();
});

describe('fitVisibleColumnIds responsive column fitting', () => {
  it('hides lower-priority columns at narrow widths while preserving alwaysVisible columns', () => {
    const specs = [
      { id: 'name', meta: { priority: 1, minWidth: 180, alwaysVisible: true } },
      { id: 'vendor', meta: { priority: 2, minWidth: 140 } },
      { id: 'seats', meta: { priority: 3, minWidth: 100 } },
      { id: 'status', meta: { priority: 4, minWidth: 120 } },
      { id: 'notes', meta: { priority: 10, minWidth: 200, defaultHidden: true } },
    ];

    const narrow = fitVisibleColumnIds(specs, 360, 44);
    expect(narrow.name).toBe(true);
    expect(narrow.vendor).toBe(false);
    expect(narrow.seats).toBe(true); // 180 + 100 <= 316 budget
    expect(narrow.status).toBe(false);
    expect(narrow.notes).toBe(false);

    const wide = fitVisibleColumnIds(specs, 900, 44);
    expect(wide.name).toBe(true);
    expect(wide.vendor).toBe(true);
    expect(wide.seats).toBe(true);
    expect(wide.status).toBe(true);
    expect(wide.notes).toBe(false); // defaultHidden until manually enabled

    const withManual = fitVisibleColumnIds(specs, 360, 44, { notes: true });
    expect(withManual.notes).toBe(true);
  });
});

describe('DataTable behavior', () => {
  it('places the expand caret on the RIGHT and expands downward to show detail content', async () => {
    const user = userEvent.setup();

    render(
      <DataTable
        data={sampleData}
        columns={sampleColumns}
        getRowId={(r) => r.id}
        renderSubComponent={(row) => (
          <div data-testid={`detail-${row.original.id}`}>Notes: {row.original.notes}</div>
        )}
      />,
    );

    // Verify expand column is the last header column (right side).
    const headerCells = screen.getAllByRole('columnheader');
    expect(headerCells[headerCells.length - 1]).toHaveTextContent('Expand row');

    const expandBtn = screen.getByRole('button', { name: 'Expand row 1' });
    expect(expandBtn).toHaveAttribute('aria-expanded', 'false');

    await user.click(expandBtn);
    expect(screen.getByRole('button', { name: 'Collapse row 1' })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByTestId('detail-1')).toHaveTextContent('Notes: Design team');

    await user.click(screen.getByRole('button', { name: 'Collapse row 1' }));
    expect(screen.queryByTestId('detail-1')).not.toBeInTheDocument();
  });

  it('sorts, filters, selects rows, and executes bulk actions', async () => {
    const user = userEvent.setup();
    const onArchive = vi.fn();

    render(
      <DataTable
        data={sampleData}
        columns={sampleColumns}
        getRowId={(r) => r.id}
        searchable
        selectable
        bulkActions={[{ id: 'archive', label: 'Archive selected', destructive: true, onAction: onArchive }]}
      />,
    );

    // Sort by Seats (numeric columns default to descending first in TanStack Table, then ascending).
    const seatsSortBtn = screen.getByRole('button', { name: /Seats/i });
    await user.click(seatsSortBtn);
    const seatsHeader = seatsSortBtn.closest('th');
    expect(seatsHeader).toHaveAttribute('aria-sort', 'descending');
    await user.click(seatsSortBtn);
    expect(seatsHeader).toHaveAttribute('aria-sort', 'ascending');

    // Filter rows via search input.
    const search = screen.getByRole('searchbox', { name: 'Search' });
    await user.type(search, 'Figma');
    expect(screen.getByText('Figma Enterprise')).toBeInTheDocument();
    expect(screen.queryByText('Adobe Creative Cloud')).not.toBeInTheDocument();

    // Select visible row ("Figma Enterprise", id "2") and trigger bulk action.
    await user.click(screen.getByRole('checkbox', { name: 'Select row 2' }));
    const bulkBar = screen.getByRole('region', { name: 'Bulk actions' });
    expect(bulkBar).toHaveTextContent('1 selected');
    await user.click(within(bulkBar).getByRole('button', { name: 'Archive selected' }));
    expect(onArchive).toHaveBeenCalledWith([sampleData[1]]);
  });

  it('renders loading, empty, and error states with next actions', async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();

    const { rerender } = render(
      <DataTable data={[]} columns={sampleColumns} loading />,
    );
    expect(screen.getByRole('status', { name: 'Loading table data' })).toBeInTheDocument();

    rerender(
      <DataTable data={[]} columns={sampleColumns} error="Network timeout" onRetry={onRetry} />,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Network timeout');
    await user.click(screen.getByRole('button', { name: 'Retry' }));
    expect(onRetry).toHaveBeenCalledTimes(1);

    rerender(
      <DataTable
        data={[]}
        columns={sampleColumns}
        emptyTitle="No licenses yet"
        emptyDescription="Create your first license to get started."
      />,
    );
    expect(screen.getByText('No licenses yet')).toBeInTheDocument();
  });

  it('virtualizes 10,000 rows without mounting all 10,000 DOM rows', () => {
    const tenThousand: LicenseRow[] = Array.from({ length: 10_000 }, (_, i) => ({
      id: String(i + 1),
      name: `License #${i + 1}`,
      vendor: `Vendor ${i % 20}`,
      seats: (i % 200) + 1,
      status: i % 3 === 0 ? 'Expiring' : 'Active',
      notes: `Row ${i + 1}`,
    }));

    const { container } = render(
      <DataTable
        data={tenThousand}
        columns={sampleColumns}
        getRowId={(r) => r.id}
        maxHeight={400}
        virtualizeThreshold={50}
      />,
    );

    expect(screen.getByText('10,000 rows')).toBeInTheDocument();
    const mountedRows = container.querySelectorAll('tr[data-slot="table-row"]');
    expect(mountedRows.length).toBeLessThan(200);
  });
});
