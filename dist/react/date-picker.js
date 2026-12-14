'use client';
"use client";
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XIcon
} from "./chunk-4KKWBFWX.js";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/date-picker.tsx
import {
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  DatePicker as UiDatePicker,
  DatePickerClear as UiDatePickerClear,
  DatePickerContent as UiDatePickerContent,
  DatePickerHint as UiDatePickerHint,
  DatePickerInput as UiDatePickerInput,
  DatePickerTrigger as UiDatePickerTrigger
} from "@ui-sdk/react/date-picker";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
function DatePicker({ className, ...props }) {
  return /* @__PURE__ */ jsx(UiDatePicker, { "data-slot": "date-picker", className: cn("ar-r-date-picker", className), ...props });
}
function DatePickerInput({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiDatePickerInput,
    {
      "data-slot": "date-picker-input",
      className: cn("ar-r-date-picker__input", className),
      ...props
    }
  );
}
function DatePickerTrigger({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiDatePickerTrigger,
    {
      "data-slot": "date-picker-trigger",
      className: cn("ar-r-date-picker__trigger", className),
      ...props,
      children: children ?? /* @__PURE__ */ jsx(CalendarIcon, { width: 15, height: 15 })
    }
  );
}
function DatePickerClear({
  className,
  children,
  "aria-label": ariaLabel = "Clear date",
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiDatePickerClear,
    {
      "data-slot": "date-picker-clear",
      "aria-label": ariaLabel,
      className: cn("ar-r-combobox-clear", className),
      ...props,
      children: children ?? /* @__PURE__ */ jsx(XIcon, { width: 14, height: 14 })
    }
  );
}
function DatePickerHint({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiDatePickerHint,
    {
      "data-slot": "date-picker-hint",
      className: cn("ar-r-field-description", className),
      ...props
    }
  );
}
function DatePickerContent({
  className,
  sideOffset = 6,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiDatePickerContent,
    {
      "data-slot": "date-picker-content",
      sideOffset,
      className: cn("ar-r-popover-panel ar-r-calendar", className),
      ...props,
      children: children ?? /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsxs("div", { className: "ar-r-calendar__header", children: [
          /* @__PURE__ */ jsx(CalendarPrevious, { className: "ar-r-calendar__nav", "aria-label": "Previous month", children: /* @__PURE__ */ jsx(ChevronLeftIcon, { width: 15, height: 15 }) }),
          /* @__PURE__ */ jsx(CalendarHeading, { className: "ar-r-calendar__heading" }),
          /* @__PURE__ */ jsx(CalendarNext, { className: "ar-r-calendar__nav", "aria-label": "Next month", children: /* @__PURE__ */ jsx(ChevronRightIcon, { width: 15, height: 15 }) })
        ] }),
        /* @__PURE__ */ jsxs(CalendarGrid, { className: "ar-r-calendar__grid", children: [
          /* @__PURE__ */ jsx(CalendarWeekdays, { className: "ar-r-calendar__weekdays", children: (index) => /* @__PURE__ */ jsx(CalendarWeekday, { index, className: "ar-r-calendar__weekday" }) }),
          /* @__PURE__ */ jsx(CalendarWeeks, { className: "ar-r-calendar__weeks", children: (cell) => /* @__PURE__ */ jsx(CalendarDay, { value: cell.date, className: "ar-r-calendar__day" }) })
        ] })
      ] })
    }
  );
}
function DateField({
  value,
  defaultValue,
  onValueChange,
  min,
  max,
  disabled,
  readOnly,
  required,
  invalid,
  name,
  id,
  placeholder,
  showHint = false,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  className
}) {
  return /* @__PURE__ */ jsxs(
    DatePicker,
    {
      value: value === void 0 ? void 0 : value,
      defaultValue,
      onValueChange: (next) => {
        if (typeof next === "string" || next === null) {
          onValueChange?.(next);
        }
      },
      min,
      max,
      disabled,
      readOnly,
      required,
      name,
      className,
      children: [
        /* @__PURE__ */ jsxs("div", { className: cn("ar-r-date-picker__control", invalid && "ar-r-input--invalid"), children: [
          /* @__PURE__ */ jsx(
            DatePickerInput,
            {
              id,
              placeholder,
              "aria-label": ariaLabel,
              "aria-labelledby": ariaLabelledBy,
              "aria-invalid": invalid || void 0
            }
          ),
          /* @__PURE__ */ jsx(DatePickerTrigger, {})
        ] }),
        showHint ? /* @__PURE__ */ jsx(DatePickerHint, {}) : null,
        /* @__PURE__ */ jsx(DatePickerContent, {})
      ]
    }
  );
}
export {
  DateField,
  DatePicker,
  DatePickerClear,
  DatePickerContent,
  DatePickerHint,
  DatePickerInput,
  DatePickerTrigger
};
