import * as react from 'react';
import { ComponentProps, ReactNode } from 'react';
import { Field as Field$1, FieldDescription as FieldDescription$1, FieldError as FieldError$1, FieldGroup as FieldGroup$1, FieldLabel as FieldLabel$1, FieldLegend as FieldLegend$1, FieldSet as FieldSet$1 } from '@ui-sdk/react/field';
export { FieldControl } from '@ui-sdk/react/field';

interface FieldProps extends Omit<ComponentProps<typeof Field$1>, 'className'> {
    orientation?: 'vertical' | 'horizontal';
    className?: string;
}
declare function Field({ orientation, className, ...props }: FieldProps): react.JSX.Element;
interface FieldLabelProps extends Omit<ComponentProps<typeof FieldLabel$1>, 'className' | 'children'> {
    required?: boolean;
    className?: string;
    children?: ReactNode;
}
declare function FieldLabel({ required, className, children, ...props }: FieldLabelProps): react.JSX.Element;
declare function FieldDescription({ className, ...props }: Omit<ComponentProps<typeof FieldDescription$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function FieldError({ className, ...props }: Omit<ComponentProps<typeof FieldError$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function FieldSet({ className, ...props }: Omit<ComponentProps<typeof FieldSet$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function FieldLegend({ className, ...props }: Omit<ComponentProps<typeof FieldLegend$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function FieldGroup({ className, ...props }: Omit<ComponentProps<typeof FieldGroup$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;

export { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet };
export type { FieldLabelProps, FieldProps };
