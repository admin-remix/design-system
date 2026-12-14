import * as react from 'react';
import { HTMLAttributes, ReactNode } from 'react';

interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
    icon?: ReactNode;
    title: string;
    description?: string;
    action?: ReactNode;
    secondaryAction?: ReactNode;
    compact?: boolean;
}
declare function EmptyState({ icon, title, description, action, secondaryAction, compact, className, ...props }: EmptyStateProps): react.JSX.Element;

export { EmptyState };
export type { EmptyStateProps };
