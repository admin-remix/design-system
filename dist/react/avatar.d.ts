import * as react from 'react';
import { ComponentProps } from 'react';
import { Avatar as Avatar$1, AvatarFallback as AvatarFallback$1, AvatarImage as AvatarImage$1 } from '@ui-sdk/react/avatar';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
interface AvatarProps extends Omit<ComponentProps<typeof Avatar$1>, 'className'> {
    size?: AvatarSize;
    className?: string;
}
declare function Avatar({ size, className, ...props }: AvatarProps): react.JSX.Element;
declare function AvatarImage({ className, ...props }: Omit<ComponentProps<typeof AvatarImage$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
declare function AvatarFallback({ className, ...props }: Omit<ComponentProps<typeof AvatarFallback$1>, 'className'> & {
    className?: string;
}): react.JSX.Element;
interface UserAvatarProps {
    name: string;
    src?: string | null;
    size?: AvatarSize;
    className?: string;
}
declare function UserAvatar({ name, src, size, className }: UserAvatarProps): react.JSX.Element;

export { Avatar, AvatarFallback, AvatarImage, UserAvatar };
export type { AvatarProps, AvatarSize, UserAvatarProps };
