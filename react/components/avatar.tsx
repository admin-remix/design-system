'use client';

import type { ComponentProps } from 'react';
import {
  Avatar as UiAvatar,
  AvatarFallback as UiAvatarFallback,
  AvatarImage as UiAvatarImage,
} from '@ui-sdk/react/avatar';
import { cn } from '../lib/cn';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface AvatarProps extends Omit<ComponentProps<typeof UiAvatar>, 'className'> {
  size?: AvatarSize;
  className?: string;
}

export function Avatar({ size = 'md', className, ...props }: AvatarProps) {
  return (
    <UiAvatar
      data-slot="avatar"
      data-size={size}
      className={cn('ar-r-avatar', `ar-r-avatar--${size}`, className)}
      {...props}
    />
  );
}

export function AvatarImage({
  className,
  ...props
}: Omit<ComponentProps<typeof UiAvatarImage>, 'className'> & { className?: string }) {
  return <UiAvatarImage data-slot="avatar-image" className={cn('ar-r-avatar__image', className)} {...props} />;
}

export function AvatarFallback({
  className,
  ...props
}: Omit<ComponentProps<typeof UiAvatarFallback>, 'className'> & { className?: string }) {
  return (
    <UiAvatarFallback data-slot="avatar-fallback" className={cn('ar-r-avatar__fallback', className)} {...props} />
  );
}

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

export interface UserAvatarProps {
  name: string;
  src?: string | null;
  size?: AvatarSize;
  className?: string;
}

export function UserAvatar({ name, src, size = 'md', className }: UserAvatarProps) {
  return (
    <Avatar size={size} className={className}>
      {src ? <AvatarImage src={src} alt={name} /> : null}
      <AvatarFallback>
        <span aria-hidden="true">{initialsOf(name)}</span>
        <span className="ar-r-sr-only">{name}</span>
      </AvatarFallback>
    </Avatar>
  );
}
