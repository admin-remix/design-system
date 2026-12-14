import * as react from 'react';
import { ButtonHTMLAttributes, ReactNode } from 'react';

interface CommandTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    label?: string;
    keys?: ReactNode;
    className?: string;
}
/**
 * Topbar Cmd-K affordance. Wires to the app's command palette via `onClick`.
 */
declare function CommandTrigger({ label, keys, className, type, ...props }: CommandTriggerProps): react.JSX.Element;

export { CommandTrigger };
export type { CommandTriggerProps };
