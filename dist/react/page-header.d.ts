import * as react from 'react';
import { HTMLAttributes, ReactNode } from 'react';

interface PageHeaderProps extends HTMLAttributes<HTMLElement> {
    title: string;
    description?: string;
    breadcrumbs?: ReactNode;
    badge?: ReactNode;
    actions?: ReactNode;
}
declare function PageHeader({ title, description, breadcrumbs, badge, actions, className, ...props }: PageHeaderProps): react.JSX.Element;

export { PageHeader };
export type { PageHeaderProps };
