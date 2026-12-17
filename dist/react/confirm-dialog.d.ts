import * as react from 'react';
import { ReactNode } from 'react';

interface ConfirmDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    description?: ReactNode;
    confirmLabel?: string;
    cancelLabel?: string;
    /** Red button is ONLY used when `destructive` is true. */
    destructive?: boolean;
    busy?: boolean;
    onConfirm: () => void | Promise<void>;
}
declare function ConfirmDialog({ open, onOpenChange, title, description, confirmLabel, cancelLabel, destructive, busy, onConfirm, }: ConfirmDialogProps): react.JSX.Element;
interface PromptDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    description?: ReactNode;
    label?: string;
    placeholder?: string;
    initialValue?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    required?: boolean;
    onConfirm: (value: string) => void | Promise<void>;
}
declare function PromptDialog({ open, onOpenChange, title, description, label, placeholder, initialValue, confirmLabel, cancelLabel, required, onConfirm, }: PromptDialogProps): react.JSX.Element;

export { ConfirmDialog, PromptDialog };
export type { ConfirmDialogProps, PromptDialogProps };
