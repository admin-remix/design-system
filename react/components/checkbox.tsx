'use client';

import type { ComponentProps, ReactNode } from 'react';
import {
  Checkbox as UiCheckbox,
  CheckboxGroup as UiCheckboxGroup,
  CheckboxIndicator,
} from '@ui-sdk/react/checkbox';

export { CheckboxIndicator };
import { cn } from '../lib/cn';
import { CheckIcon, MinusIcon } from '../lib/icons';

export interface CheckboxProps extends Omit<ComponentProps<typeof UiCheckbox>, 'className'> {
  label?: ReactNode;
  description?: ReactNode;
  className?: string;
}

export function Checkbox({ label, description, className, children, ...props }: CheckboxProps) {
  const control = (
    <UiCheckbox data-slot="checkbox" className={cn('ar-r-checkbox', !label && className)} {...props}>
      {children ?? (
        <CheckboxIndicator className="ar-r-checkbox__indicator">
          {(state) =>
            state.indeterminate ? (
              <MinusIcon width={12} height={12} strokeWidth={2.75} />
            ) : (
              <CheckIcon width={12} height={12} strokeWidth={2.75} />
            )
          }
        </CheckboxIndicator>
      )}
    </UiCheckbox>
  );

  if (!label && !description) return control;

  return (
    <label className={cn('ar-r-choice', props.disabled && 'ar-r-choice--disabled', className)}>
      {control}
      <span className="ar-r-choice__text">
        {label ? <span className="ar-r-choice__label">{label}</span> : null}
        {description ? <span className="ar-r-choice__desc">{description}</span> : null}
      </span>
    </label>
  );
}

export type CheckboxGroupProps<T extends string = string> = Omit<
  ComponentProps<typeof UiCheckboxGroup<T>>,
  'className'
> & {
  orientation?: 'vertical' | 'horizontal';
  className?: string;
};

export function CheckboxGroup<T extends string = string>({
  orientation = 'vertical',
  className,
  ...props
}: CheckboxGroupProps<T>) {
  return (
    <UiCheckboxGroup
      data-slot="checkbox-group"
      data-orientation={orientation}
      className={cn(
        'ar-r-choice-group',
        orientation === 'horizontal' && 'ar-r-choice-group--horizontal',
        className,
      )}
      {...props}
    />
  );
}
