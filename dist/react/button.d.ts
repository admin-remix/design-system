import * as react from 'react';
import { ComponentProps, ReactNode } from 'react';
import { Button as Button$1 } from '@ui-sdk/react/button';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive' | 'outline' | 'info' | 'link' | 'default';
type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';
declare function buttonVariants(options?: {
    variant?: ButtonVariant;
    size?: ButtonSize;
    iconOnly?: boolean;
    className?: string;
}): string;
interface ButtonProps extends Omit<ComponentProps<typeof Button$1>, 'className'> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
    className?: string;
    children?: ReactNode;
}
declare function Button({ variant, size, loading, disabled, className, children, ...props }: ButtonProps): react.JSX.Element;
interface IconButtonProps extends Omit<ButtonProps, 'children'> {
    'aria-label': string;
    icon?: ReactNode;
    children?: ReactNode;
}
declare function IconButton({ variant, size, loading, disabled, icon, children, className, ...props }: IconButtonProps): react.JSX.Element;

export { Button, IconButton, buttonVariants };
export type { ButtonProps, ButtonSize, ButtonVariant, IconButtonProps };
