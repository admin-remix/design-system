import * as react from 'react';
import { ComponentProps, HTMLAttributes, ReactNode } from 'react';
import { Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from '@ui-sdk/react/drawer';

/**
 * Compact sheet/drawer widths per the Harbor design bar:
 * drawers stay compact (never oversized right menus or full-page panels).
 */
type SheetSize = 'sm' | 'md' | 'lg';
type SheetProps = ComponentProps<typeof Drawer>;
declare function Sheet({ side, ...props }: SheetProps): react.JSX.Element;
declare function SheetTrigger(props: ComponentProps<typeof DrawerTrigger>): react.JSX.Element;
declare function SheetBackdrop({ className, ...props }: Omit<ComponentProps<typeof DrawerBackdrop>, 'className'> & {
    className?: string;
}): react.JSX.Element;
interface SheetContentProps extends Omit<ComponentProps<typeof DrawerContent>, 'className' | 'children'> {
    size?: SheetSize;
    showCloseButton?: boolean;
    className?: string;
    children?: ReactNode;
}
declare function SheetContent({ size, showCloseButton, className, children, ...props }: SheetContentProps): react.JSX.Element;
declare function SheetHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>): react.JSX.Element;
declare function SheetBody({ className, ...props }: HTMLAttributes<HTMLDivElement>): react.JSX.Element;
declare function SheetFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>): react.JSX.Element;
declare function SheetTitle({ className, ...props }: Omit<ComponentProps<typeof DrawerTitle>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function SheetDescription({ className, ...props }: Omit<ComponentProps<typeof DrawerDescription>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function SheetClose(props: ComponentProps<typeof DrawerClose>): react.JSX.Element;

export { Sheet as Drawer, SheetBackdrop as DrawerBackdrop, SheetBody as DrawerBody, SheetClose as DrawerClose, SheetContent as DrawerContent, SheetDescription as DrawerDescription, SheetFooter as DrawerFooter, SheetHeader as DrawerHeader, SheetTitle as DrawerTitle, SheetTrigger as DrawerTrigger, Sheet, SheetBackdrop, SheetBody, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger };
export type { SheetContentProps, SheetProps, SheetSize };
