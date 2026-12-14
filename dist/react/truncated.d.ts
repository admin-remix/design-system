import * as react from 'react';
import { HTMLAttributes, ReactNode } from 'react';

interface TruncatedProps extends HTMLAttributes<HTMLSpanElement> {
    children: ReactNode;
    /** Tooltip text shown when content is truncated (native title). */
    tip?: string;
    className?: string;
}
/** Single-line ellipsis with a native title tooltip — server-safe. */
declare function Truncated({ children, tip, title, className, ...props }: TruncatedProps): react.JSX.Element;

export { Truncated };
export type { TruncatedProps };
