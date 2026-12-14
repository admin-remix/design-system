import type { Meta, StoryObj } from '@storybook/react-vite';
import { UserAvatar } from '../react/components/avatar';
import { Badge, StatusPill } from '../react/components/badge';
import { Button } from '../react/components/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../react/components/card';
import { EmptyState } from '../react/components/empty-state';
import { ErrorState } from '../react/components/error-state';
import { Kbd } from '../react/components/kbd';
import { SkeletonTable, SkeletonText } from '../react/components/skeleton';
import { Tabs, TabsList, TabsPanel, TabsTab } from '../react/components/tabs';
import { ToastProvider, useToast } from '../react/components/toast';
import { Truncated } from '../react/components/truncated';

const meta: Meta = {
  title: 'Primitives/Display & Feedback',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

function ToastDemoButtons() {
  const toaster = useToast();
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
      <Button
        variant="primary"
        size="sm"
        onClick={() =>
          toaster.success({
            title: 'License saved',
            description: 'Adobe Creative Cloud (25 seats) updated.',
          })
        }
      >
        Success toast
      </Button>
      <Button
        variant="info"
        size="sm"
        onClick={() =>
          toaster.info({
            title: 'Directory sync running',
            description: 'Matching 412 Google Workspace accounts.',
          })
        }
      >
        Info toast
      </Button>
      <Button
        variant="secondary"
        size="sm"
        onClick={() =>
          toaster.warning({
            title: 'Renewal in 14 days',
            description: '3 seats remain unassigned on Figma Enterprise.',
          })
        }
      >
        Warning toast
      </Button>
      <Button
        variant="destructive"
        size="sm"
        onClick={() =>
          toaster.error({
            title: 'Sync failed',
            description: 'Okta token expired. Reconnect in Integrations.',
          })
        }
      >
        Error toast
      </Button>
    </div>
  );
}

export const BadgesAvatarsCardsAndTabs: Story = {
  render: () => (
    <ToastProvider isolated>
      <div style={{ display: 'grid', gap: '1.5rem', maxWidth: 840 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
          <Badge variant="neutral">Neutral</Badge>
          <Badge variant="primary">Primary</Badge>
          <Badge variant="info">Info</Badge>
          <Badge variant="success">Active</Badge>
          <Badge variant="warning">Expiring soon</Badge>
          <Badge variant="danger">Overdue</Badge>
          <StatusPill variant="success">Synced</StatusPill>
          <StatusPill variant="warning">Renewal due</StatusPill>
          <StatusPill variant="danger">Revoked</StatusPill>
          <span style={{ display: 'inline-flex', gap: '0.25rem', alignItems: 'center', fontSize: '0.8125rem' }}>
            Open palette <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </span>
          <div style={{ width: 140 }}>
            <Truncated tip="Adobe Creative Cloud Enterprise — Marketing">
              Adobe Creative Cloud Enterprise — Marketing
            </Truncated>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <UserAvatar name="Hannah Lindqvist" size="sm" />
          <UserAvatar name="Marcus Vance" size="md" />
          <UserAvatar name="Elena Rostova" size="lg" />
        </div>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>Okta Provisioning Bridge</CardTitle>
              <CardDescription>Automated SCIM seat assignment and offboarding reclamation.</CardDescription>
            </div>
            <StatusPill variant="success">Healthy</StatusPill>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTab value="overview">Overview</TabsTab>
                <TabsTab value="history">Sync History</TabsTab>
                <TabsTab value="notifications">Notifications</TabsTab>
              </TabsList>
              <TabsPanel value="overview">
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--ar-fg-muted)' }}>
                  Last incremental sync completed 4 minutes ago. 0 conflicts detected across 1,284 identities.
                </p>
              </TabsPanel>
              <TabsPanel value="history">
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--ar-fg-muted)' }}>
                  48 scheduled runs completed in the last 24 hours with 100% success rate.
                </p>
              </TabsPanel>
              <TabsPanel value="notifications">
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--ar-fg-muted)' }}>
                  Toast notifications are triggered from the card footer actions below.
                </p>
              </TabsPanel>
            </Tabs>
          </CardContent>
          <CardFooter>
            <ToastDemoButtons />
          </CardFooter>
        </Card>
      </div>
    </ToastProvider>
  ),
};

export const LoadingEmptyAndErrorStates: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '1.25rem', maxWidth: 840 }}>
      <Card>
        <CardHeader>
          <CardTitle>Loading Skeletons</CardTitle>
        </CardHeader>
        <CardContent>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <SkeletonText lines={3} />
            <SkeletonTable rows={3} columns={4} />
          </div>
        </CardContent>
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
        <EmptyState
          title="No software licenses yet"
          description="Import contracts from CSV or create your first license to track seats and renewals."
          action={<Button variant="primary">Create license</Button>}
          secondaryAction={<Button variant="secondary">Import CSV</Button>}
        />
        <ErrorState
          title="Could not load licenses"
          description="The inventory service timed out after 10 seconds."
          details="ERR_GATEWAY_TIMEOUT"
          action={<Button variant="secondary">Retry</Button>}
        />
      </div>
    </div>
  ),
};
