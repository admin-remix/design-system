import * as react from 'react';
import { ComponentProps, ReactNode } from 'react';
import { Switch as Switch$1 } from '@ui-sdk/react/switch';
export { SwitchThumb } from '@ui-sdk/react/switch';

interface SwitchProps extends Omit<ComponentProps<typeof Switch$1>, 'className'> {
    label?: ReactNode;
    description?: ReactNode;
    className?: string;
}
declare function Switch({ label, description, className, children, ...props }: SwitchProps): react.JSX.Element;

export { Switch };
export type { SwitchProps };
