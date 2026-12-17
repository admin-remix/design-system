import * as react from 'react';
import { ComponentProps, ReactNode } from 'react';
import { RadioGroup as RadioGroup$1, Radio } from '@ui-sdk/react/radio';

type RadioGroupProps<T extends string = string> = Omit<ComponentProps<typeof RadioGroup$1<T>>, 'className'> & {
    orientation?: 'vertical' | 'horizontal';
    className?: string;
};
declare function RadioGroup<T extends string = string>({ orientation, className, ...props }: RadioGroupProps<T>): react.JSX.Element;
interface RadioGroupItemProps extends Omit<ComponentProps<typeof Radio>, 'className' | 'children'> {
    label?: ReactNode;
    description?: ReactNode;
    className?: string;
}
declare function RadioGroupItem({ label, description, className, ...props }: RadioGroupItemProps): react.JSX.Element;

export { RadioGroup, RadioGroupItem };
export type { RadioGroupItemProps, RadioGroupProps };
