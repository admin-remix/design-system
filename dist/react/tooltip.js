'use client';
"use client";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/tooltip.tsx
import {
  Tooltip as UiTooltip,
  TooltipArrow as UiTooltipArrow,
  TooltipContent as UiTooltipContent,
  TooltipShortcut as UiTooltipShortcut,
  TooltipTrigger as UiTooltipTrigger
} from "@ui-sdk/react/tooltip";
import { jsx } from "react/jsx-runtime";
function Tooltip(props) {
  return /* @__PURE__ */ jsx(UiTooltip, { ...props });
}
function TooltipTrigger(props) {
  return /* @__PURE__ */ jsx(UiTooltipTrigger, { "data-slot": "tooltip-trigger", ...props });
}
function TooltipContent({
  className,
  sideOffset = 6,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiTooltipContent,
    {
      "data-slot": "tooltip-content",
      sideOffset,
      className: cn("ar-r-tooltip", className),
      ...props
    }
  );
}
function TooltipArrow({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiTooltipArrow, { "data-slot": "tooltip-arrow", className: cn("ar-r-tooltip__arrow", className), ...props });
}
function TooltipShortcut({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiTooltipShortcut, { "data-slot": "tooltip-shortcut", className: cn("ar-r-tooltip__shortcut", className), ...props });
}
export {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger
};
