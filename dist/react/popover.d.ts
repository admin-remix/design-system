import * as react from 'react';
import { ComponentProps } from 'react';
import { Popover as Popover$1, PopoverArrow as PopoverArrow$1, PopoverClose as PopoverClose$1, PopoverContent as PopoverContent$1, PopoverDescription as PopoverDescription$1, PopoverTitle as PopoverTitle$1, PopoverTrigger as PopoverTrigger$1 } from '@ui-sdk/react/popover';

type PopoverProps = ComponentProps<typeof Popover$1>;
declare function Popover(props: PopoverProps): react.JSX.Element;
declare function PopoverTrigger(props: ComponentProps<typeof PopoverTrigger$1>): react.JSX.Element;
declare function PopoverContent({ className, sideOffset, ...props }: Omit<ComponentProps<typeof PopoverContent$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function PopoverTitle({ className, ...props }: Omit<ComponentProps<typeof PopoverTitle$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function PopoverDescription({ className, ...props }: Omit<ComponentProps<typeof PopoverDescription$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function PopoverClose(props: ComponentProps<typeof PopoverClose$1>): react.JSX.Element;
declare function PopoverArrow({ className, ...props }: Omit<ComponentProps<typeof PopoverArrow$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;

export { Popover, PopoverArrow, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger };
export type { PopoverProps };
