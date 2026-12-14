'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { cn } from '../lib/cn';
import { MenuIcon, PanelLeftIcon, XIcon } from '../lib/icons';
import { CommandTrigger } from './command-trigger';
import { Sheet, SheetBackdrop, SheetContent, SheetTitle } from './sheet';

const AppShellContext = createContext(false);

export interface AppShellNavItem {
  id: string;
  label: string;
  href: string;
  icon?: ReactNode;
  badge?: string | number;
  active?: boolean;
  onClick?: () => void;
}

export interface AppShellNavSection {
  id: string;
  label?: string;
  items: AppShellNavItem[];
}

export interface AppShellProps {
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
export function AppShell({
  brand,
  brandCompact,
  navigation,
  renderNavLink,
  headerLeft,
  headerRight,
  sidebarFooter,
  onOpenCommandPalette,
  commandPaletteLabel = 'Search…',
  defaultCollapsed = false,
  collapsible = true,
  children,
  className,
}: AppShellProps) {
  const alreadyInsideShell = useContext(AppShellContext);
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (alreadyInsideShell && process.env.NODE_ENV !== 'production') {
      console.warn(
        '[Harbor AppShell] Nested AppShell detected. Applications must render a single navigation shell (never two menus).',
      );
    }
  }, [alreadyInsideShell]);

  function renderNavList(isCollapsed: boolean, onNavigate?: () => void) {
    return (
      <nav aria-label="Primary navigation" className="ar-r-shell__nav">
        {navigation.map((section) => (
          <div key={section.id} className="ar-r-shell__nav-section">
            {section.label && !isCollapsed ? (
              <div className="ar-r-shell__nav-heading">{section.label}</div>
            ) : null}
            <ul className="ar-r-shell__nav-list">
              {section.items.map((item) => {
                const linkClass = cn(
                  'ar-r-shell__nav-link',
                  item.active && 'ar-r-shell__nav-link--active',
                  isCollapsed && 'ar-r-shell__nav-link--collapsed',
                );
                const inner = (
                  <>
                    {item.icon ? (
                      <span className="ar-r-shell__nav-icon" aria-hidden="true">
                        {item.icon}
                      </span>
                    ) : null}
                    {!isCollapsed ? <span className="ar-r-shell__nav-label">{item.label}</span> : null}
                    {!isCollapsed && item.badge !== undefined ? (
                      <span className="ar-r-shell__nav-badge">{item.badge}</span>
                    ) : null}
                  </>
                );
                return (
                  <li key={item.id}>
                    {renderNavLink ? (
                      renderNavLink(item, linkClass, inner)
                    ) : (
                      <a
                        href={item.href}
                        aria-current={item.active ? 'page' : undefined}
                        title={isCollapsed ? item.label : undefined}
                        className={linkClass}
                        onClick={() => {
                          item.onClick?.();
                          onNavigate?.();
                        }}
                      >
                        {inner}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    );
  }

  return (
    <AppShellContext.Provider value={true}>
      <div
        data-slot="app-shell"
        data-surface="app"
        data-collapsed={collapsed ? '' : undefined}
        className={cn('ar-app ar-r-shell', collapsed && 'ar-r-shell--collapsed', className)}
      >
        <aside className="ar-r-shell__sidebar" aria-label="Application sidebar">
          <div className="ar-r-shell__brand">
            <div className="ar-r-shell__brand-content">
              {collapsed && brandCompact ? brandCompact : brand}
            </div>
            {collapsible ? (
              <button
                type="button"
                aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                aria-expanded={!collapsed}
                onClick={() => setCollapsed((prev) => !prev)}
                className="ar-r-shell__collapse-btn"
              >
                <PanelLeftIcon width={16} height={16} />
              </button>
            ) : null}
          </div>
          {renderNavList(collapsed)}
          {sidebarFooter ? <div className="ar-r-shell__sidebar-footer">{sidebarFooter}</div> : null}
        </aside>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen} side="left">
          <SheetBackdrop />
          <SheetContent size="sm" showCloseButton={false} className="ar-r-shell__mobile-drawer">
            <div className="ar-r-shell__brand">
              <SheetTitle className="ar-r-shell__brand-content">{brand}</SheetTitle>
              <button
                type="button"
                aria-label="Close navigation"
                onClick={() => setMobileOpen(false)}
                className="ar-r-shell__collapse-btn"
              >
                <XIcon width={16} height={16} />
              </button>
            </div>
            {renderNavList(false, () => setMobileOpen(false))}
            {sidebarFooter ? <div className="ar-r-shell__sidebar-footer">{sidebarFooter}</div> : null}
          </SheetContent>
        </Sheet>

        <div className="ar-r-shell__main-wrap">
          <header className="ar-r-shell__topbar">
            <div className="ar-r-shell__topbar-left">
              <button
                type="button"
                aria-label="Open navigation"
                onClick={() => setMobileOpen(true)}
                className="ar-r-shell__mobile-trigger"
              >
                <MenuIcon width={18} height={18} />
              </button>
              {headerLeft}
              {onOpenCommandPalette ? (
                <CommandTrigger
                  label={commandPaletteLabel}
                  onClick={onOpenCommandPalette}
                  aria-label="Open command palette"
                />
              ) : null}
            </div>
            {headerRight ? <div className="ar-r-shell__topbar-right">{headerRight}</div> : null}
          </header>
          <main className="ar-r-shell__content">{children}</main>
        </div>
      </div>
    </AppShellContext.Provider>
  );
}
