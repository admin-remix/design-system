import * as react from 'react';
import { ComponentProps, ReactNode } from 'react';
import { Menu, MenuCheckboxItem, MenuContent, MenuGroup, MenuItem, MenuGroupLabel, MenuRadioGroup, MenuRadioItem, MenuSeparator, MenuShortcut, MenuSub, MenuSubContent, MenuSubTrigger, MenuTrigger } from '@ui-sdk/react/menu';

type DropdownMenuProps = ComponentProps<typeof Menu>;
declare function DropdownMenu(props: DropdownMenuProps): react.JSX.Element;
declare function DropdownMenuTrigger(props: ComponentProps<typeof MenuTrigger>): react.JSX.Element;
declare function DropdownMenuContent({ className, sideOffset, ...props }: Omit<ComponentProps<typeof MenuContent>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function DropdownMenuItem({ className, destructive, ...props }: Omit<ComponentProps<typeof MenuItem>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function DropdownMenuCheckboxItem({ className, children, ...props }: Omit<ComponentProps<typeof MenuCheckboxItem>, 'className' | 'children'> & {
    className?: string;
    children?: ReactNode;
}): react.JSX.Element;
declare function DropdownMenuRadioGroup<T extends string = string>(props: ComponentProps<typeof MenuRadioGroup<T>>): react.JSX.Element;
declare function DropdownMenuRadioItem({ className, children, ...props }: Omit<ComponentProps<typeof MenuRadioItem>, 'className' | 'children'> & {
    className?: string;
    children?: ReactNode;
}): react.JSX.Element;
declare function DropdownMenuGroup({ className, ...props }: Omit<ComponentProps<typeof MenuGroup>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function DropdownMenuLabel({ className, ...props }: Omit<ComponentProps<typeof MenuGroupLabel>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function DropdownMenuSeparator({ className, ...props }: Omit<ComponentProps<typeof MenuSeparator>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function DropdownMenuShortcut({ className, ...props }: Omit<ComponentProps<typeof MenuShortcut>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function DropdownMenuSub(props: ComponentProps<typeof MenuSub>): react.JSX.Element;
declare function DropdownMenuSubTrigger({ className, children, ...props }: Omit<ComponentProps<typeof MenuSubTrigger>, 'className' | 'children'> & {
    className?: string;
    children?: ReactNode;
}): react.JSX.Element;
declare function DropdownMenuSubContent({ className, ...props }: Omit<ComponentProps<typeof MenuSubContent>, 'className'> & {
    className?: string;
}): react.JSX.Element;

export { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger };
export type { DropdownMenuProps };
