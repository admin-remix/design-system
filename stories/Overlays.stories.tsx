import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../react/components/button';
import { ConfirmDialog, PromptDialog } from '../react/components/confirm-dialog';
import {
  Dialog,
  DialogBackdrop,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../react/components/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../react/components/dropdown-menu';
import { Popover, PopoverContent, PopoverTrigger } from '../react/components/popover';
import {
  Sheet,
  SheetBackdrop,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../react/components/sheet';
import { Tooltip, TooltipContent, TooltipTrigger } from '../react/components/tooltip';

const meta: Meta = {
  title: 'Primitives/Overlays & Menus',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const InteractiveOverlays: Story = {
  render: () => {
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [renewOpen, setRenewOpen] = useState(false);
    const [promptOpen, setPromptOpen] = useState(false);
    const [lastAction, setLastAction] = useState('No action triggered yet.');

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', maxWidth: 760 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem', alignItems: 'center' }}>
          <Dialog>
            <DialogTrigger render={<Button variant="primary">Open Dialog</Button>} />
            <DialogBackdrop />
            <DialogContent size="md">
              <DialogHeader>
                <DialogTitle>Reassign software seat</DialogTitle>
                <DialogDescription>
                  Transfer this Figma Enterprise seat to another active directory member.
                </DialogDescription>
              </DialogHeader>
              <DialogBody>
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--ar-fg-muted)' }}>
                  Seat utilization updates immediately and sends an onboarding invite to the new owner.
                </p>
              </DialogBody>
              <DialogFooter>
                <DialogClose render={<Button variant="secondary">Cancel</Button>} />
                <DialogClose
                  render={
                    <Button variant="primary" onClick={() => setLastAction('Seat reassigned via Dialog')}>
                      Confirm reassignment
                    </Button>
                  }
                />
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Button variant="destructive" onClick={() => setConfirmOpen(true)}>
            Delete license (ConfirmDialog)
          </Button>

          <Button variant="secondary" onClick={() => setRenewOpen(true)}>
            Renew contract (Non-destructive)
          </Button>

          <Button variant="outline" onClick={() => setPromptOpen(true)}>
            Save view (PromptDialog)
          </Button>

          <Sheet side="right">
            <SheetTrigger render={<Button variant="secondary">Open compact Drawer (380px)</Button>} />
            <SheetBackdrop />
            <SheetContent size="md">
              <SheetHeader>
                <SheetTitle>Quick license details</SheetTitle>
                <SheetDescription>Compact 380px inspector drawer (max 420px).</SheetDescription>
              </SheetHeader>
              <SheetBody>
                <dl style={{ display: 'grid', gap: '0.625rem', margin: 0, fontSize: '0.875rem' }}>
                  <div>
                    <dt style={{ color: 'var(--ar-fg-muted)', fontSize: '0.75rem' }}>Contract</dt>
                    <dd style={{ margin: 0, fontWeight: 600 }}>FY26-ADOBE-ENT-04</dd>
                  </div>
                  <div>
                    <dt style={{ color: 'var(--ar-fg-muted)', fontSize: '0.75rem' }}>Seats</dt>
                    <dd style={{ margin: 0, fontWeight: 600 }}>22 / 25 assigned</dd>
                  </div>
                  <div>
                    <dt style={{ color: 'var(--ar-fg-muted)', fontSize: '0.75rem' }}>Annual spend</dt>
                    <dd style={{ margin: 0, fontWeight: 600 }}>$18,600</dd>
                  </div>
                </dl>
              </SheetBody>
              <SheetFooter>
                <SheetClose render={<Button variant="secondary">Close</Button>} />
                <SheetClose render={<Button variant="primary">Edit license</Button>} />
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem', alignItems: 'center' }}>
          <Popover>
            <PopoverTrigger render={<Button variant="outline">Cost summary popover</Button>} />
            <PopoverContent>
              <strong style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem' }}>
                FY26 Software Budget
              </strong>
              <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--ar-fg-muted)' }}>
                $142,800 committed across 18 active vendor contracts.
              </p>
            </PopoverContent>
          </Popover>

          <Tooltip>
            <TooltipTrigger render={<Button variant="ghost">Hover for tooltip</Button>} />
            <TooltipContent>Reclaims seats inactive for 45+ days</TooltipContent>
          </Tooltip>

          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="secondary">Row actions</Button>} />
            <DropdownMenuContent>
              <DropdownMenuLabel>License actions</DropdownMenuLabel>
              <DropdownMenuItem onSelect={() => setLastAction('Exported seat roster')}>
                Export seat roster
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setLastAction('Duplicated license record')}>
                Duplicate record
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem destructive onSelect={() => setConfirmOpen(true)}>
                Archive license
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <p
          data-testid="overlay-action-log"
          style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--ar-fg-muted)' }}
        >
          Last action: {lastAction}
        </p>

        <ConfirmDialog
          open={confirmOpen}
          onOpenChange={setConfirmOpen}
          title="Delete Adobe Creative Cloud?"
          description="This removes 25 seat assignments and cannot be undone."
          confirmLabel="Delete permanently"
          destructive
          onConfirm={() => setLastAction('Deleted Adobe Creative Cloud')}
        />

        <ConfirmDialog
          open={renewOpen}
          onOpenChange={setRenewOpen}
          title="Renew Figma Enterprise?"
          description="Extends 18 active seats through November 2027."
          confirmLabel="Renew contract"
          onConfirm={() => setLastAction('Renewed Figma Enterprise')}
        />

        <PromptDialog
          open={promptOpen}
          onOpenChange={setPromptOpen}
          title="Save filtered view"
          description="Pin this filter preset to your team sidebar."
          label="View name"
          placeholder="e.g. Expiring in 30 days"
          confirmLabel="Save view"
          onConfirm={(name) => setLastAction(`Saved view "${name}"`)}
        />
      </div>
    );
  },
};
