import * as react from 'react';
import { ReactNode } from 'react';

interface AppShellNavItem {
    id: string;
    label: string;
    href: string;
    icon?: ReactNode;
    badge?: string | number;
    active?: boolean;
    onClick?: () => void;
}
interface AppShellNavSection {
    id: string;
    label?: string;
    items: AppShellNavItem[];
}
interface AppShellProps {
    brand: ReactNode;
    brandCompact?: ReactNode;
    navigation: AppShellNavSection[];
    renderNavLink?: (item: AppShellNavItem, className: string, children: ReactNode) => ReactNode;
    headerLeft?: ReactNode;
    headerRight?: ReactNode;
    sidebarFooter?: ReactNode;
    /** Optional Cmd-K command palette opener shown in the topbar. */
    onOpenCommandPalette?: () => void;
    commandPaletteLabel?: string;
    defaultCollapsed?: boolean;
    collapsible?: boolean;
    children: ReactNode;
    className?: string;
}
/**
 * Single-navigation application shell.
 * Enforces the Harbor invariant: there is exactly ONE navigation surface
 * (a collapsible left sidebar on desktop and a compact drawer on narrow viewports)
 * — never two simultaneous menus.
 */
declare function AppShell({ brand, brandCompact, navigation, renderNavLink, headerLeft, headerRight, sidebarFooter, onOpenCommandPalette, commandPaletteLabel, defaultCollapsed, collapsible, children, className, }: AppShellProps): react.JSX.Element;

export { AppShell };
export type { AppShellNavItem, AppShellNavSection, AppShellProps };
