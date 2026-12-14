'use client';

import type { ComponentProps, ReactNode } from 'react';
import {
  Combobox as UiCombobox,
  ComboboxClear as UiComboboxClear,
  ComboboxContent as UiComboboxContent,
  ComboboxEmpty as UiComboboxEmpty,
  ComboboxGroup as UiComboboxGroup,
  ComboboxGroupLabel as UiComboboxGroupLabel,
  ComboboxInput as UiComboboxInput,
  ComboboxItem as UiComboboxItem,
  ComboboxItemIndicator as UiComboboxItemIndicator,
  ComboboxLabel as UiComboboxLabel,
  ComboboxList as UiComboboxList,
  ComboboxStatus as UiComboboxStatus,
  ComboboxTrigger as UiComboboxTrigger,
} from '@ui-sdk/react/combobox';
import { cn } from '../lib/cn';
import { CheckIcon, ChevronDownIcon, XIcon } from '../lib/icons';

export { UiCombobox as Combobox };
export type ComboboxProps<T = string, Multiple extends boolean | undefined = false> = ComponentProps<
  typeof UiCombobox<T, Multiple>
>;

export function ComboboxLabel({
  className,
  ...props
}: Omit<ComponentProps<typeof UiComboboxLabel>, 'className'> & { className?: string }) {
  return <UiComboboxLabel data-slot="combobox-label" className={cn('ar-r-field-label', className)} {...props} />;
}

export interface ComboboxControlProps {
  children: React.ReactNode;
  className?: string;
  invalid?: boolean;
}

export function ComboboxControl({ children, className, invalid }: ComboboxControlProps) {
  return (
    <div
      data-slot="combobox-control"
      className={cn('ar-r-combobox-control', invalid && 'ar-r-input--invalid', className)}
    >
      {children}
    </div>
  );
}

export function ComboboxInput({
  className,
  ...props
}: Omit<ComponentProps<typeof UiComboboxInput>, 'className'> & { className?: string }) {
  return <UiComboboxInput data-slot="combobox-input" className={cn('ar-r-combobox-input', className)} {...props} />;
}

export function ComboboxTrigger({
  className,
  children,
  'aria-label': ariaLabel = 'Toggle options',
  ...props
}: Omit<ComponentProps<typeof UiComboboxTrigger>, 'className'> & { className?: string }) {
  return (
    <UiComboboxTrigger
      data-slot="combobox-trigger"
      aria-label={ariaLabel}
      className={cn('ar-r-combobox-trigger', className)}
      {...props}
    >
      {children ?? <ChevronDownIcon width={15} height={15} />}
    </UiComboboxTrigger>
  );
}

export function ComboboxClear({
  className,
  children,
  'aria-label': ariaLabel = 'Clear selection',
  ...props
}: Omit<ComponentProps<typeof UiComboboxClear>, 'className'> & { className?: string }) {
  return (
    <UiComboboxClear
      data-slot="combobox-clear"
      aria-label={ariaLabel}
      className={cn('ar-r-combobox-clear', className)}
      {...props}
    >
      {children ?? <XIcon width={14} height={14} />}
    </UiComboboxClear>
  );
}

export function ComboboxContent({
  className,
  sideOffset = 6,
  ...props
}: Omit<ComponentProps<typeof UiComboboxContent>, 'className'> & { className?: string }) {
  return (
    <UiComboboxContent
      data-slot="combobox-content"
      sideOffset={sideOffset}
      className={cn('ar-r-popover-panel ar-r-select-content', className)}
      {...props}
    />
  );
}

export function ComboboxList({
  className,
  ...props
}: Omit<ComponentProps<typeof UiComboboxList>, 'className'> & { className?: string }) {
  return <UiComboboxList data-slot="combobox-list" className={cn('ar-r-combobox-list', className)} {...props} />;
}

export function ComboboxItem<T = string>({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof UiComboboxItem<T>>, 'className' | 'children'> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <UiComboboxItem data-slot="combobox-item" className={cn('ar-r-list-item', className)} {...props}>
      <span className="ar-r-list-item__label">{children}</span>
      <UiComboboxItemIndicator className="ar-r-list-item__check">
        <CheckIcon width={14} height={14} />
      </UiComboboxItemIndicator>
    </UiComboboxItem>
  );
}

export function ComboboxEmpty({
  className,
  ...props
}: Omit<ComponentProps<typeof UiComboboxEmpty>, 'className'> & { className?: string }) {
  return <UiComboboxEmpty data-slot="combobox-empty" className={cn('ar-r-list-empty', className)} {...props} />;
}

export function ComboboxStatus({
  className,
  ...props
}: Omit<ComponentProps<typeof UiComboboxStatus>, 'className'> & { className?: string }) {
  return <UiComboboxStatus data-slot="combobox-status" className={cn('ar-r-list-status', className)} {...props} />;
}

export function ComboboxGroup({
  className,
  ...props
}: Omit<ComponentProps<typeof UiComboboxGroup>, 'className'> & { className?: string }) {
  return <UiComboboxGroup data-slot="combobox-group" className={cn('ar-r-list-group', className)} {...props} />;
}

export function ComboboxGroupLabel({
  className,
  ...props
}: Omit<ComponentProps<typeof UiComboboxGroupLabel>, 'className'> & { className?: string }) {
  return (
    <UiComboboxGroupLabel
      data-slot="combobox-group-label"
      className={cn('ar-r-list-group-label', className)}
      {...props}
    />
  );
}
