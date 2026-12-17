import * as react from 'react';
import { ComponentProps } from 'react';
import { Input as Input$1, InputClear as InputClear$1, InputGroup as InputGroup$1 } from '@ui-sdk/react/input';

type InputSize = 'sm' | 'md' | 'lg';
interface InputProps extends Omit<ComponentProps<typeof Input$1>, 'className' | 'size'> {
    size?: InputSize;
    invalid?: boolean;
    className?: string;
}
declare function Input({ size, invalid, className, ...props }: InputProps): react.JSX.Element;
interface InputGroupProps extends Omit<ComponentProps<typeof InputGroup$1>, 'className'> {
    className?: string;
}
declare function InputGroup({ className, ...props }: InputGroupProps): react.JSX.Element;
interface InputClearProps extends Omit<ComponentProps<typeof InputClear$1>, 'className'> {
    className?: string;
}
declare function InputClear({ className, children, 'aria-label': ariaLabel, ...props }: InputClearProps): react.JSX.Element;

export { Input, InputClear, InputGroup };
export type { InputClearProps, InputGroupProps, InputProps, InputSize };
