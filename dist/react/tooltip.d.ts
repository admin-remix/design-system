import * as react from 'react';
import { ComponentProps } from 'react';
import { Tooltip as Tooltip$1, TooltipArrow as TooltipArrow$1, TooltipContent as TooltipContent$1, TooltipShortcut as TooltipShortcut$1, TooltipTrigger as TooltipTrigger$1 } from '@ui-sdk/react/tooltip';

type TooltipProps = ComponentProps<typeof Tooltip$1>;
declare function Tooltip(props: TooltipProps): react.JSX.Element;
declare function TooltipTrigger(props: ComponentProps<typeof TooltipTrigger$1>): react.JSX.Element;
declare function TooltipContent({ className, sideOffset, ...props }: Omit<ComponentProps<typeof TooltipContent$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function TooltipArrow({ className, ...props }: Omit<ComponentProps<typeof TooltipArrow$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function TooltipShortcut({ className, ...props }: Omit<ComponentProps<typeof TooltipShortcut$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;

export { Tooltip, TooltipArrow, TooltipContent, TooltipShortcut, TooltipTrigger };
export type { TooltipProps };
