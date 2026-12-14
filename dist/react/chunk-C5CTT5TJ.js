'use client';
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/textarea.tsx
import { Textarea as UiTextarea } from "@ui-sdk/react/textarea";
import { jsx } from "react/jsx-runtime";
function Textarea({ invalid, className, ...props }) {
  return /* @__PURE__ */ jsx(
    UiTextarea,
    {
      "data-slot": "textarea",
      "aria-invalid": invalid || props["aria-invalid"] || void 0,
      className: cn("ar-r-textarea", invalid && "ar-r-input--invalid", className),
      ...props
    }
  );
}

export {
  Textarea
};
