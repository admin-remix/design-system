'use client';

import type { ComponentProps, ReactNode } from 'react';
import {
  Menu as UiMenu,
  MenuCheckboxItem as UiMenuCheckboxItem,
  MenuContent as UiMenuContent,
  MenuGroup as UiMenuGroup,
  MenuGroupLabel as UiMenuGroupLabel,
  MenuItem as UiMenuItem,
  MenuItemIndicator as UiMenuItemIndicator,
  MenuRadioGroup as UiMenuRadioGroup,
  MenuRadioItem as UiMenuRadioItem,
  MenuSeparator as UiMenuSeparator,
  MenuShortcut as UiMenuShortcut,
  MenuSub as UiMenuSub,
  MenuSubContent as UiMenuSubContent,
  MenuSubTrigger as UiMenuSubTrigger,
  MenuTrigger as UiMenuTrigger,
} from '@ui-sdk/react/menu';
import { cn } from '../lib/cn';
import { CheckIcon, ChevronRightIcon } from '../lib/icons';

export type DropdownMenuProps = ComponentProps<typeof UiMenu>;

export function DropdownMenu(props: DropdownMenuProps) {
  return <UiMenu {...props} />;
}

export function DropdownMenuTrigger(props: ComponentProps<typeof UiMenuTrigger>) {
  return <UiMenuTrigger data-slot="dropdown-menu-trigger" {...props} />;
}

export function DropdownMenuContent({
  className,
  sideOffset = 6,
  ...props
}: Omit<ComponentProps<typeof UiMenuContent>, 'className'> & { className?: string }) {
  return (
    <UiMenuContent
      data-slot="dropdown-menu-content"
      sideOffset={sideOffset}
      className={cn('ar-r-popover-panel ar-r-menu-content', className)}
      {...props}
    />
  );
}

export function DropdownMenuItem({
  className,
  destructive,
  ...props
}: Omit<ComponentProps<typeof UiMenuItem>, 'className'> & { className?: string }) {
  return (
    <UiMenuItem
      data-slot="dropdown-menu-item"
      destructive={destructive}
      className={cn('ar-r-list-item', destructive && 'ar-r-list-item--destructive', className)}
      {...props}
    />
  );
}

export function DropdownMenuCheckboxItem({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof UiMenuCheckboxItem>, 'className' | 'children'> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <UiMenuCheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      className={cn('ar-r-list-item ar-r-list-item--checkable', className)}
      {...props}
    >
      <span className="ar-r-list-item__check-slot">
        <UiMenuItemIndicator className="ar-r-list-item__check">
          <CheckIcon width={14} height={14} />
        </UiMenuItemIndicator>
      </span>
      <span className="ar-r-list-item__label">{children}</span>
    </UiMenuCheckboxItem>
  );
}

export function DropdownMenuRadioGroup<T extends string = string>(
  props: ComponentProps<typeof UiMenuRadioGroup<T>>,
) {
  return <UiMenuRadioGroup data-slot="dropdown-menu-radio-group" {...props} />;
}

export function DropdownMenuRadioItem({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof UiMenuRadioItem>, 'className' | 'children'> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <UiMenuRadioItem
      data-slot="dropdown-menu-radio-item"
      className={cn('ar-r-list-item ar-r-list-item--checkable', className)}
      {...props}
    >
      <span className="ar-r-list-item__check-slot">
        <UiMenuItemIndicator className="ar-r-list-item__radio-dot" />
      </span>
      <span className="ar-r-list-item__label">{children}</span>
    </UiMenuRadioItem>
  );
}

export function DropdownMenuGroup({
  className,
  ...props
}: Omit<ComponentProps<typeof UiMenuGroup>, 'className'> & { className?: string }) {
  return <UiMenuGroup data-slot="dropdown-menu-group" className={cn('ar-r-list-group', className)} {...props} />;
}

export function DropdownMenuLabel({
  className,
  ...props
}: Omit<ComponentProps<typeof UiMenuGroupLabel>, 'className'> & { className?: string }) {
  return (
    <UiMenuGroupLabel
      data-slot="dropdown-menu-label"
      className={cn('ar-r-list-group-label', className)}
      {...props}
    />
  );
}

export function DropdownMenuSeparator({
  className,
  ...props
}: Omit<ComponentProps<typeof UiMenuSeparator>, 'className'> & { className?: string }) {
  return (
    <UiMenuSeparator
      data-slot="dropdown-menu-separator"
      className={cn('ar-r-list-separator', className)}
      {...props}
    />
  );
}

export function DropdownMenuShortcut({
  className,
  ...props
}: Omit<ComponentProps<typeof UiMenuShortcut>, 'className'> & { className?: string }) {
  return <UiMenuShortcut data-slot="dropdown-menu-shortcut" className={cn('ar-r-menu-shortcut', className)} {...props} />;
}

export function DropdownMenuSub(props: ComponentProps<typeof UiMenuSub>) {
  return <UiMenuSub {...props} />;
}

export function DropdownMenuSubTrigger({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof UiMenuSubTrigger>, 'className' | 'children'> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <UiMenuSubTrigger
      data-slot="dropdown-menu-sub-trigger"
      className={cn('ar-r-list-item', className)}
      {...props}
    >
      <span className="ar-r-list-item__label">{children}</span>
      <ChevronRightIcon width={14} height={14} />
    </UiMenuSubTrigger>
  );
}

export function DropdownMenuSubContent({
  className,
  ...props
}: Omit<ComponentProps<typeof UiMenuSubContent>, 'className'> & { className?: string }) {
  return (
    <UiMenuSubContent
      data-slot="dropdown-menu-sub-content"
      className={cn('ar-r-popover-panel ar-r-menu-content', className)}
      {...props}
    />
  );
}
