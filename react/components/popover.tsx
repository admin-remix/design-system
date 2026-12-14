'use client';

import type { ComponentProps } from 'react';
import {
  Popover as UiPopover,
  PopoverArrow as UiPopoverArrow,
  PopoverClose as UiPopoverClose,
  PopoverContent as UiPopoverContent,
  PopoverDescription as UiPopoverDescription,
  PopoverTitle as UiPopoverTitle,
  PopoverTrigger as UiPopoverTrigger,
} from '@ui-sdk/react/popover';
import { cn } from '../lib/cn';

export type PopoverProps = ComponentProps<typeof UiPopover>;

export function Popover(props: PopoverProps) {
  return <UiPopover {...props} />;
}

export function PopoverTrigger(props: ComponentProps<typeof UiPopoverTrigger>) {
  return <UiPopoverTrigger data-slot="popover-trigger" {...props} />;
}

export function PopoverContent({
  className,
  sideOffset = 6,
  ...props
}: Omit<ComponentProps<typeof UiPopoverContent>, 'className'> & { className?: string }) {
  return (
    <UiPopoverContent
      data-slot="popover-content"
      sideOffset={sideOffset}
      className={cn('ar-r-popover-panel ar-r-popover-content', className)}
      {...props}
    />
  );
}

export function PopoverTitle({
  className,
  ...props
}: Omit<ComponentProps<typeof UiPopoverTitle>, 'className'> & { className?: string }) {
  return <UiPopoverTitle data-slot="popover-title" className={cn('ar-r-popover__title', className)} {...props} />;
}

export function PopoverDescription({
  className,
  ...props
}: Omit<ComponentProps<typeof UiPopoverDescription>, 'className'> & { className?: string }) {
  return (
    <UiPopoverDescription
      data-slot="popover-description"
      className={cn('ar-r-popover__description', className)}
      {...props}
    />
  );
}

export function PopoverClose(props: ComponentProps<typeof UiPopoverClose>) {
  return <UiPopoverClose data-slot="popover-close" {...props} />;
}

export function PopoverArrow({
  className,
  ...props
}: Omit<ComponentProps<typeof UiPopoverArrow>, 'className'> & { className?: string }) {
  return <UiPopoverArrow data-slot="popover-arrow" className={cn('ar-r-popover__arrow', className)} {...props} />;
}
