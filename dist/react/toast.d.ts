import * as react from 'react';
import { ReactNode } from 'react';
import { Toaster as Toaster$1 } from '@ui-sdk/react/toast';
export { Toast, ToastAction, ToastClose, ToastDescription, ToastRegion, ToastTitle, createToaster, toast } from '@ui-sdk/react/toast';

type Toaster = Toaster$1<ReactNode>;
type ToastPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
interface ToastProviderProps {
    children?: ReactNode;
    position?: ToastPosition;
    /** Pass a dedicated toaster instance (for isolated previews/tests) or omit to share the global queue. */
    toaster?: Toaster;
    /** Create an isolated toaster scoped to this provider instead of using the global queue. */
    isolated?: boolean;
    className?: string;
}
declare function ToastProvider({ children, position, toaster: explicitToaster, isolated, className, }: ToastProviderProps): react.JSX.Element;
interface ToastViewportProps {
    toaster?: Toaster;
    position?: ToastPosition;
    className?: string;
}
declare function ToastViewport({ toaster, position, className, }: ToastViewportProps): react.JSX.Element;
declare function useToast(): Toaster;

export { ToastProvider, ToastViewport, useToast };
export type { ToastPosition, ToastProviderProps, ToastViewportProps, Toaster };
