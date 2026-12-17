'use client';
"use client";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/field.tsx
import {
  Field as UiField,
  FieldControl as UiFieldControl,
  FieldDescription as UiFieldDescription,
  FieldError as UiFieldError,
  FieldGroup as UiFieldGroup,
  FieldLabel as UiFieldLabel,
  FieldLegend as UiFieldLegend,
  FieldSet as UiFieldSet
} from "@ui-sdk/react/field";
import { jsx, jsxs } from "react/jsx-runtime";
function Field({ orientation = "vertical", className, ...props }) {
  return /* @__PURE__ */ jsx(
    UiField,
    {
      "data-slot": "field",
      "data-orientation": orientation,
      className: cn("ar-r-field", orientation === "horizontal" && "ar-r-field--horizontal", className),
      ...props
    }
  );
}
function FieldLabel({ required, className, children, ...props }) {
  return /* @__PURE__ */ jsxs(UiFieldLabel, { "data-slot": "field-label", className: cn("ar-r-field-label", className), ...props, children: [
    children,
    required ? /* @__PURE__ */ jsx("span", { className: "ar-r-field-required", "aria-hidden": "true", children: "*" }) : null
  ] });
}
function FieldDescription({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiFieldDescription,
    {
      "data-slot": "field-description",
      className: cn("ar-r-field-description", className),
      ...props
    }
  );
}
function FieldError({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiFieldError, { "data-slot": "field-error", className: cn("ar-r-field-error", className), ...props });
}
function FieldSet({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiFieldSet, { "data-slot": "field-set", className: cn("ar-r-field-set", className), ...props });
}
function FieldLegend({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiFieldLegend, { "data-slot": "field-legend", className: cn("ar-r-field-legend", className), ...props });
}
function FieldGroup({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiFieldGroup, { "data-slot": "field-group", className: cn("ar-r-field-group", className), ...props });
}
export {
  Field,
  UiFieldControl as FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet
};
