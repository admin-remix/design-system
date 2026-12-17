'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  Toast as UiToast,
  ToastAction as UiToastAction,
  ToastClose as UiToastClose,
  ToastDescription as UiToastDescription,
  ToastRegion as UiToastRegion,
  ToastTitle as UiToastTitle,
  createToaster,
  toast as globalToast,
  type Toaster as UiToaster,
} from '@ui-sdk/react/toast';
import { cn } from '../lib/cn';
import {
  AlertCircleIcon,
  AlertTriangleIcon,
  CheckCircleIcon,
  InfoIcon,
  LoaderIcon,
  XIcon,
} from '../lib/icons';

export type Toaster = UiToaster<ReactNode>;

const ToasterContext = createContext<Toaster>(globalToast);

export type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export interface ToastProviderProps {
  children?: ReactNode;
  position?: ToastPosition;
  /** Pass a dedicated toaster instance (for isolated previews/tests) or omit to share the global queue. */
  toaster?: Toaster;
  /** Create an isolated toaster scoped to this provider instead of using the global queue. */
  isolated?: boolean;
  className?: string;
}

export function ToastProvider({
  children,
  position = 'bottom-right',
  toaster: explicitToaster,
  isolated = false,
  className,
}: ToastProviderProps) {
  const [localToaster] = useState<Toaster | null>(() => (isolated ? createToaster() : null));
  const activeToaster = explicitToaster ?? localToaster ?? globalToast;

  useEffect(() => {
    if (!localToaster) return;
    return () => {
      localToaster.dismiss();
    };
  }, [localToaster]);

  return (
    <ToasterContext.Provider value={activeToaster}>
      {children}
      <ToastViewport toaster={activeToaster} position={position} className={className} />
    </ToasterContext.Provider>
  );
}

export interface ToastViewportProps {
  toaster?: Toaster;
  position?: ToastPosition;
  className?: string;
}

export function ToastViewport({
  toaster,
  position = 'bottom-right',
  className,
}: ToastViewportProps) {
  const ctxToaster = useContext(ToasterContext);
  const resolved = toaster ?? ctxToaster;

  return (
    <UiToastRegion
      toaster={resolved}
      data-slot="toast-region"
      data-position={position}
      className={cn('ar-r-toast-region', className)}
    >
      {() => (
        <UiToast data-slot="toast" className="ar-r-toast">
          <span className="ar-r-toast__icon" aria-hidden="true">
            <CheckCircleIcon data-show="success" width={16} height={16} />
            <InfoIcon data-show="info" width={16} height={16} />
            <AlertTriangleIcon data-show="warning" width={16} height={16} />
            <AlertCircleIcon data-show="error" width={16} height={16} />
            <LoaderIcon data-show="loading" className="ar-r-spin" width={16} height={16} />
          </span>
          <div className="ar-r-toast__body">
            <UiToastTitle className="ar-r-toast__title" />
            <UiToastDescription className="ar-r-toast__description" />
          </div>
          <UiToastAction className="ar-r-toast__action" />
          <UiToastClose aria-label="Dismiss notification" className="ar-r-toast__close">
            <XIcon width={14} height={14} />
          </UiToastClose>
        </UiToast>
      )}
    </UiToastRegion>
  );
}

export function useToast(): Toaster {
  return useContext(ToasterContext);
}

export {
  createToaster,
  globalToast as toast,
  UiToast as Toast,
  UiToastAction as ToastAction,
  UiToastClose as ToastClose,
  UiToastDescription as ToastDescription,
  UiToastRegion as ToastRegion,
  UiToastTitle as ToastTitle,
};
