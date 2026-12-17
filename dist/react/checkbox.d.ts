import * as react from 'react';
import { ComponentProps, ReactNode } from 'react';
import { Checkbox as Checkbox$1, CheckboxGroup as CheckboxGroup$1 } from '@ui-sdk/react/checkbox';
export { CheckboxIndicator } from '@ui-sdk/react/checkbox';

interface CheckboxProps extends Omit<ComponentProps<typeof Checkbox$1>, 'className'> {
    label?: ReactNode;
    description?: ReactNode;
    className?: string;
}
declare function Checkbox({ label, description, className, children, ...props }: CheckboxProps): react.JSX.Element;
type CheckboxGroupProps<T extends string = string> = Omit<ComponentProps<typeof CheckboxGroup$1<T>>, 'className'> & {
    orientation?: 'vertical' | 'horizontal';
    className?: string;
};
declare function CheckboxGroup<T extends string = string>({ orientation, className, ...props }: CheckboxGroupProps<T>): react.JSX.Element;

export { Checkbox, CheckboxGroup };
export type { CheckboxGroupProps, CheckboxProps };
