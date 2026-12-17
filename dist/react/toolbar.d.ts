import * as react from 'react';
import { HTMLAttributes, ReactNode, ComponentProps } from 'react';
import { Toolbar as Toolbar$1, ToolbarButton as ToolbarButton$1, ToolbarGroup as ToolbarGroup$1, ToolbarSeparator as ToolbarSeparator$1 } from '@ui-sdk/react/toolbar';

interface ToolbarProps extends Omit<ComponentProps<typeof Toolbar$1>, 'className'> {
    sticky?: boolean;
    className?: string;
}
declare function Toolbar({ sticky, className, ...props }: ToolbarProps): react.JSX.Element;
declare function ToolbarGroup({ className, ...props }: Omit<ComponentProps<typeof ToolbarGroup$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function ToolbarSeparator({ className, ...props }: Omit<ComponentProps<typeof ToolbarSeparator$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function ToolbarButton({ className, ...props }: Omit<ComponentProps<typeof ToolbarButton$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
interface ActiveFilterChip {
    id: string;
    label: string;
    value?: string;
    onRemove: () => void;
}
interface FilterBarProps extends HTMLAttributes<HTMLDivElement> {
    search?: string;
    onSearchChange?: (value: string) => void;
    searchPlaceholder?: string;
    searchLabel?: string;
    filters?: ReactNode;
    activeFilters?: ActiveFilterChip[];
    onClearFilters?: () => void;
    actions?: ReactNode;
    summary?: ReactNode;
    sticky?: boolean;
}
declare function FilterBar({ search, onSearchChange, searchPlaceholder, searchLabel, filters, activeFilters, onClearFilters, actions, summary, sticky, className, ...props }: FilterBarProps): react.JSX.Element;

export { FilterBar, Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator };
export type { ActiveFilterChip, FilterBarProps, ToolbarProps };
