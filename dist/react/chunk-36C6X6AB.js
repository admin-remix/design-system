'use client';
import {
  XIcon
} from "./chunk-4KKWBFWX.js";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/input.tsx
import {
  Input as UiInput,
  InputClear as UiInputClear,
  InputGroup as UiInputGroup
} from "@ui-sdk/react/input";
import { jsx } from "react/jsx-runtime";
function Input({ size = "md", invalid, className, ...props }) {
  return /* @__PURE__ */ jsx(
    UiInput,
    {
      "data-slot": "input",
      "data-size": size,
      "aria-invalid": invalid || props["aria-invalid"] || void 0,
      className: cn("ar-r-input", `ar-r-input--${size}`, invalid && "ar-r-input--invalid", className),
      ...props
    }
  );
}
function InputGroup({ className, ...props }) {
  return /* @__PURE__ */ jsx(UiInputGroup, { "data-slot": "input-group", className: cn("ar-r-input-group", className), ...props });
}
function InputClear({
  className,
  children,
  "aria-label": ariaLabel = "Clear input",
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiInputClear,
    {
      "data-slot": "input-clear",
      "aria-label": ariaLabel,
      className: cn("ar-r-input-clear", className),
      ...props,
      children: children ?? /* @__PURE__ */ jsx(XIcon, { width: 14, height: 14 })
    }
  );
}

export {
  Input,
  InputGroup,
  InputClear
};
