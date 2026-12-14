'use client';

import type { ComponentProps, HTMLAttributes, ReactNode } from 'react';
import {
  Toolbar as UiToolbar,
  ToolbarButton as UiToolbarButton,
  ToolbarGroup as UiToolbarGroup,
  ToolbarSeparator as UiToolbarSeparator,
} from '@ui-sdk/react/toolbar';
import { cn } from '../lib/cn';
import { SearchIcon, XIcon } from '../lib/icons';

export interface ToolbarProps extends Omit<ComponentProps<typeof UiToolbar>, 'className'> {
  sticky?: boolean;
  className?: string;
}

export function Toolbar({ sticky = false, className, ...props }: ToolbarProps) {
  return (
    <UiToolbar
      data-slot="toolbar"
      className={cn('ar-r-toolbar', sticky && 'ar-r-toolbar--sticky', className)}
      {...props}
    />
  );
}

export function ToolbarGroup({
  className,
  ...props
}: Omit<ComponentProps<typeof UiToolbarGroup>, 'className'> & { className?: string }) {
  return <UiToolbarGroup data-slot="toolbar-group" className={cn('ar-r-toolbar__group', className)} {...props} />;
}

export function ToolbarSeparator({
  className,
  ...props
}: Omit<ComponentProps<typeof UiToolbarSeparator>, 'className'> & { className?: string }) {
  return (
    <UiToolbarSeparator
      data-slot="toolbar-separator"
      className={cn('ar-r-toolbar__sep', className)}
      {...props}
    />
  );
}

export function ToolbarButton({
  className,
  ...props
}: Omit<ComponentProps<typeof UiToolbarButton>, 'className'> & { className?: string }) {
  return (
    <UiToolbarButton
      data-slot="toolbar-button"
      className={cn('ar-r-btn ar-r-btn--ghost ar-r-btn--sm', className)}
      {...props}
    />
  );
}

export interface ActiveFilterChip {
  id: string;
  label: string;
  value?: string;
  onRemove: () => void;
}

export interface FilterBarProps extends HTMLAttributes<HTMLDivElement> {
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

export function FilterBar({
  search,
  onSearchChange,
  searchPlaceholder = 'Search…',
  searchLabel = 'Search',
  filters,
  activeFilters,
  onClearFilters,
  actions,
  summary,
  sticky = false,
  className,
  ...props
}: FilterBarProps) {
  const hasActiveFilters = Boolean(activeFilters && activeFilters.length > 0);

  return (
    <div
      data-slot="filter-bar"
      className={cn('ar-r-filter-bar', sticky && 'ar-r-filter-bar--sticky', className)}
      {...props}
    >
      <div className="ar-r-filter-bar__row">
        <div className="ar-r-filter-bar__left">
          {onSearchChange !== undefined ? (
            <div className="ar-r-search-box">
              <SearchIcon className="ar-r-search-box__icon" width={15} height={15} />
              <input
                type="search"
                value={search ?? ''}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchLabel}
                className="ar-r-search-box__input"
              />
              {search ? (
                <button
                  type="button"
                  aria-label="Clear search"
                  className="ar-r-search-box__clear"
                  onClick={() => onSearchChange('')}
                >
                  <XIcon width={14} height={14} />
                </button>
              ) : null}
            </div>
          ) : null}
          {filters ? <div className="ar-r-filter-bar__filters">{filters}</div> : null}
        </div>
        <div className="ar-r-filter-bar__right">
          {summary ? <div className="ar-r-filter-bar__summary">{summary}</div> : null}
          {actions ? <div className="ar-r-filter-bar__actions">{actions}</div> : null}
        </div>
      </div>
      {hasActiveFilters ? (
        <div className="ar-r-filter-bar__chips" role="list" aria-label="Active filters">
          {activeFilters?.map((chip) => (
            <span key={chip.id} role="listitem" className="ar-r-filter-chip">
              <span className="ar-r-filter-chip__label">{chip.label}</span>
              {chip.value ? <span className="ar-r-filter-chip__value">{chip.value}</span> : null}
              <button
                type="button"
                className="ar-r-filter-chip__remove"
                aria-label={`Remove filter ${chip.label}`}
                onClick={chip.onRemove}
              >
                <XIcon width={12} height={12} />
              </button>
            </span>
          ))}
          {onClearFilters ? (
            <button type="button" className="ar-r-filter-bar__clear-all" onClick={onClearFilters}>
              Clear all
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
