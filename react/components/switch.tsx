'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Switch as UiSwitch, SwitchThumb } from '@ui-sdk/react/switch';
import { cn } from '../lib/cn';

export { SwitchThumb };

export interface SwitchProps extends Omit<ComponentProps<typeof UiSwitch>, 'className'> {
  label?: ReactNode;
  description?: ReactNode;
  className?: string;
}

export function Switch({ label, description, className, children, ...props }: SwitchProps) {
  const control = (
    <UiSwitch data-slot="switch" className={cn('ar-r-switch', !label && className)} {...props}>
      {children ?? <SwitchThumb className="ar-r-switch__thumb" />}
    </UiSwitch>
  );

  if (!label && !description) return control;

  return (
    <label className={cn('ar-r-choice ar-r-choice--switch', props.disabled && 'ar-r-choice--disabled', className)}>
      {control}
      <span className="ar-r-choice__text">
        {label ? <span className="ar-r-choice__label">{label}</span> : null}
        {description ? <span className="ar-r-choice__desc">{description}</span> : null}
      </span>
    </label>
  );
}
