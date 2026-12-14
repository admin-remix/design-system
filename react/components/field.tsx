'use client';

import type { ComponentProps, ReactNode } from 'react';
import {
  Field as UiField,
  FieldControl as UiFieldControl,
  FieldDescription as UiFieldDescription,
  FieldError as UiFieldError,
  FieldGroup as UiFieldGroup,
  FieldLabel as UiFieldLabel,
  FieldLegend as UiFieldLegend,
  FieldSet as UiFieldSet,
} from '@ui-sdk/react/field';
import { cn } from '../lib/cn';

export interface FieldProps extends Omit<ComponentProps<typeof UiField>, 'className'> {
  orientation?: 'vertical' | 'horizontal';
  className?: string;
}

export function Field({ orientation = 'vertical', className, ...props }: FieldProps) {
  return (
    <UiField
      data-slot="field"
      data-orientation={orientation}
      className={cn('ar-r-field', orientation === 'horizontal' && 'ar-r-field--horizontal', className)}
      {...props}
    />
  );
}

export interface FieldLabelProps
  extends Omit<ComponentProps<typeof UiFieldLabel>, 'className' | 'children'> {
  required?: boolean;
  className?: string;
  children?: ReactNode;
}

export function FieldLabel({ required, className, children, ...props }: FieldLabelProps) {
  return (
    <UiFieldLabel data-slot="field-label" className={cn('ar-r-field-label', className)} {...props}>
      {children}
      {required ? (
        <span className="ar-r-field-required" aria-hidden="true">
          *
        </span>
      ) : null}
    </UiFieldLabel>
  );
}

export function FieldDescription({
  className,
  ...props
}: Omit<ComponentProps<typeof UiFieldDescription>, 'className'> & { className?: string }) {
  return (
    <UiFieldDescription
      data-slot="field-description"
      className={cn('ar-r-field-description', className)}
      {...props}
    />
  );
}

export function FieldError({
  className,
  ...props
}: Omit<ComponentProps<typeof UiFieldError>, 'className'> & { className?: string }) {
  return <UiFieldError data-slot="field-error" className={cn('ar-r-field-error', className)} {...props} />;
}

export function FieldSet({
  className,
  ...props
}: Omit<ComponentProps<typeof UiFieldSet>, 'className'> & { className?: string }) {
  return <UiFieldSet data-slot="field-set" className={cn('ar-r-field-set', className)} {...props} />;
}

export function FieldLegend({
  className,
  ...props
}: Omit<ComponentProps<typeof UiFieldLegend>, 'className'> & { className?: string }) {
  return <UiFieldLegend data-slot="field-legend" className={cn('ar-r-field-legend', className)} {...props} />;
}

export function FieldGroup({
  className,
  ...props
}: Omit<ComponentProps<typeof UiFieldGroup>, 'className'> & { className?: string }) {
  return <UiFieldGroup data-slot="field-group" className={cn('ar-r-field-group', className)} {...props} />;
}

export { UiFieldControl as FieldControl };
