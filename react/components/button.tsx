'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Button as UiButton } from '@ui-sdk/react/button';
import { cn } from '../lib/cn';
import { LoaderIcon } from '../lib/icons';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive' | 'outline' | 'info' | 'link' | 'default';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

function resolveVariant(variant: ButtonVariant): Exclude<ButtonVariant, 'default'> {
  return variant === 'default' ? 'primary' : variant;
}

export function buttonVariants(options?: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconOnly?: boolean;
  className?: string;
}): string {
  const variant = resolveVariant(options?.variant ?? 'primary');
  const size = options?.size ?? 'md';
  return cn(
    'ar-r-btn',
    `ar-r-btn--${variant}`,
    `ar-r-btn--${size}`,
    options?.iconOnly && 'ar-r-btn--icon',
    options?.className,
  );
}

export interface ButtonProps extends Omit<ComponentProps<typeof UiButton>, 'className'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  className?: string;
  children?: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  const resolved = resolveVariant(variant);
  return (
    <UiButton
      data-slot="button"
      data-variant={resolved}
      data-size={size}
      data-loading={loading ? '' : undefined}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonVariants({ variant: resolved, size, className })}
      {...props}
    >
      {loading ? <LoaderIcon className="ar-r-spin" width={15} height={15} /> : null}
      {children}
    </UiButton>
  );
}

export interface IconButtonProps extends Omit<ButtonProps, 'children'> {
  'aria-label': string;
  icon?: ReactNode;
  children?: ReactNode;
}

export function IconButton({
  variant = 'ghost',
  size = 'md',
  loading = false,
  disabled,
  icon,
  children,
  className,
  ...props
}: IconButtonProps) {
  const resolved = resolveVariant(variant);
  return (
    <UiButton
      data-variant={resolved}
      data-size={size}
      data-icon-only=""
      data-loading={loading ? '' : undefined}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonVariants({ variant: resolved, size, iconOnly: true, className })}
      {...props}
    >
      {loading ? <LoaderIcon className="ar-r-spin" width={15} height={15} /> : (icon ?? children)}
    </UiButton>
  );
}
