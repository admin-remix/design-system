'use client';
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/radio-group.tsx
import {
  Radio as UiRadio,
  RadioGroup as UiRadioGroup,
  RadioIndicator
} from "@ui-sdk/react/radio";
import { jsx, jsxs } from "react/jsx-runtime";
function RadioGroup({
  orientation = "vertical",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiRadioGroup,
    {
      "data-slot": "radio-group",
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
function RadioGroupItem({ label, description, className, ...props }) {
  const control = /* @__PURE__ */ jsx(UiRadio, { "data-slot": "radio", className: cn("ar-r-radio", !label && className), ...props, children: /* @__PURE__ */ jsx(RadioIndicator, { className: "ar-r-radio__indicator" }) });
  if (!label && !description) return control;
  return /* @__PURE__ */ jsxs("label", { className: cn("ar-r-choice", props.disabled && "ar-r-choice--disabled", className), children: [
    control,
    /* @__PURE__ */ jsxs("span", { className: "ar-r-choice__text", children: [
      label ? /* @__PURE__ */ jsx("span", { className: "ar-r-choice__label", children: label }) : null,
      description ? /* @__PURE__ */ jsx("span", { className: "ar-r-choice__desc", children: description }) : null
    ] })
  ] });
}

export {
  RadioGroup,
  RadioGroupItem
};
