'use client';
import {
  CheckIcon,
  ChevronDownIcon
} from "./chunk-4KKWBFWX.js";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/select.tsx
import {
  Select as UiSelect,
  SelectContent as UiSelectContent,
  SelectEmpty as UiSelectEmpty,
  SelectGroup as UiSelectGroup,
  SelectGroupLabel as UiSelectGroupLabel,
  SelectItem as UiSelectItem,
  SelectItemIndicator as UiSelectItemIndicator,
  SelectLabel as UiSelectLabel,
  SelectSeparator as UiSelectSeparator,
  SelectTrigger as UiSelectTrigger,
  SelectValue as UiSelectValue
} from "@ui-sdk/react/select";
import { jsx, jsxs } from "react/jsx-runtime";
function SelectLabel({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiSelectLabel, { "data-slot": "select-label", className: cn("ar-r-field-label", className), ...props });
}
function SelectTrigger({
  size = "md",
  invalid,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs(
    UiSelectTrigger,
    {
      "data-slot": "select-trigger",
      "data-size": size,
      "aria-invalid": invalid || props["aria-invalid"] || void 0,
      className: cn(
        "ar-r-select-trigger",
        `ar-r-input--${size}`,
        invalid && "ar-r-input--invalid",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsx("span", { className: "ar-r-select-trigger__value", children: children ?? /* @__PURE__ */ jsx(SelectValue, {}) }),
        /* @__PURE__ */ jsx(ChevronDownIcon, { className: "ar-r-select-trigger__caret", width: 15, height: 15 })
      ]
    }
  );
}
function SelectValue({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiSelectValue, { "data-slot": "select-value", className: cn("ar-r-select-value", className), ...props });
}
function SelectContent({
  className,
  sideOffset = 6,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiSelectContent,
    {
      "data-slot": "select-content",
      sideOffset,
      className: cn("ar-r-popover-panel ar-r-select-content", className),
      ...props
    }
  );
}
function SelectItem({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs(UiSelectItem, { "data-slot": "select-item", className: cn("ar-r-list-item", className), ...props, children: [
    /* @__PURE__ */ jsx("span", { className: "ar-r-list-item__label", children }),
    /* @__PURE__ */ jsx(UiSelectItemIndicator, { className: "ar-r-list-item__check", children: /* @__PURE__ */ jsx(CheckIcon, { width: 14, height: 14 }) })
  ] });
}
function SelectGroup({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiSelectGroup, { "data-slot": "select-group", className: cn("ar-r-list-group", className), ...props });
}
function SelectGroupLabel({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiSelectGroupLabel,
    {
      "data-slot": "select-group-label",
      className: cn("ar-r-list-group-label", className),
      ...props
    }
  );
}
function SelectSeparator({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiSelectSeparator,
    {
      "data-slot": "select-separator",
      className: cn("ar-r-list-separator", className),
      ...props
    }
  );
}
function SelectEmpty({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiSelectEmpty, { "data-slot": "select-empty", className: cn("ar-r-list-empty", className), ...props });
}
function SimpleSelect({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Select an option\u2026",
  disabled,
  invalid,
  size = "md",
  name,
  id,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  className,
  emptyLabel = "No options available"
}) {
  return /* @__PURE__ */ jsxs(
    UiSelect,
    {
      value,
      defaultValue,
      onValueChange: (next) => {
        if (typeof next === "string") onValueChange?.(next);
      },
      placeholder,
      disabled,
      name,
      items: options,
      children: [
        /* @__PURE__ */ jsx(
          SelectTrigger,
          {
            id,
            size,
            invalid,
            "aria-label": ariaLabel,
            "aria-labelledby": ariaLabelledBy,
            className,
            children: /* @__PURE__ */ jsx(SelectValue, { placeholder })
          }
        ),
        /* @__PURE__ */ jsx(SelectContent, { children: options.length === 0 ? /* @__PURE__ */ jsx(SelectEmpty, { children: emptyLabel }) : options.map((opt) => /* @__PURE__ */ jsx(SelectItem, { value: opt.value, disabled: opt.disabled, children: opt.label }, opt.value)) })
      ]
    }
  );
}

export {
  UiSelect,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectGroupLabel,
  SelectSeparator,
  SelectEmpty,
  SimpleSelect
};
