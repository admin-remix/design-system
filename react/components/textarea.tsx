'use client';

import type { ComponentProps } from 'react';
import { Textarea as UiTextarea } from '@ui-sdk/react/textarea';
import { cn } from '../lib/cn';

export interface TextareaProps extends Omit<ComponentProps<typeof UiTextarea>, 'className'> {
  invalid?: boolean;
  className?: string;
}

export function Textarea({ invalid, className, ...props }: TextareaProps) {
  return (
    <UiTextarea
      data-slot="textarea"
      aria-invalid={invalid || props['aria-invalid'] || undefined}
      className={cn('ar-r-textarea', invalid && 'ar-r-input--invalid', className)}
      {...props}
    />
  );
}
