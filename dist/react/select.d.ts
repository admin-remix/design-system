import * as react from 'react';
import { ComponentProps, ReactNode } from 'react';
import { SelectContent as SelectContent$1, SelectEmpty as SelectEmpty$1, SelectGroup as SelectGroup$1, SelectGroupLabel as SelectGroupLabel$1, SelectItem as SelectItem$1, SelectLabel as SelectLabel$1, Select, SelectSeparator as SelectSeparator$1, SelectTrigger as SelectTrigger$1, SelectValue as SelectValue$1 } from '@ui-sdk/react/select';
export { Select } from '@ui-sdk/react/select';

type SelectProps<T = string, Multiple extends boolean | undefined = false> = ComponentProps<typeof Select<T, Multiple>>;
declare function SelectLabel({ className, ...props }: Omit<ComponentProps<typeof SelectLabel$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
interface SelectTriggerProps extends Omit<ComponentProps<typeof SelectTrigger$1>, 'className' | 'children'> {
    size?: 'sm' | 'md' | 'lg';
    invalid?: boolean;
    className?: string;
    children?: ReactNode;
}
declare function SelectTrigger({ size, invalid, className, children, ...props }: SelectTriggerProps): react.JSX.Element;
declare function SelectValue({ className, ...props }: Omit<ComponentProps<typeof SelectValue$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function SelectContent({ className, sideOffset, ...props }: Omit<ComponentProps<typeof SelectContent$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function SelectItem<T = string>({ className, children, ...props }: Omit<ComponentProps<typeof SelectItem$1<T>>, 'className' | 'children'> & {
    className?: string;
    children?: ReactNode;
}): react.JSX.Element;
declare function SelectGroup({ className, ...props }: Omit<ComponentProps<typeof SelectGroup$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function SelectGroupLabel({ className, ...props }: Omit<ComponentProps<typeof SelectGroupLabel$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function SelectSeparator({ className, ...props }: Omit<ComponentProps<typeof SelectSeparator$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function SelectEmpty({ className, ...props }: Omit<ComponentProps<typeof SelectEmpty$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
interface SelectOption {
    value: string;
    label: string;
    disabled?: boolean;
}
interface SimpleSelectProps {
    options: SelectOption[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    placeholder?: string;
    disabled?: boolean;
    invalid?: boolean;
    size?: 'sm' | 'md' | 'lg';
    name?: string;
    id?: string;
    'aria-label'?: string;
    'aria-labelledby'?: string;
    className?: string;
    emptyLabel?: ReactNode;
}
declare function SimpleSelect({ options, value, defaultValue, onValueChange, placeholder, disabled, invalid, size, name, id, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, className, emptyLabel, }: SimpleSelectProps): react.JSX.Element;

export { SelectContent, SelectEmpty, SelectGroup, SelectGroupLabel, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue, SimpleSelect };
export type { SelectOption, SelectProps, SelectTriggerProps, SimpleSelectProps };
