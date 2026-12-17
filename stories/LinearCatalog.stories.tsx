import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge, StatusPill } from '../react/components/badge';
import { Button } from '../react/components/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../react/components/card';
import { CommandTrigger } from '../react/components/command-trigger';
import { Input } from '../react/components/input';
import { Kbd } from '../react/components/kbd';
import { SimpleSelect } from '../react/components/select';
import { Skeleton } from '../react/components/skeleton';
import { Truncated } from '../react/components/truncated';

const meta: Meta = {
  title: 'Primitives/Linear Catalog',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj;

export const AllPrimitives: Story = {
  name: 'Buttons Inputs Select Badge Card Kbd Skeleton',
  render: () => (
    <div
      data-surface="app"
      className="ar-app"
      style={{
        display: 'grid',
        gap: '1.5rem',
        maxWidth: 880,
        padding: '1.5rem',
        background: 'var(--ar-bg-app)',
        borderRadius: 'var(--ar-radius-md)',
        fontFamily: 'var(--ar-font-sans)',
      }}
    >
      <header style={{ display: 'grid', gap: '0.35rem' }}>
        <h2 style={{ margin: 0, fontSize: '1.125rem', fontWeight: 600 }}>Harbor Linear primitives</h2>
        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--ar-text-muted)' }}>
          Inter, zinc neutrals, 6–8px radius, 150ms ease — purple primary, red for destructive only.
        </p>
      </header>

      <section style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
        <Button size="sm" variant="primary">
          Primary
        </Button>
        <Button size="sm" variant="outline">
          Outline
        </Button>
        <Button size="sm" variant="ghost">
          Ghost
        </Button>
        <Button size="md" variant="destructive">
          Destructive
        </Button>
        <CommandTrigger onClick={() => undefined} />
      </section>

      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
        <Input placeholder="Search licenses…" size="md" />
        <SimpleSelect
          defaultValue="active"
          aria-label="Status"
          options={[
            { value: 'active', label: 'Active' },
            { value: 'expiring', label: 'Expiring soon' },
            { value: 'revoked', label: 'Revoked' },
          ]}
        />
      </section>

      <section style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
        <Badge variant="primary">Assigned</Badge>
        <StatusPill variant="success">Synced</StatusPill>
        <StatusPill variant="warning">Renewal due</StatusPill>
        <span style={{ display: 'inline-flex', gap: '0.25rem', alignItems: 'center', fontSize: '0.8125rem' }}>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </span>
        <div style={{ width: 160, fontSize: '0.875rem' }}>
          <Truncated tip="Very long vendor name that truncates with a tooltip">
            Very long vendor name that truncates with a tooltip
          </Truncated>
        </div>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Card surface</CardTitle>
          <CardDescription>White surface, hairline zinc border, no heavy shadow.</CardDescription>
        </CardHeader>
        <CardContent>
          <div style={{ display: 'grid', gap: '0.5rem' }}>
            <Skeleton style={{ height: 12, width: '60%' }} />
            <Skeleton style={{ height: 12, width: '40%' }} />
            <Skeleton style={{ height: 12, width: '80%' }} />
          </div>
        </CardContent>
      </Card>

      <div style={{ overflow: 'auto', border: '1px solid var(--ar-border)', borderRadius: 'var(--ar-radius-md)' }}>
        <table className="ar-r-table">
          <thead className="ar-r-table__head">
            <tr>
              <th className="ar-r-table__th">License</th>
              <th className="ar-r-table__th">Seats</th>
              <th className="ar-r-table__th">Cost</th>
            </tr>
          </thead>
          <tbody>
            <tr className="ar-r-table__row">
              <td className="ar-r-table__cell" title="Adobe Creative Cloud Enterprise">
                Adobe Creative Cloud Enterprise
              </td>
              <td className="ar-r-table__cell">25</td>
              <td className="ar-r-table__cell">$12,480</td>
            </tr>
            <tr className="ar-r-table__row">
              <td className="ar-r-table__cell" title="Figma Organization">
                Figma Organization
              </td>
              <td className="ar-r-table__cell">40</td>
              <td className="ar-r-table__cell">$9,600</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  ),
};
