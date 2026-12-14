'use client';
import {
  CheckIcon,
  ChevronDownIcon,
  XIcon
} from "./chunk-4KKWBFWX.js";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/combobox.tsx
import {
  Combobox as UiCombobox,
  ComboboxClear as UiComboboxClear,
  ComboboxContent as UiComboboxContent,
  ComboboxEmpty as UiComboboxEmpty,
  ComboboxGroup as UiComboboxGroup,
  ComboboxGroupLabel as UiComboboxGroupLabel,
  ComboboxInput as UiComboboxInput,
  ComboboxItem as UiComboboxItem,
  ComboboxItemIndicator as UiComboboxItemIndicator,
  ComboboxLabel as UiComboboxLabel,
  ComboboxList as UiComboboxList,
  ComboboxStatus as UiComboboxStatus,
  ComboboxTrigger as UiComboboxTrigger
} from "@ui-sdk/react/combobox";
import { jsx, jsxs } from "react/jsx-runtime";
function ComboboxLabel({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiComboboxLabel, { "data-slot": "combobox-label", className: cn("ar-r-field-label", className), ...props });
}
function ComboboxControl({ children, className, invalid }) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      "data-slot": "combobox-control",
      className: cn("ar-r-combobox-control", invalid && "ar-r-input--invalid", className),
      children
    }
  );
}
function ComboboxInput({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiComboboxInput, { "data-slot": "combobox-input", className: cn("ar-r-combobox-input", className), ...props });
}
function ComboboxTrigger({
  className,
  children,
  "aria-label": ariaLabel = "Toggle options",
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiComboboxTrigger,
    {
      "data-slot": "combobox-trigger",
      "aria-label": ariaLabel,
      className: cn("ar-r-combobox-trigger", className),
      ...props,
      children: children ?? /* @__PURE__ */ jsx(ChevronDownIcon, { width: 15, height: 15 })
    }
  );
}
function ComboboxClear({
  className,
  children,
  "aria-label": ariaLabel = "Clear selection",
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiComboboxClear,
    {
      "data-slot": "combobox-clear",
      "aria-label": ariaLabel,
      className: cn("ar-r-combobox-clear", className),
      ...props,
      children: children ?? /* @__PURE__ */ jsx(XIcon, { width: 14, height: 14 })
    }
  );
}
function ComboboxContent({
  className,
  sideOffset = 6,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiComboboxContent,
    {
      "data-slot": "combobox-content",
      sideOffset,
      className: cn("ar-r-popover-panel ar-r-select-content", className),
      ...props
    }
  );
}
function ComboboxList({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiComboboxList, { "data-slot": "combobox-list", className: cn("ar-r-combobox-list", className), ...props });
}
function ComboboxItem({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs(UiComboboxItem, { "data-slot": "combobox-item", className: cn("ar-r-list-item", className), ...props, children: [
    /* @__PURE__ */ jsx("span", { className: "ar-r-list-item__label", children }),
    /* @__PURE__ */ jsx(UiComboboxItemIndicator, { className: "ar-r-list-item__check", children: /* @__PURE__ */ jsx(CheckIcon, { width: 14, height: 14 }) })
  ] });
}
function ComboboxEmpty({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiComboboxEmpty, { "data-slot": "combobox-empty", className: cn("ar-r-list-empty", className), ...props });
}
function ComboboxStatus({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiComboboxStatus, { "data-slot": "combobox-status", className: cn("ar-r-list-status", className), ...props });
}
function ComboboxGroup({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiComboboxGroup, { "data-slot": "combobox-group", className: cn("ar-r-list-group", className), ...props });
}
function ComboboxGroupLabel({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiComboboxGroupLabel,
    {
      "data-slot": "combobox-group-label",
      className: cn("ar-r-list-group-label", className),
      ...props
    }
  );
}

export {
  UiCombobox,
  ComboboxLabel,
  ComboboxControl,
  ComboboxInput,
  ComboboxTrigger,
  ComboboxClear,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
  ComboboxStatus,
  ComboboxGroup,
  ComboboxGroupLabel
};
