'use client';

import type { ComponentProps } from 'react';
import {
  Tabs as UiTabs,
  TabsList as UiTabsList,
  TabsPanel as UiTabsPanel,
  TabsTab as UiTabsTab,
} from '@ui-sdk/react/tabs';
import { cn } from '../lib/cn';

export type TabsProps = Omit<ComponentProps<typeof UiTabs>, 'className'> & {
  className?: string;
};

export function Tabs({ className, ...props }: TabsProps) {
  return <UiTabs data-slot="tabs" className={cn('ar-r-tabs', className)} {...props} />;
}

export interface TabsListProps extends Omit<ComponentProps<typeof UiTabsList>, 'className'> {
  variant?: 'underline' | 'pill';
  className?: string;
}

export function TabsList({ variant = 'underline', className, ...props }: TabsListProps) {
  return (
    <UiTabsList
      data-slot="tabs-list"
      data-variant={variant}
      className={cn('ar-r-tabs__list', `ar-r-tabs__list--${variant}`, className)}
      {...props}
    />
  );
}

export function TabsTab({
  className,
  ...props
}: Omit<ComponentProps<typeof UiTabsTab>, 'className'> & { className?: string }) {
  return <UiTabsTab data-slot="tabs-tab" className={cn('ar-r-tabs__tab', className)} {...props} />;
}

export function TabsPanel({
  className,
  ...props
}: Omit<ComponentProps<typeof UiTabsPanel>, 'className'> & { className?: string }) {
  return <UiTabsPanel data-slot="tabs-panel" className={cn('ar-r-tabs__panel', className)} {...props} />;
}

export { TabsPanel as TabsContent, TabsTab as TabsTrigger };
