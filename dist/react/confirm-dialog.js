'use client';
"use client";
import {
  Dialog,
  DialogBackdrop,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "./chunk-TMT44AMZ.js";
import {
  Button,
  buttonVariants
} from "./chunk-6UOESDLT.js";
import {
  Input
} from "./chunk-36C6X6AB.js";
import "./chunk-4KKWBFWX.js";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/confirm-dialog.tsx
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle
} from "@ui-sdk/react/alert-dialog";
import { jsx, jsxs } from "react/jsx-runtime";
function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  destructive = false,
  busy = false,
  onConfirm
}) {
  const [submitting, setSubmitting] = useState(false);
  const isPending = busy || submitting;
  async function handleConfirm() {
    if (isPending) return;
    setSubmitting(true);
    try {
      await onConfirm();
      onOpenChange(false);
    } finally {
      setSubmitting(false);
    }
  }
  return /* @__PURE__ */ jsxs(AlertDialog, { open, onOpenChange: (next) => !isPending && onOpenChange(next), children: [
    /* @__PURE__ */ jsx(AlertDialogBackdrop, { className: "ar-r-backdrop" }),
    /* @__PURE__ */ jsxs(
      AlertDialogContent,
      {
        "data-slot": "confirm-dialog",
        className: cn("ar-r-dialog ar-r-dialog--sm"),
        children: [
          /* @__PURE__ */ jsxs("div", { className: "ar-r-dialog__header", children: [
            /* @__PURE__ */ jsx(AlertDialogTitle, { className: "ar-r-dialog__title", children: title }),
            description ? /* @__PURE__ */ jsx(AlertDialogDescription, { className: "ar-r-dialog__description", children: description }) : null
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "ar-r-dialog__footer", children: [
            /* @__PURE__ */ jsx(
              AlertDialogClose,
              {
                disabled: isPending,
                className: buttonVariants({ variant: "secondary", size: "md" }),
                children: cancelLabel
              }
            ),
            /* @__PURE__ */ jsx(
              Button,
              {
                type: "button",
                variant: destructive ? "destructive" : "primary",
                loading: isPending,
                onClick: handleConfirm,
                children: confirmLabel
              }
            )
          ] })
        ]
      }
    )
  ] });
}
function PromptDialog({
  open,
  onOpenChange,
  title,
  description,
  label,
  placeholder,
  initialValue = "",
  confirmLabel = "Save",
  cancelLabel = "Cancel",
  required = true,
  onConfirm
}) {
  const [value, setValue] = useState(initialValue);
  const [submitting, setSubmitting] = useState(false);
  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    if (required && !value.trim()) return;
    setSubmitting(true);
    try {
      await onConfirm(value.trim());
      onOpenChange(false);
    } finally {
      setSubmitting(false);
    }
  }
  return /* @__PURE__ */ jsxs(
    Dialog,
    {
      open,
      onOpenChange: (next) => {
        if (next) setValue(initialValue);
        if (!submitting) onOpenChange(next);
      },
      children: [
        /* @__PURE__ */ jsx(DialogBackdrop, {}),
        /* @__PURE__ */ jsx(DialogContent, { size: "sm", children: /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, children: [
          /* @__PURE__ */ jsxs(DialogHeader, { children: [
            /* @__PURE__ */ jsx(DialogTitle, { children: title }),
            description ? /* @__PURE__ */ jsx(DialogDescription, { children: description }) : null
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "ar-r-dialog__body", children: [
            label ? /* @__PURE__ */ jsx("label", { htmlFor: "ar-prompt-dialog-input", className: "ar-r-field-label", children: label }) : null,
            /* @__PURE__ */ jsx(
              Input,
              {
                id: "ar-prompt-dialog-input",
                value,
                onValueChange: setValue,
                onChange: (event) => setValue(event.target.value),
                placeholder,
                autoFocus: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxs(DialogFooter, { children: [
            /* @__PURE__ */ jsx(
              Button,
              {
                type: "button",
                variant: "secondary",
                disabled: submitting,
                onClick: () => onOpenChange(false),
                children: cancelLabel
              }
            ),
            /* @__PURE__ */ jsx(
              Button,
              {
                type: "submit",
                variant: "primary",
                loading: submitting,
                disabled: required && !value.trim(),
                children: confirmLabel
              }
            )
          ] })
        ] }) })
      ]
    }
  );
}
export {
  ConfirmDialog,
  PromptDialog
};
