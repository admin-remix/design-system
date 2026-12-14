// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppShell } from '../react/components/app-shell';
import { UserAvatar } from '../react/components/avatar';
import { Badge, StatusPill } from '../react/components/badge';
import { Breadcrumbs } from '../react/components/breadcrumbs';
import { Button, IconButton } from '../react/components/button';
import { Card, CardContent, CardHeader, CardTitle } from '../react/components/card';
import { Checkbox } from '../react/components/checkbox';
import { EmptyState } from '../react/components/empty-state';
import { ErrorState } from '../react/components/error-state';
import { Field, FieldDescription, FieldLabel } from '../react/components/field';
import { Input, InputClear, InputGroup } from '../react/components/input';
import { PageHeader } from '../react/components/page-header';
import { Pagination } from '../react/components/pagination';
import { RadioGroup, RadioGroupItem } from '../react/components/radio-group';
import { Skeleton, SkeletonTable, SkeletonText } from '../react/components/skeleton';
import { Switch } from '../react/components/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../react/components/tabs';
import { Textarea } from '../react/components/textarea';
import { ToastProvider, useToast } from '../react/components/toast';
import { FilterBar } from '../react/components/toolbar';

afterEach(() => {
  cleanup();
});

describe('Harbor React primitives', () => {
  it('renders Button variants with primary as default and red only on destructive', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <div>
        <Button onClick={onClick}>Save license</Button>
        <Button variant="default">Alias primary</Button>
        <Button variant="secondary">Cancel</Button>
        <Button variant="ghost">More</Button>
        <Button variant="destructive">Delete</Button>
        <Button loading>Submitting</Button>
        <IconButton aria-label="Refresh list" icon={<span>R</span>} />
      </div>,
    );

    const primary = screen.getByRole('button', { name: 'Save license' });
    expect(primary).toHaveAttribute('data-variant', 'primary');
    expect(screen.getByRole('button', { name: 'Alias primary' })).toHaveAttribute('data-variant', 'primary');
    expect(screen.getByRole('button', { name: 'Delete' })).toHaveAttribute('data-variant', 'destructive');
    expect(screen.getByRole('button', { name: 'Submitting' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Refresh list' })).toHaveAttribute('data-icon-only', '');

    await user.click(primary);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('connects Field, Input, InputClear, and Textarea', async () => {
    const user = userEvent.setup();
    render(
      <div>
        <Field name="assetName">
          <FieldLabel required>Asset name</FieldLabel>
          <InputGroup>
            <Input defaultValue="MacBook Pro" />
            <InputClear aria-label="Clear asset name" />
          </InputGroup>
          <FieldDescription>Visible in the inventory table.</FieldDescription>
        </Field>
        <Textarea aria-label="Notes" placeholder="Add notes" />
      </div>,
    );

    const input = screen.getByRole('textbox', { name: /Asset name/i });
    expect(input).toHaveValue('MacBook Pro');
    await user.type(input, ' 16');
    expect(input).toHaveValue('MacBook Pro 16');
    const clearBtn = await screen.findByRole('button', { name: 'Clear asset name' });
    await user.click(clearBtn);
    expect(input).toHaveValue('');

    const notes = screen.getByRole('textbox', { name: 'Notes' });
    await user.type(notes, 'Assigned to Design');
    expect(notes).toHaveValue('Assigned to Design');
  });

  it('supports keyboard interaction on Checkbox, Switch, RadioGroup, and Tabs', async () => {
    const user = userEvent.setup();
    const onSwitch = vi.fn();

    render(
      <div>
        <Checkbox label="Auto-renew" />
        <Switch label="Email alerts" onCheckedChange={(v) => onSwitch(v)} />
        <RadioGroup defaultValue="seat" aria-label="License model">
          <RadioGroupItem value="seat" label="Per seat" />
          <RadioGroupItem value="device" label="Per device" />
        </RadioGroup>
        <Tabs defaultValue="overview">
          <TabsList aria-label="License sections">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="assignments">Assignments</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">Overview panel</TabsContent>
          <TabsContent value="assignments">Assignments panel</TabsContent>
        </Tabs>
      </div>,
    );

    const checkbox = screen.getByRole('checkbox', { name: 'Auto-renew' });
    await user.click(checkbox);
    expect(checkbox).toHaveAttribute('aria-checked', 'true');

    const toggle = screen.getByRole('switch', { name: 'Email alerts' });
    await user.click(toggle);
    expect(onSwitch).toHaveBeenCalledWith(true);

    const seatRadio = screen.getByRole('radio', { name: 'Per seat' });
    seatRadio.focus();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('radio', { name: 'Per device' })).toHaveAttribute('aria-checked', 'true');

    const overviewTab = screen.getByRole('tab', { name: 'Overview' });
    overviewTab.focus();
    await user.keyboard('{ArrowRight}{Enter}');
    expect(await screen.findByText('Assignments panel')).toBeVisible();
  });

  it('renders RSC-safe display, feedback, header, breadcrumb, filter, and pagination components', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    const onSearchChange = vi.fn();
    const onRemoveFilter = vi.fn();

    render(
      <div>
        <PageHeader
          title="Software Licenses"
          description="Track seats, renewals, and funding."
          badge={<StatusPill variant="success">Active</StatusPill>}
          breadcrumbs={
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Licenses' },
              ]}
            />
          }
          actions={<Badge variant="primary">42 records</Badge>}
        />
        <Card>
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <UserAvatar name="Ada Lovelace" />
            <Skeleton />
            <SkeletonText lines={2} />
            <SkeletonTable rows={2} columns={3} />
          </CardContent>
        </Card>
        <FilterBar
          search=""
          onSearchChange={onSearchChange}
          activeFilters={[{ id: 'status', label: 'Status', value: 'Active', onRemove: onRemoveFilter }]}
        />
        <EmptyState title="No licenses" action={<Button>Add license</Button>} />
        <ErrorState title="Load failed" action={<Button>Retry</Button>} />
        <Pagination page={2} pageCount={5} totalItems={100} pageSize={20} onPageChange={onPageChange} />
      </div>,
    );

    expect(screen.getByRole('heading', { name: 'Software Licenses' })).toBeInTheDocument();
    expect(screen.getByText('AL')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Load failed');

    await user.click(screen.getByRole('button', { name: 'Remove filter Status' }));
    expect(onRemoveFilter).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: 'Next page' }));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it('fires notifications through ToastProvider + useToast', async () => {
    const user = userEvent.setup();

    function Trigger() {
      const notify = useToast();
      return (
        <Button onClick={() => notify.success('License saved', { description: 'Seats updated.' })}>
          Notify
        </Button>
      );
    }

    render(
      <ToastProvider isolated>
        <Trigger />
      </ToastProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'Notify' }));
    expect(await screen.findByText('License saved')).toBeInTheDocument();
    expect(screen.getByText('Seats updated.')).toBeInTheDocument();
  });

  it('enforces single-navigation AppShell and warns if nested', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const nav = [{ id: 'main', items: [{ id: 'licenses', label: 'Licenses', href: '/licenses', active: true }] }];

    render(
      <AppShell brand={<span>AssetRemix</span>} navigation={nav}>
        <AppShell brand={<span>Duplicate</span>} navigation={nav}>
          <p>Body</p>
        </AppShell>
      </AppShell>,
    );

    expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('Nested AppShell detected'));
    warnSpy.mockRestore();
  });
});
