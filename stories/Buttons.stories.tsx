import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, IconButton } from '../react/components/button';
import { CheckIcon, ColumnsIcon, XIcon } from '../react/lib/icons';

const meta: Meta<typeof Button> = {
  title: 'Primitives/Buttons',
  component: Button,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', maxWidth: 760 }}>
      <section>
        <h3 style={{ margin: '0 0 0.625rem', fontSize: '0.8125rem', color: 'var(--ar-fg-muted)' }}>
          Variants — Primary is AssetRemix violet; Red is reserved for Destructive only
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem', alignItems: 'center' }}>
          <Button variant="primary">
            <CheckIcon width={15} height={15} />
            Create license
          </Button>
          <Button variant="secondary">Export CSV</Button>
          <Button variant="outline">Configure columns</Button>
          <Button variant="info">Sync directory</Button>
          <Button variant="ghost">Reset filters</Button>
          <Button variant="link">View renewal policy</Button>
          <Button variant="destructive">
            <XIcon width={15} height={15} />
            Delete license
          </Button>
        </div>
      </section>

      <section>
        <h3 style={{ margin: '0 0 0.625rem', fontSize: '0.8125rem', color: 'var(--ar-fg-muted)' }}>
          Sizes, Loading, Disabled &amp; IconButton
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem', alignItems: 'center' }}>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button loading>Saving…</Button>
          <Button disabled>Disabled</Button>
          <IconButton aria-label="Configure columns" variant="secondary">
            <ColumnsIcon width={15} height={15} />
          </IconButton>
          <IconButton aria-label="Delete item" variant="destructive">
            <XIcon width={15} height={15} />
          </IconButton>
        </div>
      </section>
    </div>
  ),
};
