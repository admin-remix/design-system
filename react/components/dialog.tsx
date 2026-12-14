'use client';

import type { ComponentProps, HTMLAttributes, ReactNode } from 'react';
import {
  Dialog as UiDialog,
  DialogBackdrop as UiDialogBackdrop,
  DialogClose as UiDialogClose,
  DialogContent as UiDialogContent,
  DialogDescription as UiDialogDescription,
  DialogTitle as UiDialogTitle,
  DialogTrigger as UiDialogTrigger,
} from '@ui-sdk/react/dialog';
import { cn } from '../lib/cn';
import { XIcon } from '../lib/icons';

export type DialogProps = ComponentProps<typeof UiDialog>;
export function Dialog(props: DialogProps) {
  return <UiDialog {...props} />;
}

export function DialogTrigger(props: ComponentProps<typeof UiDialogTrigger>) {
  return <UiDialogTrigger data-slot="dialog-trigger" {...props} />;
}

export function DialogBackdrop({
  className,
  ...props
}: Omit<ComponentProps<typeof UiDialogBackdrop>, 'className'> & { className?: string }) {
  return <UiDialogBackdrop data-slot="dialog-backdrop" className={cn('ar-r-backdrop', className)} {...props} />;
}

export type DialogSize = 'sm' | 'md' | 'lg' | 'xl';

export interface DialogContentProps
  extends Omit<ComponentProps<typeof UiDialogContent>, 'className' | 'children'> {
  size?: DialogSize;
  showCloseButton?: boolean;
  className?: string;
  children?: ReactNode;
}

export function DialogContent({
  size = 'md',
  showCloseButton = true,
  className,
  children,
  ...props
}: DialogContentProps) {
  return (
    <UiDialogContent
      data-slot="dialog-content"
      data-size={size}
      className={cn('ar-r-dialog', `ar-r-dialog--${size}`, className)}
      {...props}
    >
      {children}
      {showCloseButton ? (
        <UiDialogClose aria-label="Close dialog" className="ar-r-dialog__close">
          <XIcon width={16} height={16} />
        </UiDialogClose>
      ) : null}
    </UiDialogContent>
  );
}

export function DialogHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="dialog-header" className={cn('ar-r-dialog__header', className)} {...props} />;
}

export function DialogBody({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="dialog-body" className={cn('ar-r-dialog__body', className)} {...props} />;
}

export function DialogFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="dialog-footer" className={cn('ar-r-dialog__footer', className)} {...props} />;
}

export function DialogTitle({
  className,
  ...props
}: Omit<ComponentProps<typeof UiDialogTitle>, 'className'> & { className?: string }) {
  return <UiDialogTitle data-slot="dialog-title" className={cn('ar-r-dialog__title', className)} {...props} />;
}

export function DialogDescription({
  className,
  ...props
}: Omit<ComponentProps<typeof UiDialogDescription>, 'className'> & { className?: string }) {
  return (
    <UiDialogDescription
      data-slot="dialog-description"
      className={cn('ar-r-dialog__description', className)}
      {...props}
    />
  );
}

export function DialogClose(props: ComponentProps<typeof UiDialogClose>) {
  return <UiDialogClose data-slot="dialog-close" {...props} />;
}
