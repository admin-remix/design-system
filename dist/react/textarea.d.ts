import * as react from 'react';
import { ComponentProps } from 'react';
import { Textarea as Textarea$1 } from '@ui-sdk/react/textarea';

interface TextareaProps extends Omit<ComponentProps<typeof Textarea$1>, 'className'> {
    invalid?: boolean;
    className?: string;
}
declare function Textarea({ invalid, className, ...props }: TextareaProps): react.JSX.Element;

export { Textarea };
export type { TextareaProps };
