import * as react from 'react';
import { HTMLAttributes, ReactNode } from 'react';

interface BreadcrumbItem {
    label: string;
    href?: string;
    onClick?: () => void;
}
interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
    items: BreadcrumbItem[];
    separator?: ReactNode;
    renderLink?: (item: BreadcrumbItem, className: string) => ReactNode;
}
declare function Breadcrumbs({ items, separator, renderLink, className, ...props }: BreadcrumbsProps): react.JSX.Element | null;

export { Breadcrumbs };
export type { BreadcrumbItem, BreadcrumbsProps };
