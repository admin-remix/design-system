'use client';
"use client";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/popover.tsx
import {
  Popover as UiPopover,
  PopoverArrow as UiPopoverArrow,
  PopoverClose as UiPopoverClose,
  PopoverContent as UiPopoverContent,
  PopoverDescription as UiPopoverDescription,
  PopoverTitle as UiPopoverTitle,
  PopoverTrigger as UiPopoverTrigger
} from "@ui-sdk/react/popover";
import { jsx } from "react/jsx-runtime";
function Popover(props) {
  return /* @__PURE__ */ jsx(UiPopover, { ...props });
}
function PopoverTrigger(props) {
  return /* @__PURE__ */ jsx(UiPopoverTrigger, { "data-slot": "popover-trigger", ...props });
}
function PopoverContent({
  className,
  sideOffset = 6,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiPopoverContent,
    {
      "data-slot": "popover-content",
      sideOffset,
      className: cn("ar-r-popover-panel ar-r-popover-content", className),
      ...props
    }
  );
}
function PopoverTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiPopoverTitle, { "data-slot": "popover-title", className: cn("ar-r-popover__title", className), ...props });
}
function PopoverDescription({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiPopoverDescription,
    {
      "data-slot": "popover-description",
      className: cn("ar-r-popover__description", className),
      ...props
    }
  );
}
function PopoverClose(props) {
  return /* @__PURE__ */ jsx(UiPopoverClose, { "data-slot": "popover-close", ...props });
}
function PopoverArrow({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiPopoverArrow, { "data-slot": "popover-arrow", className: cn("ar-r-popover__arrow", className), ...props });
}
export {
  Popover,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger
};
