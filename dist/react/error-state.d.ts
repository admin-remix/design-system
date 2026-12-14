import * as react from 'react';
import { HTMLAttributes, ReactNode } from 'react';

interface ErrorStateProps extends HTMLAttributes<HTMLDivElement> {
    icon?: ReactNode;
    title?: string;
    description?: string;
    details?: string;
    action?: ReactNode;
    secondaryAction?: ReactNode;
    compact?: boolean;
}
declare function ErrorState({ icon, title, description, details, action, secondaryAction, compact, className, ...props }: ErrorStateProps): react.JSX.Element;

export { ErrorState };
export type { ErrorStateProps };
