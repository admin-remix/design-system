'use client';

import type { ComponentProps, ReactNode } from 'react';
import {
  Radio as UiRadio,
  RadioGroup as UiRadioGroup,
  RadioIndicator,
} from '@ui-sdk/react/radio';
import { cn } from '../lib/cn';

export type RadioGroupProps<T extends string = string> = Omit<
  ComponentProps<typeof UiRadioGroup<T>>,
  'className'
> & {
  orientation?: 'vertical' | 'horizontal';
  className?: string;
};

export function RadioGroup<T extends string = string>({
  orientation = 'vertical',
  className,
  ...props
}: RadioGroupProps<T>) {
  return (
    <UiRadioGroup
      data-slot="radio-group"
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

export interface RadioGroupItemProps extends Omit<ComponentProps<typeof UiRadio>, 'className' | 'children'> {
  label?: ReactNode;
  description?: ReactNode;
  className?: string;
}

export function RadioGroupItem({ label, description, className, ...props }: RadioGroupItemProps) {
  const control = (
    <UiRadio data-slot="radio" className={cn('ar-r-radio', !label && className)} {...props}>
      <RadioIndicator className="ar-r-radio__indicator" />
    </UiRadio>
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
