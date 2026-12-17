import * as react from 'react';
import { ComponentProps, ReactNode } from 'react';
import { ComboboxClear as ComboboxClear$1, ComboboxContent as ComboboxContent$1, ComboboxEmpty as ComboboxEmpty$1, ComboboxGroup as ComboboxGroup$1, ComboboxGroupLabel as ComboboxGroupLabel$1, ComboboxInput as ComboboxInput$1, ComboboxItem as ComboboxItem$1, ComboboxLabel as ComboboxLabel$1, ComboboxList as ComboboxList$1, Combobox, ComboboxStatus as ComboboxStatus$1, ComboboxTrigger as ComboboxTrigger$1 } from '@ui-sdk/react/combobox';
export { Combobox } from '@ui-sdk/react/combobox';

type ComboboxProps<T = string, Multiple extends boolean | undefined = false> = ComponentProps<typeof Combobox<T, Multiple>>;
declare function ComboboxLabel({ className, ...props }: Omit<ComponentProps<typeof ComboboxLabel$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
interface ComboboxControlProps {
    children: React.ReactNode;
    className?: string;
    invalid?: boolean;
}
declare function ComboboxControl({ children, className, invalid }: ComboboxControlProps): react.JSX.Element;
declare function ComboboxInput({ className, ...props }: Omit<ComponentProps<typeof ComboboxInput$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function ComboboxTrigger({ className, children, 'aria-label': ariaLabel, ...props }: Omit<ComponentProps<typeof ComboboxTrigger$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function ComboboxClear({ className, children, 'aria-label': ariaLabel, ...props }: Omit<ComponentProps<typeof ComboboxClear$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function ComboboxContent({ className, sideOffset, ...props }: Omit<ComponentProps<typeof ComboboxContent$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function ComboboxList({ className, ...props }: Omit<ComponentProps<typeof ComboboxList$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function ComboboxItem<T = string>({ className, children, ...props }: Omit<ComponentProps<typeof ComboboxItem$1<T>>, 'className' | 'children'> & {
    className?: string;
    children?: ReactNode;
}): react.JSX.Element;
declare function ComboboxEmpty({ className, ...props }: Omit<ComponentProps<typeof ComboboxEmpty$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function ComboboxStatus({ className, ...props }: Omit<ComponentProps<typeof ComboboxStatus$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function ComboboxGroup({ className, ...props }: Omit<ComponentProps<typeof ComboboxGroup$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function ComboboxGroupLabel({ className, ...props }: Omit<ComponentProps<typeof ComboboxGroupLabel$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;

export { ComboboxClear, ComboboxContent, ComboboxControl, ComboboxEmpty, ComboboxGroup, ComboboxGroupLabel, ComboboxInput, ComboboxItem, ComboboxLabel, ComboboxList, ComboboxStatus, ComboboxTrigger };
export type { ComboboxControlProps, ComboboxProps };
