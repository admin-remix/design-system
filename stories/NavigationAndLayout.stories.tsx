import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppShell } from '../react/components/app-shell';
import { UserAvatar } from '../react/components/avatar';
import { StatusPill } from '../react/components/badge';
import { Breadcrumbs } from '../react/components/breadcrumbs';
import { Button } from '../react/components/button';
import { Card, CardContent, CardHeader, CardTitle } from '../react/components/card';
import { PageHeader } from '../react/components/page-header';
import { Pagination } from '../react/components/pagination';
import { FilterBar, Toolbar, ToolbarGroup } from '../react/components/toolbar';
import { CheckIcon } from '../react/lib/icons';

const meta: Meta = {
  title: 'Layout/Navigation & AppShell',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj;

export const FullAppShell: Story = {
  render: () => {
    const [page, setPage] = useState(2);
    const [search, setSearch] = useState('');
    const [activeFilter, setActiveFilter] = useState<'all' | 'active' | 'expiring'>('all');

    return (
      <AppShell
        brand={<span>AssetRemix</span>}
        onOpenCommandPalette={() => {
          window.alert('Command palette (⌘K)');
        }}
        commandPaletteLabel="Search assets…"
        navigation={[
          {
            id: 'inventory',
            label: 'Inventory',
            items: [
              { id: 'dashboard', label: 'Dashboard', href: '#dashboard' },
              { id: 'assets', label: 'Assets', href: '#assets', badge: 412 },
              { id: 'licenses', label: 'Licenses', href: '#licenses', active: true, badge: 48 },
              { id: 'people', label: 'People', href: '#people' },
              { id: 'reports', label: 'Reports', href: '#reports' },
            ],
          },
        ]}
        sidebarFooter={
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8125rem' }}>
            <UserAvatar name="Alex Mercer" size="sm" />
            <span>Alex Mercer</span>
          </div>
        }
        headerLeft={
          <Breadcrumbs
            items={[
              { label: 'Inventory', href: '#inventory' },
              { label: 'Software Licenses' },
            ]}
          />
        }
        headerRight={<StatusPill variant="success">Directory synced</StatusPill>}
      >
        <div style={{ display: 'grid', gap: '1.25rem' }}>
          <PageHeader
            title="Software Licenses"
            description="Track vendor renewals, seat assignments, and spend across departments."
            actions={
              <>
                <Button variant="secondary">Export CSV</Button>
                <Button variant="primary">
                  <CheckIcon width={15} height={15} />
                  Create license
                </Button>
              </>
            }
          />

          <FilterBar
            search={search}
            onSearchChange={setSearch}
            searchPlaceholder="Search licenses…"
            filters={
              <Toolbar>
                <ToolbarGroup>
                  <Button
                    size="sm"
                    variant={activeFilter === 'all' ? 'primary' : 'secondary'}
                    onClick={() => setActiveFilter('all')}
                  >
                    All (48)
                  </Button>
                  <Button
                    size="sm"
                    variant={activeFilter === 'active' ? 'primary' : 'secondary'}
                    onClick={() => setActiveFilter('active')}
                  >
                    Active (41)
                  </Button>
                  <Button
                    size="sm"
                    variant={activeFilter === 'expiring' ? 'primary' : 'secondary'}
                    onClick={() => setActiveFilter('expiring')}
                  >
                    Expiring soon (7)
                  </Button>
                </ToolbarGroup>
              </Toolbar>
            }
            activeFilters={
              activeFilter !== 'all'
                ? [
                    {
                      id: 'status',
                      label: 'Status',
                      value: activeFilter,
                      onRemove: () => setActiveFilter('all'),
                    },
                  ]
                : []
            }
            onClearFilters={() => {
              setActiveFilter('all');
              setSearch('');
            }}
          />

          <Card>
            <CardHeader>
              <CardTitle>Active view: {activeFilter}</CardTitle>
            </CardHeader>
            <CardContent>
              <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--ar-fg-muted)' }}>
                Single navigation invariant: AppShell provides the sole sidebar and topbar for React and embedded legacy
                Vue routes alike.
              </p>
            </CardContent>
          </Card>

          <Pagination page={page} pageCount={6} totalItems={142} pageSize={25} onPageChange={setPage} />
        </div>
      </AppShell>
    );
  },
};
