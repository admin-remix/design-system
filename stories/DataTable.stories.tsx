import { useMemo, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusPill } from '../react/components/badge';
import { Button } from '../react/components/button';
import { DataTable, type ColumnDef } from '../react/components/data-table';

interface LicenseRecord {
  id: string;
  name: string;
  vendor: string;
  department: string;
  seats: number;
  assigned: number;
  annualCost: string;
  renewalDate: string;
  owner: string;
  status: 'Active' | 'Expiring' | 'Overdue';
}

const LICENSES: LicenseRecord[] = [
  {
    id: 'lic-1',
    name: 'Adobe Creative Cloud',
    vendor: 'Adobe Systems',
    department: 'Design',
    seats: 25,
    assigned: 22,
    annualCost: '$18,600',
    renewalDate: '2026-11-30',
    owner: 'Hannah Lindqvist',
    status: 'Active',
  },
  {
    id: 'lic-2',
    name: 'Figma Enterprise',
    vendor: 'Figma',
    department: 'Product & Design',
    seats: 40,
    assigned: 38,
    annualCost: '$36,000',
    renewalDate: '2026-09-15',
    owner: 'Marcus Vance',
    status: 'Expiring',
  },
  {
    id: 'lic-3',
    name: 'GitHub Enterprise Cloud',
    vendor: 'GitHub',
    department: 'Engineering',
    seats: 120,
    assigned: 114,
    annualCost: '$30,240',
    renewalDate: '2027-01-01',
    owner: 'Elena Rostova',
    status: 'Active',
  },
  {
    id: 'lic-4',
    name: 'Linear Business',
    vendor: 'Linear',
    department: 'Engineering',
    seats: 95,
    assigned: 91,
    annualCost: '$15,960',
    renewalDate: '2026-12-10',
    owner: 'Devon Patel',
    status: 'Active',
  },
  {
    id: 'lic-5',
    name: 'Notion Enterprise',
    vendor: 'Notion Labs',
    department: 'Company-wide',
    seats: 250,
    assigned: 243,
    annualCost: '$45,000',
    renewalDate: '2026-08-01',
    owner: 'Priya Nair',
    status: 'Overdue',
  },
];

const COLUMNS: ColumnDef<LicenseRecord, unknown>[] = [
  { accessorKey: 'name', header: 'License', meta: { priority: 1, minWidth: 200, alwaysVisible: true } },
  { accessorKey: 'vendor', header: 'Vendor', meta: { priority: 2, minWidth: 150 } },
  {
    accessorKey: 'status',
    header: 'Status',
    meta: { priority: 2, minWidth: 130 },
    cell: ({ row }) => {
      const s = row.original.status;
      const variant = s === 'Active' ? 'success' : s === 'Expiring' ? 'warning' : 'danger';
      return <StatusPill variant={variant}>{s}</StatusPill>;
    },
  },
  { accessorKey: 'seats', header: 'Seats', meta: { priority: 3, minWidth: 96, align: 'right' } },
  { accessorKey: 'annualCost', header: 'Annual cost', meta: { priority: 3, minWidth: 120, align: 'right' } },
  { accessorKey: 'department', header: 'Department', meta: { priority: 4, minWidth: 150 } },
  { accessorKey: 'renewalDate', header: 'Renewal date', meta: { priority: 4, minWidth: 130 } },
  { accessorKey: 'owner', header: 'Owner', meta: { priority: 5, minWidth: 160 } },
];

const meta: Meta = {
  title: 'Data/DataTable',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const DefaultWithExpandAndSelection: Story = {
  render: () => {
    const [lastBulk, setLastBulk] = useState<string | null>(null);
    return (
      <div style={{ display: 'grid', gap: '0.75rem' }}>
        <DataTable
          data={LICENSES}
          columns={COLUMNS}
          getRowId={(r) => r.id}
          selectable
          searchable
          searchPlaceholder="Search licenses, vendors, owners…"
          showColumnChooser
          maxHeight={460}
          expandPosition="end"
          renderSubComponent={(row) => (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', fontSize: '0.8125rem' }}>
              <div>
                <strong>Assigned seats:</strong> {row.original.assigned} / {row.original.seats}
              </div>
              <div>
                <strong>Owner:</strong> {row.original.owner}
              </div>
              <div>
                <strong>Renewal date:</strong> {row.original.renewalDate}
              </div>
              <div>
                <strong>Department:</strong> {row.original.department}
              </div>
            </div>
          )}
          bulkActions={[
            {
              id: 'export',
              label: 'Export selected',
              onAction: (rows) => setLastBulk(`Exported ${rows.length} license(s)`),
            },
            {
              id: 'archive',
              label: 'Archive',
              destructive: true,
              onAction: (rows) => setLastBulk(`Archived ${rows.length} license(s)`),
            },
          ]}
        />
        {lastBulk ? (
          <p data-testid="table-bulk-status" style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--ar-fg-muted)' }}>
            {lastBulk}
          </p>
        ) : null}
      </div>
    );
  },
};

export const NarrowOverflowContainer: Story = {
  render: () => (
    <div style={{ maxWidth: 620 }}>
      <DataTable
        data={LICENSES}
        columns={COLUMNS}
        getRowId={(r) => r.id}
        searchable
        showColumnChooser
        maxHeight={380}
        expandPosition="end"
        renderSubComponent={(row) => (
          <div>
            <strong>{row.original.name}</strong> — Owner: {row.original.owner}, Renewal: {row.original.renewalDate}
          </div>
        )}
      />
    </div>
  ),
};

export const Virtualized10kRows: Story = {
  render: () => {
    const bigData = useMemo<LicenseRecord[]>(
      () =>
        Array.from({ length: 10_000 }, (_, i) => {
          const base = LICENSES[i % LICENSES.length];
          return {
            ...base,
            id: `v-${i + 1}`,
            name: `${base.name} #${i + 1}`,
            seats: 10 + (i % 200),
          };
        }),
      [],
    );

    return (
      <DataTable
        data={bigData}
        columns={COLUMNS}
        getRowId={(r) => r.id}
        virtualizeThreshold={50}
        searchable
        maxHeight={460}
        expandPosition="end"
        renderSubComponent={(row) => <div>Expanded details for {row.original.name}</div>}
      />
    );
  },
};

export const LoadingState: Story = {
  render: () => <DataTable data={[]} columns={COLUMNS} loading searchable />,
};

export const EmptyStateStory: Story = {
  name: 'Empty State',
  render: () => (
    <DataTable
      data={[]}
      columns={COLUMNS}
      searchable
      emptyTitle="No matching licenses"
      emptyDescription="Try clearing your search or create a new license record."
      emptyAction={<Button variant="primary">Create license</Button>}
    />
  ),
};

export const ErrorStateStory: Story = {
  name: 'Error State',
  render: () => (
    <DataTable
      data={[]}
      columns={COLUMNS}
      error="Unable to reach inventory API (HTTP 503)."
      onRetry={() => {}}
    />
  ),
};
