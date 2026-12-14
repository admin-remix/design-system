import * as react from 'react';
import { ComponentProps } from 'react';
import { Tabs as Tabs$1, TabsPanel as TabsPanel$1, TabsList as TabsList$1, TabsTab as TabsTab$1 } from '@ui-sdk/react/tabs';

type TabsProps = Omit<ComponentProps<typeof Tabs$1>, 'className'> & {
    className?: string;
};
declare function Tabs({ className, ...props }: TabsProps): react.JSX.Element;
interface TabsListProps extends Omit<ComponentProps<typeof TabsList$1>, 'className'> {
    variant?: 'underline' | 'pill';
    className?: string;
}
declare function TabsList({ variant, className, ...props }: TabsListProps): react.JSX.Element;
declare function TabsTab({ className, ...props }: Omit<ComponentProps<typeof TabsTab$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function TabsPanel({ className, ...props }: Omit<ComponentProps<typeof TabsPanel$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;

export { Tabs, TabsPanel as TabsContent, TabsList, TabsPanel, TabsTab, TabsTab as TabsTrigger };
export type { TabsListProps, TabsProps };
