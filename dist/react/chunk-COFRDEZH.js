'use client';
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/switch.tsx
import { Switch as UiSwitch, SwitchThumb } from "@ui-sdk/react/switch";
import { jsx, jsxs } from "react/jsx-runtime";
function Switch({ label, description, className, children, ...props }) {
  const control = /* @__PURE__ */ jsx(UiSwitch, { "data-slot": "switch", className: cn("ar-r-switch", !label && className), ...props, children: children ?? /* @__PURE__ */ jsx(SwitchThumb, { className: "ar-r-switch__thumb" }) });
  if (!label && !description) return control;
  return /* @__PURE__ */ jsxs("label", { className: cn("ar-r-choice ar-r-choice--switch", props.disabled && "ar-r-choice--disabled", className), children: [
    control,
    /* @__PURE__ */ jsxs("span", { className: "ar-r-choice__text", children: [
      label ? /* @__PURE__ */ jsx("span", { className: "ar-r-choice__label", children: label }) : null,
      description ? /* @__PURE__ */ jsx("span", { className: "ar-r-choice__desc", children: description }) : null
    ] })
  ] });
}

export {
  SwitchThumb,
  Switch
};
