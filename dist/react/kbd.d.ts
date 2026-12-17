import * as react from 'react';
import { HTMLAttributes } from 'react';

interface KbdProps extends HTMLAttributes<HTMLElement> {
    className?: string;
}
/** Keyboard shortcut chip — server-safe. */
declare function Kbd({ className, ...props }: KbdProps): react.JSX.Element;

export { Kbd };
export type { KbdProps };
