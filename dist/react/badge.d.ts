import * as react from 'react';
import { HTMLAttributes, ReactNode } from 'react';

type BadgeVariant = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
type BadgeSize = 'sm' | 'md';
interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: BadgeVariant;
    size?: BadgeSize;
}
declare function Badge({ variant, size, className, ...props }: BadgeProps): react.JSX.Element;
interface StatusPillProps extends Omit<BadgeProps, 'children'> {
    children: ReactNode;
    dot?: boolean;
}
declare function StatusPill({ variant, size, dot, className, children, ...props }: StatusPillProps): react.JSX.Element;

export { Badge, StatusPill };
export type { BadgeProps, BadgeSize, BadgeVariant, StatusPillProps };
