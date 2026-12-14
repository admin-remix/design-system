import * as react from 'react';
import { ComponentProps, HTMLAttributes, ReactNode } from 'react';
import { Dialog as Dialog$1, DialogBackdrop as DialogBackdrop$1, DialogClose as DialogClose$1, DialogContent as DialogContent$1, DialogDescription as DialogDescription$1, DialogTitle as DialogTitle$1, DialogTrigger as DialogTrigger$1 } from '@ui-sdk/react/dialog';

type DialogProps = ComponentProps<typeof Dialog$1>;
declare function Dialog(props: DialogProps): react.JSX.Element;
declare function DialogTrigger(props: ComponentProps<typeof DialogTrigger$1>): react.JSX.Element;
declare function DialogBackdrop({ className, ...props }: Omit<ComponentProps<typeof DialogBackdrop$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
type DialogSize = 'sm' | 'md' | 'lg' | 'xl';
interface DialogContentProps extends Omit<ComponentProps<typeof DialogContent$1>, 'className' | 'children'> {
    size?: DialogSize;
    showCloseButton?: boolean;
    className?: string;
    children?: ReactNode;
}
declare function DialogContent({ size, showCloseButton, className, children, ...props }: DialogContentProps): react.JSX.Element;
declare function DialogHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>): react.JSX.Element;
declare function DialogBody({ className, ...props }: HTMLAttributes<HTMLDivElement>): react.JSX.Element;
declare function DialogFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>): react.JSX.Element;
declare function DialogTitle({ className, ...props }: Omit<ComponentProps<typeof DialogTitle$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function DialogDescription({ className, ...props }: Omit<ComponentProps<typeof DialogDescription$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function DialogClose(props: ComponentProps<typeof DialogClose$1>): react.JSX.Element;

export { Dialog, DialogBackdrop, DialogBody, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger };
export type { DialogContentProps, DialogProps, DialogSize };
