// @vitest-environment jsdom
import { useState } from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Button } from '../react/components/button';
import { ConfirmDialog, PromptDialog } from '../react/components/confirm-dialog';

afterEach(() => {
  cleanup();
});

describe('ConfirmDialog & PromptDialog', () => {
  it('opens with alertdialog role, uses destructive button only when destructive, and closes on cancel/confirm', async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn().mockResolvedValue(undefined);

    function Demo() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <Button variant="destructive" onClick={() => setOpen(true)}>
            Delete license
          </Button>
          <ConfirmDialog
            open={open}
            onOpenChange={setOpen}
            title="Delete Adobe Creative Cloud?"
            description="This removes 25 seat assignments permanently."
            confirmLabel="Delete permanently"
            destructive
            onConfirm={onConfirm}
          />
        </>
      );
    }

    render(<Demo />);
    const trigger = screen.getByRole('button', { name: 'Delete license' });
    await user.click(trigger);

    // jsdom lacks native `:popover-open` pseudo-class, so query alertdialog with `{ hidden: true }`
    // and assert UI SDK's `data-open` attribute directly. Real Chromium visibility is tested in Playwright.
    const dialog = await screen.findByRole('alertdialog', { hidden: true });
    expect(dialog).toHaveAttribute('data-open', '');
    const confirmBtn = screen.getByRole('button', { name: 'Delete permanently', hidden: true });
    expect(confirmBtn).toHaveAttribute('data-variant', 'destructive');

    await user.click(screen.getByRole('button', { name: 'Cancel', hidden: true }));
    await waitFor(() => expect(screen.queryByRole('alertdialog', { hidden: true })).not.toBeInTheDocument());
    expect(onConfirm).not.toHaveBeenCalled();

    await user.click(trigger);
    await user.click(await screen.findByRole('button', { name: 'Delete permanently', hidden: true }));
    await waitFor(() => expect(onConfirm).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(screen.queryByRole('alertdialog', { hidden: true })).not.toBeInTheDocument());
  });

  it('uses primary (non-red) confirm button when destructive is false', async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();

    render(
      <ConfirmDialog
        open
        onOpenChange={() => {}}
        title="Renew license?"
        confirmLabel="Renew"
        onConfirm={onConfirm}
      />,
    );

    const confirmBtn = screen.getByRole('button', { name: 'Renew', hidden: true });
    expect(confirmBtn).toHaveAttribute('data-variant', 'primary');
    await user.click(confirmBtn);
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('submits trimmed text in PromptDialog', async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();

    render(
      <PromptDialog
        open
        onOpenChange={() => {}}
        title="Rename view"
        label="View name"
        confirmLabel="Save view"
        onConfirm={onConfirm}
      />,
    );

    const input = screen.getByLabelText('View name');
    fireEvent.change(input, { target: { value: '  Expiring Q4  ' } });
    expect(input).toHaveValue('  Expiring Q4  ');
    const saveBtn = screen.getByRole('button', { name: 'Save view', hidden: true });
    expect(saveBtn).toBeEnabled();
    await user.click(saveBtn);
    expect(onConfirm).toHaveBeenCalledWith('Expiring Q4');
  });
});
