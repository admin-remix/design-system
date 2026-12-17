'use client';

import type { ComponentProps } from 'react';
import {
  Tooltip as UiTooltip,
  TooltipArrow as UiTooltipArrow,
  TooltipContent as UiTooltipContent,
  TooltipShortcut as UiTooltipShortcut,
  TooltipTrigger as UiTooltipTrigger,
} from '@ui-sdk/react/tooltip';
import { cn } from '../lib/cn';

export type TooltipProps = ComponentProps<typeof UiTooltip>;

export function Tooltip(props: TooltipProps) {
  return <UiTooltip {...props} />;
}

export function TooltipTrigger(props: ComponentProps<typeof UiTooltipTrigger>) {
  return <UiTooltipTrigger data-slot="tooltip-trigger" {...props} />;
}

export function TooltipContent({
  className,
  sideOffset = 6,
  ...props
}: Omit<ComponentProps<typeof UiTooltipContent>, 'className'> & { className?: string }) {
  return (
    <UiTooltipContent
      data-slot="tooltip-content"
      sideOffset={sideOffset}
      className={cn('ar-r-tooltip', className)}
      {...props}
    />
  );
}

export function TooltipArrow({
  className,
  ...props
}: Omit<ComponentProps<typeof UiTooltipArrow>, 'className'> & { className?: string }) {
  return <UiTooltipArrow data-slot="tooltip-arrow" className={cn('ar-r-tooltip__arrow', className)} {...props} />;
}

export function TooltipShortcut({
  className,
  ...props
}: Omit<ComponentProps<typeof UiTooltipShortcut>, 'className'> & { className?: string }) {
  return (
    <UiTooltipShortcut data-slot="tooltip-shortcut" className={cn('ar-r-tooltip__shortcut', className)} {...props} />
  );
}
