'use client';

import { useState, type ReactNode } from 'react';
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from '@ui-sdk/react/alert-dialog';
import {
  Dialog,
  DialogBackdrop,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './dialog';
import { Button, buttonVariants } from './button';
import { Input } from './input';
import { cn } from '../lib/cn';

export interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Red button is ONLY used when `destructive` is true. */
  destructive?: boolean;
  busy?: boolean;
  onConfirm: () => void | Promise<void>;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = false,
  busy = false,
  onConfirm,
}: ConfirmDialogProps) {
  const [submitting, setSubmitting] = useState(false);
  const isPending = busy || submitting;

  async function handleConfirm() {
    if (isPending) return;
    setSubmitting(true);
    try {
      await onConfirm();
      onOpenChange(false);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={(next) => !isPending && onOpenChange(next)}>
      <AlertDialogBackdrop className="ar-r-backdrop" />
      <AlertDialogContent
        data-slot="confirm-dialog"
        className={cn('ar-r-dialog ar-r-dialog--sm')}
      >
        <div className="ar-r-dialog__header">
          <AlertDialogTitle className="ar-r-dialog__title">{title}</AlertDialogTitle>
          {description ? (
            <AlertDialogDescription className="ar-r-dialog__description">
              {description}
            </AlertDialogDescription>
          ) : null}
        </div>
        <div className="ar-r-dialog__footer">
          <AlertDialogClose
            disabled={isPending}
            className={buttonVariants({ variant: 'secondary', size: 'md' })}
          >
            {cancelLabel}
          </AlertDialogClose>
          <Button
            type="button"
            variant={destructive ? 'destructive' : 'primary'}
            loading={isPending}
            onClick={handleConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export interface PromptDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: ReactNode;
  label?: string;
  placeholder?: string;
  initialValue?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  required?: boolean;
  onConfirm: (value: string) => void | Promise<void>;
}

export function PromptDialog({
  open,
  onOpenChange,
  title,
  description,
  label,
  placeholder,
  initialValue = '',
  confirmLabel = 'Save',
  cancelLabel = 'Cancel',
  required = true,
  onConfirm,
}: PromptDialogProps) {
  const [value, setValue] = useState(initialValue);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (submitting) return;
    if (required && !value.trim()) return;
    setSubmitting(true);
    try {
      await onConfirm(value.trim());
      onOpenChange(false);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (next) setValue(initialValue);
        if (!submitting) onOpenChange(next);
      }}
    >
      <DialogBackdrop />
      <DialogContent size="sm">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            {description ? <DialogDescription>{description}</DialogDescription> : null}
          </DialogHeader>
          <div className="ar-r-dialog__body">
            {label ? (
              <label htmlFor="ar-prompt-dialog-input" className="ar-r-field-label">
                {label}
              </label>
            ) : null}
            <Input
              id="ar-prompt-dialog-input"
              value={value}
              onValueChange={setValue}
              onChange={(event) => setValue(event.target.value)}
              placeholder={placeholder}
              autoFocus
            />
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="secondary"
              disabled={submitting}
              onClick={() => onOpenChange(false)}
            >
              {cancelLabel}
            </Button>
            <Button
              type="submit"
              variant="primary"
              loading={submitting}
              disabled={required && !value.trim()}
            >
              {confirmLabel}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
