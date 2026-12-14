'use client';

import type { ComponentProps } from 'react';
import {
  Input as UiInput,
  InputClear as UiInputClear,
  InputGroup as UiInputGroup,
} from '@ui-sdk/react/input';
import { cn } from '../lib/cn';
import { XIcon } from '../lib/icons';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends Omit<ComponentProps<typeof UiInput>, 'className' | 'size'> {
  size?: InputSize;
  invalid?: boolean;
  className?: string;
}

export function Input({ size = 'md', invalid, className, ...props }: InputProps) {
  return (
    <UiInput
      data-slot="input"
      data-size={size}
      aria-invalid={invalid || props['aria-invalid'] || undefined}
      className={cn('ar-r-input', `ar-r-input--${size}`, invalid && 'ar-r-input--invalid', className)}
      {...props}
    />
  );
}

export interface InputGroupProps extends Omit<ComponentProps<typeof UiInputGroup>, 'className'> {
  className?: string;
}

export function InputGroup({ className, ...props }: InputGroupProps) {
  return <UiInputGroup data-slot="input-group" className={cn('ar-r-input-group', className)} {...props} />;
}

export interface InputClearProps extends Omit<ComponentProps<typeof UiInputClear>, 'className'> {
  className?: string;
}

export function InputClear({
  className,
  children,
  'aria-label': ariaLabel = 'Clear input',
  ...props
}: InputClearProps) {
  return (
    <UiInputClear
      data-slot="input-clear"
      aria-label={ariaLabel}
      className={cn('ar-r-input-clear', className)}
      {...props}
    >
      {children ?? <XIcon width={14} height={14} />}
    </UiInputClear>
  );
}
