'use client';
import {
  CheckIcon,
  MinusIcon
} from "./chunk-4KKWBFWX.js";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/checkbox.tsx
import {
  Checkbox as UiCheckbox,
  CheckboxGroup as UiCheckboxGroup,
  CheckboxIndicator
} from "@ui-sdk/react/checkbox";
import { jsx, jsxs } from "react/jsx-runtime";
function Checkbox({ label, description, className, children, ...props }) {
  const control = /* @__PURE__ */ jsx(UiCheckbox, { "data-slot": "checkbox", className: cn("ar-r-checkbox", !label && className), ...props, children: children ?? /* @__PURE__ */ jsx(CheckboxIndicator, { className: "ar-r-checkbox__indicator", children: (state) => state.indeterminate ? /* @__PURE__ */ jsx(MinusIcon, { width: 12, height: 12, strokeWidth: 2.75 }) : /* @__PURE__ */ jsx(CheckIcon, { width: 12, height: 12, strokeWidth: 2.75 }) }) });
  if (!label && !description) return control;
  return /* @__PURE__ */ jsxs("label", { className: cn("ar-r-choice", props.disabled && "ar-r-choice--disabled", className), children: [
    control,
    /* @__PURE__ */ jsxs("span", { className: "ar-r-choice__text", children: [
      label ? /* @__PURE__ */ jsx("span", { className: "ar-r-choice__label", children: label }) : null,
      description ? /* @__PURE__ */ jsx("span", { className: "ar-r-choice__desc", children: description }) : null
    ] })
  ] });
}
function CheckboxGroup({
  orientation = "vertical",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiCheckboxGroup,
    {
      "data-slot": "checkbox-group",
      "data-orientation": orientation,
      className: cn(
        "ar-r-choice-group",
        orientation === "horizontal" && "ar-r-choice-group--horizontal",
        className
      ),
      ...props
    }
  );
}

export {
  CheckboxIndicator,
  Checkbox,
  CheckboxGroup
};
