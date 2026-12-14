'use client';

import type { ComponentProps, ReactNode } from 'react';
import {
  Select as UiSelect,
  SelectContent as UiSelectContent,
  SelectEmpty as UiSelectEmpty,
  SelectGroup as UiSelectGroup,
  SelectGroupLabel as UiSelectGroupLabel,
  SelectItem as UiSelectItem,
  SelectItemIndicator as UiSelectItemIndicator,
  SelectLabel as UiSelectLabel,
  SelectSeparator as UiSelectSeparator,
  SelectTrigger as UiSelectTrigger,
  SelectValue as UiSelectValue,
} from '@ui-sdk/react/select';
import { cn } from '../lib/cn';
import { CheckIcon, ChevronDownIcon } from '../lib/icons';

export { UiSelect as Select };
export type SelectProps<T = string, Multiple extends boolean | undefined = false> = ComponentProps<
  typeof UiSelect<T, Multiple>
>;

export function SelectLabel({
  className,
  ...props
}: Omit<ComponentProps<typeof UiSelectLabel>, 'className'> & { className?: string }) {
  return <UiSelectLabel data-slot="select-label" className={cn('ar-r-field-label', className)} {...props} />;
}

export interface SelectTriggerProps
  extends Omit<ComponentProps<typeof UiSelectTrigger>, 'className' | 'children'> {
  size?: 'sm' | 'md' | 'lg';
  invalid?: boolean;
  className?: string;
  children?: ReactNode;
}

export function SelectTrigger({
  size = 'md',
  invalid,
  className,
  children,
  ...props
}: SelectTriggerProps) {
  return (
    <UiSelectTrigger
      data-slot="select-trigger"
      data-size={size}
      aria-invalid={invalid || props['aria-invalid'] || undefined}
      className={cn(
        'ar-r-select-trigger',
        `ar-r-input--${size}`,
        invalid && 'ar-r-input--invalid',
        className,
      )}
      {...props}
    >
      <span className="ar-r-select-trigger__value">{children ?? <SelectValue />}</span>
      <ChevronDownIcon className="ar-r-select-trigger__caret" width={15} height={15} />
    </UiSelectTrigger>
  );
}

export function SelectValue({
  className,
  ...props
}: Omit<ComponentProps<typeof UiSelectValue>, 'className'> & { className?: string }) {
  return <UiSelectValue data-slot="select-value" className={cn('ar-r-select-value', className)} {...props} />;
}

export function SelectContent({
  className,
  sideOffset = 6,
  ...props
}: Omit<ComponentProps<typeof UiSelectContent>, 'className'> & { className?: string }) {
  return (
    <UiSelectContent
      data-slot="select-content"
      sideOffset={sideOffset}
      className={cn('ar-r-popover-panel ar-r-select-content', className)}
      {...props}
    />
  );
}

export function SelectItem<T = string>({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof UiSelectItem<T>>, 'className' | 'children'> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <UiSelectItem data-slot="select-item" className={cn('ar-r-list-item', className)} {...props}>
      <span className="ar-r-list-item__label">{children}</span>
      <UiSelectItemIndicator className="ar-r-list-item__check">
        <CheckIcon width={14} height={14} />
      </UiSelectItemIndicator>
    </UiSelectItem>
  );
}

export function SelectGroup({
  className,
  ...props
}: Omit<ComponentProps<typeof UiSelectGroup>, 'className'> & { className?: string }) {
  return <UiSelectGroup data-slot="select-group" className={cn('ar-r-list-group', className)} {...props} />;
}

export function SelectGroupLabel({
  className,
  ...props
}: Omit<ComponentProps<typeof UiSelectGroupLabel>, 'className'> & { className?: string }) {
  return (
    <UiSelectGroupLabel
      data-slot="select-group-label"
      className={cn('ar-r-list-group-label', className)}
      {...props}
    />
  );
}

export function SelectSeparator({
  className,
  ...props
}: Omit<ComponentProps<typeof UiSelectSeparator>, 'className'> & { className?: string }) {
  return (
    <UiSelectSeparator
      data-slot="select-separator"
      className={cn('ar-r-list-separator', className)}
      {...props}
    />
  );
}

export function SelectEmpty({
  className,
  ...props
}: Omit<ComponentProps<typeof UiSelectEmpty>, 'className'> & { className?: string }) {
  return <UiSelectEmpty data-slot="select-empty" className={cn('ar-r-list-empty', className)} {...props} />;
}

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SimpleSelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  size?: 'sm' | 'md' | 'lg';
  name?: string;
  id?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  className?: string;
  emptyLabel?: ReactNode;
}

export function SimpleSelect({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = 'Select an option…',
  disabled,
  invalid,
  size = 'md',
  name,
  id,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  className,
  emptyLabel = 'No options available',
}: SimpleSelectProps) {
  return (
    <UiSelect
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => {
        if (typeof next === 'string') onValueChange?.(next);
      }}
      placeholder={placeholder}
      disabled={disabled}
      name={name}
      items={options}
    >
      <SelectTrigger
        id={id}
        size={size}
        invalid={invalid}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        className={className}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.length === 0 ? (
          <SelectEmpty>{emptyLabel}</SelectEmpty>
        ) : (
          options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </SelectItem>
          ))
        )}
      </SelectContent>
    </UiSelect>
  );
}
