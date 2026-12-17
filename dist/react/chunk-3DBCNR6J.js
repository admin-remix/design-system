'use client';
import {
  XIcon
} from "./chunk-4KKWBFWX.js";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/sheet.tsx
import {
  Drawer as UiDrawer,
  DrawerBackdrop as UiDrawerBackdrop,
  DrawerClose as UiDrawerClose,
  DrawerContent as UiDrawerContent,
  DrawerDescription as UiDrawerDescription,
  DrawerTitle as UiDrawerTitle,
  DrawerTrigger as UiDrawerTrigger
} from "@ui-sdk/react/drawer";
import { jsx, jsxs } from "react/jsx-runtime";
function Sheet({ side = "right", ...props }) {
  return /* @__PURE__ */ jsx(UiDrawer, { side, ...props });
}
function SheetTrigger(props) {
  return /* @__PURE__ */ jsx(UiDrawerTrigger, { "data-slot": "sheet-trigger", ...props });
}
function SheetBackdrop({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiDrawerBackdrop, { "data-slot": "sheet-backdrop", className: cn("ar-r-backdrop", className), ...props });
}
function SheetContent({
  size = "md",
  showCloseButton = true,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs(
    UiDrawerContent,
    {
      "data-slot": "sheet-content",
      "data-size": size,
      className: cn("ar-r-sheet", `ar-r-sheet--${size}`, className),
      ...props,
      children: [
        children,
        showCloseButton ? /* @__PURE__ */ jsx(UiDrawerClose, { "aria-label": "Close panel", className: "ar-r-sheet__close", children: /* @__PURE__ */ jsx(XIcon, { width: 16, height: 16 }) }) : null
      ]
    }
  );
}
function SheetHeader({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { "data-slot": "sheet-header", className: cn("ar-r-sheet__header", className), ...props });
}
function SheetBody({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { "data-slot": "sheet-body", className: cn("ar-r-sheet__body", className), ...props });
}
function SheetFooter({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { "data-slot": "sheet-footer", className: cn("ar-r-sheet__footer", className), ...props });
}
function SheetTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiDrawerTitle, { "data-slot": "sheet-title", className: cn("ar-r-sheet__title", className), ...props });
}
function SheetDescription({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiDrawerDescription,
    {
      "data-slot": "sheet-description",
      className: cn("ar-r-sheet__description", className),
      ...props
    }
  );
}
function SheetClose(props) {
  return /* @__PURE__ */ jsx(UiDrawerClose, { "data-slot": "sheet-close", ...props });
}

export {
  Sheet,
  SheetTrigger,
  SheetBackdrop,
  SheetContent,
  SheetHeader,
  SheetBody,
  SheetFooter,
  SheetTitle,
  SheetDescription,
  SheetClose
};
