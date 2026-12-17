'use client';

import type { ComponentProps, HTMLAttributes, ReactNode } from 'react';
import {
  Drawer as UiDrawer,
  DrawerBackdrop as UiDrawerBackdrop,
  DrawerClose as UiDrawerClose,
  DrawerContent as UiDrawerContent,
  DrawerDescription as UiDrawerDescription,
  DrawerTitle as UiDrawerTitle,
  DrawerTrigger as UiDrawerTrigger,
} from '@ui-sdk/react/drawer';
import { cn } from '../lib/cn';
import { XIcon } from '../lib/icons';

/**
 * Compact sheet/drawer widths per the Harbor design bar:
 * drawers stay compact (never oversized right menus or full-page panels).
 */
export type SheetSize = 'sm' | 'md' | 'lg';

export type SheetProps = ComponentProps<typeof UiDrawer>;

export function Sheet({ side = 'right', ...props }: SheetProps) {
  return <UiDrawer side={side} {...props} />;
}

export function SheetTrigger(props: ComponentProps<typeof UiDrawerTrigger>) {
  return <UiDrawerTrigger data-slot="sheet-trigger" {...props} />;
}

export function SheetBackdrop({
  className,
  ...props
}: Omit<ComponentProps<typeof UiDrawerBackdrop>, 'className'> & { className?: string }) {
  return <UiDrawerBackdrop data-slot="sheet-backdrop" className={cn('ar-r-backdrop', className)} {...props} />;
}

export interface SheetContentProps
  extends Omit<ComponentProps<typeof UiDrawerContent>, 'className' | 'children'> {
  size?: SheetSize;
  showCloseButton?: boolean;
  className?: string;
  children?: ReactNode;
}

export function SheetContent({
  size = 'md',
  showCloseButton = true,
  className,
  children,
  ...props
}: SheetContentProps) {
  return (
    <UiDrawerContent
      data-slot="sheet-content"
      data-size={size}
      className={cn('ar-r-sheet', `ar-r-sheet--${size}`, className)}
      {...props}
    >
      {children}
      {showCloseButton ? (
        <UiDrawerClose aria-label="Close panel" className="ar-r-sheet__close">
          <XIcon width={16} height={16} />
        </UiDrawerClose>
      ) : null}
    </UiDrawerContent>
  );
}

export function SheetHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="sheet-header" className={cn('ar-r-sheet__header', className)} {...props} />;
}

export function SheetBody({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="sheet-body" className={cn('ar-r-sheet__body', className)} {...props} />;
}

export function SheetFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="sheet-footer" className={cn('ar-r-sheet__footer', className)} {...props} />;
}

export function SheetTitle({
  className,
  ...props
}: Omit<ComponentProps<typeof UiDrawerTitle>, 'className'> & { className?: string }) {
  return <UiDrawerTitle data-slot="sheet-title" className={cn('ar-r-sheet__title', className)} {...props} />;
}

export function SheetDescription({
  className,
  ...props
}: Omit<ComponentProps<typeof UiDrawerDescription>, 'className'> & { className?: string }) {
  return (
    <UiDrawerDescription
      data-slot="sheet-description"
      className={cn('ar-r-sheet__description', className)}
      {...props}
    />
  );
}

export function SheetClose(props: ComponentProps<typeof UiDrawerClose>) {
  return <UiDrawerClose data-slot="sheet-close" {...props} />;
}

// Drawer aliases so consumers can use Sheet or Drawer terminology interchangeably.
export {
  Sheet as Drawer,
  SheetBackdrop as DrawerBackdrop,
  SheetBody as DrawerBody,
  SheetClose as DrawerClose,
  SheetContent as DrawerContent,
  SheetDescription as DrawerDescription,
  SheetFooter as DrawerFooter,
  SheetHeader as DrawerHeader,
  SheetTitle as DrawerTitle,
  SheetTrigger as DrawerTrigger,
};
