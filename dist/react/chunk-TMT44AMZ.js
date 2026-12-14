'use client';
import {
  XIcon
} from "./chunk-4KKWBFWX.js";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/dialog.tsx
import {
  Dialog as UiDialog,
  DialogBackdrop as UiDialogBackdrop,
  DialogClose as UiDialogClose,
  DialogContent as UiDialogContent,
  DialogDescription as UiDialogDescription,
  DialogTitle as UiDialogTitle,
  DialogTrigger as UiDialogTrigger
} from "@ui-sdk/react/dialog";
import { jsx, jsxs } from "react/jsx-runtime";
function Dialog(props) {
  return /* @__PURE__ */ jsx(UiDialog, { ...props });
}
function DialogTrigger(props) {
  return /* @__PURE__ */ jsx(UiDialogTrigger, { "data-slot": "dialog-trigger", ...props });
}
function DialogBackdrop({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiDialogBackdrop, { "data-slot": "dialog-backdrop", className: cn("ar-r-backdrop", className), ...props });
}
function DialogContent({
  size = "md",
  showCloseButton = true,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs(
    UiDialogContent,
    {
      "data-slot": "dialog-content",
      "data-size": size,
      className: cn("ar-r-dialog", `ar-r-dialog--${size}`, className),
      ...props,
      children: [
        children,
        showCloseButton ? /* @__PURE__ */ jsx(UiDialogClose, { "aria-label": "Close dialog", className: "ar-r-dialog__close", children: /* @__PURE__ */ jsx(XIcon, { width: 16, height: 16 }) }) : null
      ]
    }
  );
}
function DialogHeader({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { "data-slot": "dialog-header", className: cn("ar-r-dialog__header", className), ...props });
}
function DialogBody({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { "data-slot": "dialog-body", className: cn("ar-r-dialog__body", className), ...props });
}
function DialogFooter({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { "data-slot": "dialog-footer", className: cn("ar-r-dialog__footer", className), ...props });
}
function DialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiDialogTitle, { "data-slot": "dialog-title", className: cn("ar-r-dialog__title", className), ...props });
}
function DialogDescription({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiDialogDescription,
    {
      "data-slot": "dialog-description",
      className: cn("ar-r-dialog__description", className),
      ...props
    }
  );
}
function DialogClose(props) {
  return /* @__PURE__ */ jsx(UiDialogClose, { "data-slot": "dialog-close", ...props });
}

export {
  Dialog,
  DialogTrigger,
  DialogBackdrop,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  DialogClose
};
