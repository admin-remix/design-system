import * as react from 'react';
import { ComponentProps } from 'react';
import { DatePicker as DatePicker$1, DatePickerClear as DatePickerClear$1, DatePickerContent as DatePickerContent$1, DatePickerHint as DatePickerHint$1, DatePickerInput as DatePickerInput$1, DatePickerTrigger as DatePickerTrigger$1 } from '@ui-sdk/react/date-picker';

interface DatePickerProps extends Omit<ComponentProps<typeof DatePicker$1>, 'className'> {
    className?: string;
}
declare function DatePicker({ className, ...props }: DatePickerProps): react.JSX.Element;
declare function DatePickerInput({ className, ...props }: Omit<ComponentProps<typeof DatePickerInput$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function DatePickerTrigger({ className, children, ...props }: Omit<ComponentProps<typeof DatePickerTrigger$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function DatePickerClear({ className, children, 'aria-label': ariaLabel, ...props }: Omit<ComponentProps<typeof DatePickerClear$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function DatePickerHint({ className, ...props }: Omit<ComponentProps<typeof DatePickerHint$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function DatePickerContent({ className, sideOffset, children, ...props }: Omit<ComponentProps<typeof DatePickerContent$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
interface DateFieldProps {
    value?: string | null;
    defaultValue?: string;
    onValueChange?: (isoDate: string | null) => void;
    min?: string;
    max?: string;
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
    invalid?: boolean;
    name?: string;
    id?: string;
    placeholder?: string;
    showHint?: boolean;
    'aria-label'?: string;
    'aria-labelledby'?: string;
    className?: string;
}
declare function DateField({ value, defaultValue, onValueChange, min, max, disabled, readOnly, required, invalid, name, id, placeholder, showHint, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, className, }: DateFieldProps): react.JSX.Element;

export { DateField, DatePicker, DatePickerClear, DatePickerContent, DatePickerHint, DatePickerInput, DatePickerTrigger };
export type { DateFieldProps, DatePickerProps };
