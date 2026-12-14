'use client';
import {
  RadioGroup,
  RadioGroupItem
} from "./chunk-ZLI4PWYG.js";
import {
  Button,
  IconButton
} from "./chunk-6UOESDLT.js";
import {
  Input
} from "./chunk-36C6X6AB.js";
import {
  Textarea
} from "./chunk-C5CTT5TJ.js";
import {
  SimpleSelect
} from "./chunk-TJHQCOM2.js";
import {
  ComboboxClear,
  ComboboxContent,
  ComboboxControl,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxStatus,
  ComboboxTrigger,
  UiCombobox
} from "./chunk-4PXHXFK3.js";
import {
  Checkbox
} from "./chunk-JVAK5I26.js";
import {
  AlertCircleIcon,
  CalendarIcon,
  LoaderIcon,
  XIcon
} from "./chunk-4KKWBFWX.js";
import {
  Switch
} from "./chunk-X32QELIV.js";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/schema-form/SchemaForm.tsx
import { useCallback, useEffect as useEffect2, useMemo, useRef, useState as useState2 } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

// react/components/schema-form/CustomValuesField.tsx
import { useEffect, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
function mapToRows(map) {
  if (!map || typeof map !== "object") return [];
  return Object.entries(map).map(([key, val], idx) => {
    if (val && typeof val === "object" && "file" in val) {
      return {
        id: `row-${idx}-${key}`,
        key,
        mode: "choosefile",
        value: val.file || ""
      };
    }
    return {
      id: `row-${idx}-${key}`,
      key,
      mode: "text",
      value: typeof val === "string" ? val : ""
    };
  });
}
function rowsToMap(rows) {
  const result = {};
  for (const row of rows) {
    const cleanKey = row.key.trim();
    if (!cleanKey) continue;
    result[cleanKey] = row.mode === "choosefile" ? { file: row.value } : row.value;
  }
  return result;
}
function CustomValuesField({
  value,
  onChange,
  documentsEnabled = false,
  canReadUploads = false,
  canCreateUploads = false,
  availableFiles = [],
  disabled = false
}) {
  const [rows, setRows] = useState(() => mapToRows(value));
  useEffect(() => {
    const currentSerialized = JSON.stringify(rowsToMap(rows));
    const incomingSerialized = JSON.stringify(value || {});
    if (currentSerialized !== incomingSerialized) {
      setRows(mapToRows(value));
    }
  }, [value]);
  const allowFileChoose = documentsEnabled && canReadUploads;
  const allowFileUpload = documentsEnabled && canCreateUploads;
  const showModePicker = allowFileChoose || allowFileUpload;
  const updateRows = (nextRows) => {
    setRows(nextRows);
    onChange(rowsToMap(nextRows));
  };
  const addRow = () => {
    updateRows([
      ...rows,
      {
        id: `row-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        key: "",
        mode: "text",
        value: ""
      }
    ]);
  };
  return /* @__PURE__ */ jsxs("div", { "data-slot": "custom-values-field", className: "ar-r-keyval", children: [
    rows.length === 0 ? /* @__PURE__ */ jsx("p", { className: "ar-r-keyval__empty", children: "No custom values added yet." }) : /* @__PURE__ */ jsx("div", { className: "ar-r-keyval__rows", children: rows.map((row, idx) => /* @__PURE__ */ jsxs(
      "div",
      {
        className: "ar-r-keyval__row",
        "data-has-mode": showModePicker ? "" : void 0,
        children: [
          /* @__PURE__ */ jsx(
            Input,
            {
              placeholder: "Field name",
              "aria-label": `Custom field name ${idx + 1}`,
              value: row.key,
              disabled,
              onValueChange: (nextKey) => {
                const next = [...rows];
                next[idx] = { ...row, key: nextKey };
                updateRows(next);
              }
            }
          ),
          showModePicker ? /* @__PURE__ */ jsx(
            SimpleSelect,
            {
              "aria-label": `Custom field type ${idx + 1}`,
              value: row.mode,
              disabled,
              options: [
                { value: "text", label: "Text" },
                ...allowFileChoose ? [{ value: "choosefile", label: "Document" }] : []
              ],
              onValueChange: (nextMode) => {
                const next = [...rows];
                next[idx] = {
                  ...row,
                  mode: nextMode === "choosefile" ? "choosefile" : "text",
                  value: ""
                };
                updateRows(next);
              }
            }
          ) : null,
          row.mode === "choosefile" && allowFileChoose ? /* @__PURE__ */ jsx(
            SimpleSelect,
            {
              "aria-label": `Custom field document ${idx + 1}`,
              value: row.value,
              disabled,
              placeholder: "Select document\u2026",
              options: availableFiles.map((file) => ({ value: file.name, label: file.name })),
              onValueChange: (nextFile) => {
                const next = [...rows];
                next[idx] = { ...row, value: nextFile };
                updateRows(next);
              }
            }
          ) : /* @__PURE__ */ jsx(
            Input,
            {
              placeholder: "Value",
              "aria-label": `Custom field value ${idx + 1}`,
              value: row.value,
              disabled,
              onValueChange: (nextVal) => {
                const next = [...rows];
                next[idx] = { ...row, value: nextVal };
                updateRows(next);
              }
            }
          ),
          /* @__PURE__ */ jsx(
            IconButton,
            {
              type: "button",
              variant: "ghost",
              size: "sm",
              disabled,
              "aria-label": `Remove custom field ${idx + 1}`,
              className: "ar-r-keyval__remove",
              onClick: () => updateRows(rows.filter((r) => r.id !== row.id)),
              icon: /* @__PURE__ */ jsx(XIcon, { width: 15, height: 15 })
            }
          )
        ]
      },
      row.id
    )) }),
    /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(Button, { type: "button", size: "sm", variant: "secondary", disabled, onClick: addRow, children: "+ Add Custom Value" }) })
  ] });
}

// react/components/schema-form/date-utils.ts
function makeDate(input) {
  if (input instanceof Date) return new Date(input.getTime());
  const trimmed = String(input).trim();
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const month = Number(isoMatch[2]) - 1;
    const day = Number(isoMatch[3]);
    return new Date(year, month, day);
  }
  return new Date(trimmed);
}
function formatYmd(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function toDateInputValue(input) {
  if (!input) return "";
  if (typeof input === "string" && /^\d{4}-\d{2}-\d{2}$/.test(input.trim())) {
    return input.trim();
  }
  const date = makeDate(input);
  if (Number.isNaN(date.getTime())) return "";
  return formatYmd(date);
}
function firstCharUpperName(key) {
  const spaced = key.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").trim();
  if (!spaced) return key;
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}
function fixPermissionModelName(modelName) {
  const clean = modelName.trim();
  if (!clean) return clean;
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}
function defaultFormatError(err) {
  if (!err) return "An unexpected error occurred.";
  if (typeof err === "string") return err;
  if (typeof err === "object") {
    const record = err;
    if (Array.isArray(record.graphQLErrors) && record.graphQLErrors.length > 0) {
      const first = record.graphQLErrors[0];
      if (typeof first?.message === "string" && first.message) return first.message;
    }
    if (typeof record.message === "string" && record.message) return record.message;
  }
  return "An unexpected error occurred.";
}

// react/components/schema-form/zod-builder.ts
import { z } from "zod";
function resolveFieldLabel(key, field) {
  return field.item || firstCharUpperName(key);
}
function mergeFieldOverrides(baseFields, overrides) {
  if (!overrides) return baseFields;
  const merged = {};
  for (const [key, def] of Object.entries(baseFields)) {
    merged[key] = overrides[key] ? { ...def, ...overrides[key] } : { ...def };
  }
  return merged;
}
function filterEligibleFunds(funds, purchaseDate, purchaseCost) {
  const cost = Number(purchaseCost);
  if (!purchaseDate || Number.isNaN(cost) || cost <= 0) {
    return [];
  }
  const pDate = makeDate(purchaseDate).getTime();
  return funds.filter((fund) => {
    const amount = Number(fund.amount ?? 0);
    if (amount < cost) return false;
    if (fund.startDate && makeDate(fund.startDate).getTime() > pDate) {
      return false;
    }
    if (fund.endDate && makeDate(fund.endDate).getTime() < pDate) {
      return false;
    }
    return true;
  });
}
function buildDefaultValues(fields, initialValues) {
  const defaults = {};
  for (const [key, def] of Object.entries(fields)) {
    const incoming = initialValues?.[key];
    if (incoming !== void 0 && incoming !== null) {
      if (def.formType === "checkbox" || def.formType === "switch") {
        defaults[key] = Boolean(incoming);
      } else if (def.formType === "datepicker") {
        defaults[key] = toDateInputValue(incoming);
      } else if (def.formType === "keyval") {
        defaults[key] = typeof incoming === "object" ? { ...incoming } : {};
      } else {
        defaults[key] = String(incoming);
      }
      continue;
    }
    if (def.formType === "checkbox" || def.formType === "switch") {
      defaults[key] = typeof def.defaultValue === "boolean" ? def.defaultValue : false;
    } else if (def.formType === "keyval") {
      defaults[key] = {};
    } else if (def.defaultValue !== void 0 && def.defaultValue !== null) {
      defaults[key] = String(def.defaultValue);
    } else {
      defaults[key] = "";
    }
  }
  return defaults;
}
function buildClearedValues(fields) {
  const cleared = {};
  for (const [key, def] of Object.entries(fields)) {
    if (def.formType === "checkbox" || def.formType === "switch") {
      cleared[key] = false;
    } else if (def.formType === "keyval") {
      cleared[key] = {};
    } else {
      cleared[key] = "";
    }
  }
  return cleared;
}
function getMissingRequiredPermissions(fields, permissions) {
  if (!permissions) return [];
  const missing = [];
  for (const def of Object.values(fields)) {
    if (def.explicitPermission && !permissions.canDo(def.explicitPermission)) {
      missing.push(def.explicitPermission);
    }
    if (def.modelName && !def.optionalPermission) {
      const perm = `read${fixPermissionModelName(def.modelName)}s`;
      if (!permissions.canDo(perm)) {
        missing.push(perm);
      }
    }
  }
  return Array.from(new Set(missing));
}
function buildZodSchema(fields, visibleKeys) {
  const shape = {};
  for (const [key, def] of Object.entries(fields)) {
    if (visibleKeys && !visibleKeys.has(key)) {
      shape[key] = z.any().optional();
      continue;
    }
    const label = resolveFieldLabel(key, def);
    switch (def.formType) {
      case "checkbox":
      case "switch": {
        shape[key] = z.boolean().default(false);
        break;
      }
      case "keyval": {
        shape[key] = z.record(z.any()).optional().default({});
        break;
      }
      case "number": {
        shape[key] = z.union([z.string(), z.number(), z.null(), z.undefined()]).superRefine((val, ctx) => {
          const raw = val === null || val === void 0 ? "" : String(val).trim();
          if (!raw) {
            if (def.required) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: `${label} is required`
              });
            }
            return;
          }
          const parsed = Number(raw);
          if (Number.isNaN(parsed)) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: `${label} must be a valid number`
            });
            return;
          }
          if (!def.decimal && !Number.isInteger(parsed)) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: `${label} must be a whole number`
            });
          }
          if (def.min !== void 0 && parsed < def.min) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: `${label} must be at least ${def.min}`
            });
          }
          if (def.max !== void 0 && parsed > def.max) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: `${label} must be at most ${def.max}`
            });
          }
        });
        break;
      }
      case "datepicker": {
        shape[key] = z.union([z.string(), z.null(), z.undefined()]).superRefine((val, ctx) => {
          const raw = (val || "").trim();
          if (!raw) {
            if (def.required) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: `${label} is required`
              });
            }
            return;
          }
          const dateMs = makeDate(raw).getTime();
          if (Number.isNaN(dateMs)) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: `${label} must be a valid date`
            });
            return;
          }
          if (def.minDate && dateMs < makeDate(def.minDate).getTime()) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: `${label} cannot be earlier than ${def.minDate}`
            });
          }
          if (def.maxDate && dateMs > makeDate(def.maxDate).getTime()) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: `${label} cannot be later than ${def.maxDate}`
            });
          }
        });
        break;
      }
      default: {
        shape[key] = z.union([z.string(), z.number(), z.null(), z.undefined()]).superRefine((val, ctx) => {
          const raw = val === null || val === void 0 ? "" : String(val).trim();
          if (!raw) {
            if (def.required) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: `${label} is required`
              });
            }
            return;
          }
          if (def.minLength !== void 0 && raw.length < def.minLength) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: `${label} must be at least ${def.minLength} characters`
            });
          }
          if (def.maxLength !== void 0 && raw.length > def.maxLength) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: `${label} must be at most ${def.maxLength} characters`
            });
          }
          if (def.isEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: `${label} must be a valid email address`
            });
          }
          if (def.pattern) {
            const regex = new RegExp(def.pattern);
            if (!regex.test(raw)) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: def.patternMessage || `${label} does not match required format`
              });
            }
          }
        });
        break;
      }
    }
  }
  return z.object(shape).superRefine((values, ctx) => {
    for (const [key, def] of Object.entries(fields)) {
      if (visibleKeys && !visibleKeys.has(key)) continue;
      if (def.formType !== "datepicker") continue;
      const raw = String(values[key] || "").trim();
      if (!raw) continue;
      const currentMs = makeDate(raw).getTime();
      const label = resolveFieldLabel(key, def);
      if (def.minDateField) {
        const minRaw = String(values[def.minDateField] || "").trim();
        if (minRaw && currentMs < makeDate(minRaw).getTime()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: [key],
            message: `${label} cannot be before ${resolveFieldLabel(
              def.minDateField,
              fields[def.minDateField] || { formType: "datepicker" }
            )}`
          });
        }
      }
      if (def.maxDateField) {
        const maxRaw = String(values[def.maxDateField] || "").trim();
        if (maxRaw && currentMs > makeDate(maxRaw).getTime()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: [key],
            message: `${label} cannot be after ${resolveFieldLabel(
              def.maxDateField,
              fields[def.maxDateField] || { formType: "datepicker" }
            )}`
          });
        }
      }
    }
  });
}
function coerceFormOutput(fields, values, permissions) {
  const output = {};
  for (const [key, def] of Object.entries(fields)) {
    if (def.optionalPermission && def.modelName && permissions) {
      const perm = `read${fixPermissionModelName(def.modelName)}s`;
      if (!permissions.canDo(perm)) {
        continue;
      }
    }
    const raw = values[key];
    switch (def.formType) {
      case "checkbox":
      case "switch": {
        output[key] = Boolean(raw);
        break;
      }
      case "number": {
        const str = raw === null || raw === void 0 ? "" : String(raw).trim();
        if (!str) {
          output[key] = null;
        } else {
          output[key] = def.decimal ? parseFloat(str) : parseInt(str, 10);
        }
        break;
      }
      case "select":
      case "select_basic":
      case "combobox":
      case "radio": {
        const str = raw === null || raw === void 0 ? "" : String(raw).trim();
        if (!str) {
          output[key] = null;
        } else if (def.noParse) {
          output[key] = str;
        } else {
          const parsed = Number(str);
          output[key] = Number.isNaN(parsed) ? str : parsed;
        }
        break;
      }
      case "datepicker": {
        const str = raw === null || raw === void 0 ? "" : String(raw).trim();
        output[key] = str || null;
        break;
      }
      case "keyval": {
        output[key] = raw && typeof raw === "object" ? raw : {};
        break;
      }
      default: {
        const str = raw === null || raw === void 0 ? "" : String(raw).trim();
        output[key] = str || null;
        break;
      }
    }
  }
  return output;
}

// react/components/schema-form/SchemaForm.tsx
import { Fragment, jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function renderBuiltInField(props) {
  const {
    fieldKey,
    id,
    label,
    def,
    value,
    onChange,
    onBlur,
    error,
    disabled,
    options,
    optionsLoading,
    optionsError,
    onSearchOptions,
    canCreateDependency,
    onCreateDependency,
    documentsEnabled,
    canReadUploads,
    canCreateUploads,
    availableFiles
  } = props;
  const builtInType = def.formType;
  switch (builtInType) {
    case "input":
      return /* @__PURE__ */ jsx2(
        Input,
        {
          id,
          name: fieldKey,
          type: def.isPassword ? "password" : def.isEmail ? "email" : "text",
          placeholder: def.placeholder,
          disabled,
          invalid: Boolean(error),
          value: String(value ?? ""),
          onValueChange: (next) => onChange(next),
          onBlur: () => {
            if (typeof value === "string") onChange(value.trim());
            onBlur();
          }
        }
      );
    case "textarea":
      return /* @__PURE__ */ jsx2(
        Textarea,
        {
          id,
          name: fieldKey,
          placeholder: def.placeholder,
          disabled,
          invalid: Boolean(error),
          value: String(value ?? ""),
          onValueChange: (next) => onChange(next),
          onBlur
        }
      );
    case "number":
      return /* @__PURE__ */ jsx2(
        Input,
        {
          id,
          name: fieldKey,
          type: "number",
          step: def.decimal ? "0.01" : "1",
          min: def.min,
          max: def.max,
          placeholder: def.placeholder,
          disabled,
          invalid: Boolean(error),
          value: String(value ?? ""),
          onValueChange: (next) => onChange(next),
          onBlur
        }
      );
    case "checkbox":
      return /* @__PURE__ */ jsx2(
        Checkbox,
        {
          id,
          name: fieldKey,
          checked: Boolean(value),
          disabled,
          label,
          description: def.subTitle,
          onCheckedChange: (checked) => onChange(checked === true)
        }
      );
    case "switch":
      return /* @__PURE__ */ jsx2(
        Switch,
        {
          id,
          name: fieldKey,
          checked: Boolean(value),
          disabled,
          label,
          description: def.subTitle,
          onCheckedChange: (checked) => onChange(checked === true)
        }
      );
    case "datepicker":
      return /* @__PURE__ */ jsxs2("div", { className: "ar-r-schema-form__inline-row", children: [
        /* @__PURE__ */ jsx2(
          Input,
          {
            id,
            name: fieldKey,
            type: "date",
            min: def.minDate,
            max: def.maxDate,
            disabled,
            invalid: Boolean(error),
            value: String(value ?? ""),
            onValueChange: (next) => onChange(next),
            onBlur
          }
        ),
        /* @__PURE__ */ jsxs2(
          Button,
          {
            type: "button",
            size: "sm",
            variant: "secondary",
            disabled,
            onClick: () => onChange(formatYmd(/* @__PURE__ */ new Date())),
            title: `Set ${label} to today`,
            children: [
              /* @__PURE__ */ jsx2(CalendarIcon, { width: 14, height: 14 }),
              /* @__PURE__ */ jsx2("span", { children: "Today" })
            ]
          }
        )
      ] });
    case "select":
    case "select_basic": {
      const showCreate = canCreateDependency && Boolean(onCreateDependency) && Boolean(def.createRoute);
      const placeholder = optionsLoading ? "Loading options\u2026" : options.length === 0 ? `No ${label.toLowerCase()} available` : `Select ${label}\u2026`;
      return /* @__PURE__ */ jsxs2("div", { className: "ar-r-schema-form__inline-row", children: [
        /* @__PURE__ */ jsxs2("div", { className: "ar-r-schema-form__grow", children: [
          /* @__PURE__ */ jsx2(
            SimpleSelect,
            {
              id,
              name: fieldKey,
              value: String(value ?? ""),
              disabled: disabled || optionsLoading,
              invalid: Boolean(error),
              placeholder,
              options,
              onValueChange: (next) => onChange(next),
              "aria-label": label
            }
          ),
          optionsError ? /* @__PURE__ */ jsx2("p", { className: "ar-r-field-error", children: optionsError }) : null
        ] }),
        showCreate && def.createRoute ? /* @__PURE__ */ jsx2(
          Button,
          {
            type: "button",
            size: "sm",
            variant: "secondary",
            disabled,
            onClick: () => onCreateDependency?.(def.createRoute),
            children: options.length === 0 ? `Create ${label}` : "+ New"
          }
        ) : null
      ] });
    }
    case "combobox": {
      const currentVal = String(value ?? "");
      return /* @__PURE__ */ jsxs2("div", { className: "ar-r-schema-form__grow", children: [
        /* @__PURE__ */ jsxs2(
          UiCombobox,
          {
            value: currentVal || null,
            items: options,
            disabled,
            onValueChange: (next) => onChange(typeof next === "string" ? next : ""),
            onQueryChange: (query) => onSearchOptions?.(query),
            children: [
              /* @__PURE__ */ jsxs2(ComboboxControl, { invalid: Boolean(error), children: [
                /* @__PURE__ */ jsx2(
                  ComboboxInput,
                  {
                    id,
                    name: fieldKey,
                    placeholder: def.placeholder ?? `Search ${label.toLowerCase()}\u2026`,
                    "aria-label": label
                  }
                ),
                optionsLoading ? /* @__PURE__ */ jsx2(LoaderIcon, { className: "ar-r-spin ar-r-combobox-loader", width: 14, height: 14 }) : null,
                /* @__PURE__ */ jsx2(ComboboxClear, {}),
                /* @__PURE__ */ jsx2(ComboboxTrigger, {})
              ] }),
              /* @__PURE__ */ jsx2(ComboboxContent, { children: optionsLoading ? /* @__PURE__ */ jsx2(ComboboxStatus, { children: "Loading options\u2026" }) : /* @__PURE__ */ jsxs2(Fragment, { children: [
                /* @__PURE__ */ jsxs2(ComboboxEmpty, { children: [
                  "No matching ",
                  label.toLowerCase(),
                  " found."
                ] }),
                /* @__PURE__ */ jsx2(ComboboxList, { children: options.map((opt) => /* @__PURE__ */ jsx2(
                  ComboboxItem,
                  {
                    value: opt.value,
                    label: opt.label,
                    disabled: opt.disabled,
                    children: opt.label
                  },
                  opt.value
                )) })
              ] }) })
            ]
          }
        ),
        optionsError ? /* @__PURE__ */ jsx2("p", { className: "ar-r-field-error", children: optionsError }) : null
      ] });
    }
    case "radio":
      return /* @__PURE__ */ jsx2(
        RadioGroup,
        {
          orientation: "horizontal",
          value: String(value ?? ""),
          disabled,
          "aria-label": label,
          onValueChange: (next) => onChange(next),
          children: options.map((opt) => /* @__PURE__ */ jsx2(
            RadioGroupItem,
            {
              value: opt.value,
              disabled: opt.disabled,
              label: opt.label
            },
            opt.value
          ))
        }
      );
    case "keyval":
      return /* @__PURE__ */ jsx2(
        CustomValuesField,
        {
          value: value || {},
          onChange: (next) => onChange(next),
          documentsEnabled,
          canReadUploads,
          canCreateUploads,
          availableFiles,
          disabled
        }
      );
    default: {
      const exhaustive = builtInType;
      throw new Error(`Unhandled formType: ${String(exhaustive)}`);
    }
  }
}
var defaultFieldRegistry = {
  input: renderBuiltInField,
  textarea: renderBuiltInField,
  number: renderBuiltInField,
  checkbox: renderBuiltInField,
  switch: renderBuiltInField,
  datepicker: renderBuiltInField,
  select: renderBuiltInField,
  select_basic: renderBuiltInField,
  combobox: renderBuiltInField,
  radio: renderBuiltInField,
  keyval: renderBuiltInField
};
function SchemaForm({
  fields: rawFields,
  fieldOverrides,
  fieldRegistry,
  initialValues,
  mode = "create",
  layout = "grid",
  columns = 2,
  submitLabel,
  cancelLabel = "Cancel",
  showClear,
  permissions,
  enabledModels,
  dependencies,
  availableFiles = [],
  formatError = defaultFormatError,
  onSubmit,
  onCancel,
  onCreateDependency,
  className
}) {
  const fields = useMemo(
    () => mergeFieldOverrides(rawFields, fieldOverrides),
    [rawFields, fieldOverrides]
  );
  const registry = useMemo(
    () => ({ ...defaultFieldRegistry, ...fieldRegistry }),
    [fieldRegistry]
  );
  const missingPermissions = useMemo(
    () => getMissingRequiredPermissions(fields, permissions),
    [fields, permissions]
  );
  const [submitError, setSubmitError] = useState2(null);
  const [isSubmitting, setIsSubmitting] = useState2(false);
  const submittingRef = useRef(false);
  const [asyncOptions, setAsyncOptions] = useState2({});
  const [asyncLoading, setAsyncLoading] = useState2({});
  const [asyncErrors, setAsyncErrors] = useState2({});
  const asyncSeqRef = useRef({});
  const loadFieldOptions = useCallback(
    async (key, loader, query) => {
      const seq = (asyncSeqRef.current[key] ?? 0) + 1;
      asyncSeqRef.current[key] = seq;
      setAsyncLoading((prev) => ({ ...prev, [key]: true }));
      setAsyncErrors((prev) => ({ ...prev, [key]: null }));
      try {
        const result = await loader(query);
        if (asyncSeqRef.current[key] !== seq) return;
        setAsyncOptions((prev) => ({ ...prev, [key]: result }));
      } catch (err) {
        if (asyncSeqRef.current[key] !== seq) return;
        setAsyncErrors((prev) => ({ ...prev, [key]: formatError(err) }));
      } finally {
        if (asyncSeqRef.current[key] === seq) {
          setAsyncLoading((prev) => ({ ...prev, [key]: false }));
        }
      }
    },
    [formatError]
  );
  useEffect2(() => {
    for (const [key, def] of Object.entries(fields)) {
      if (def.loadOptions) {
        void loadFieldOptions(key, def.loadOptions, "");
      }
    }
  }, [fields, loadFieldOptions]);
  const defaultValues = useMemo(
    () => buildDefaultValues(fields, initialValues),
    [fields, initialValues]
  );
  const visibleKeysRef = useRef(new Set(Object.keys(fields)));
  const form = useForm({
    defaultValues,
    resolver: async (values, context, options) => {
      const schema = buildZodSchema(fields, visibleKeysRef.current);
      return zodResolver(schema)(values, context, options);
    },
    mode: "onSubmit",
    reValidateMode: "onChange"
  });
  const watchedValues = form.watch();
  const fundsEnabled = enabledModels?.fund?.eye !== false;
  const documentsEnabled = enabledModels?.document?.eye !== false;
  const eligibleFunds = useMemo(() => {
    if (!dependencies?.funds) return [];
    return filterEligibleFunds(
      dependencies.funds,
      String(watchedValues.purchaseDate || ""),
      String(watchedValues.purchaseCost || "")
    );
  }, [dependencies?.funds, watchedValues.purchaseDate, watchedValues.purchaseCost]);
  const visibleFieldEntries = useMemo(() => {
    const entries = [];
    for (const [key, def] of Object.entries(fields)) {
      if (def.visibleWhen && !def.visibleWhen(watchedValues)) {
        continue;
      }
      if (def.optionalPermission && def.modelName && permissions) {
        const perm = `read${fixPermissionModelName(def.modelName)}s`;
        if (!permissions.canDo(perm)) {
          continue;
        }
      }
      if (key === "fundingId") {
        if (!fundsEnabled) continue;
        const cost = Number(watchedValues.purchaseCost || 0);
        const hasPurchaseInfo = Boolean(watchedValues.purchaseDate) && !Number.isNaN(cost) && cost > 0;
        if (!def.disabled && !hasPurchaseInfo) {
          continue;
        }
      }
      if (key === "departmentId") {
        const locationId = String(watchedValues.locationId || "");
        const allDepts = asyncOptions.departmentId ?? dependencies?.optionsByField?.departmentId ?? def.options ?? [];
        const matching = locationId ? allDepts.filter((d) => !d.locationId || d.locationId === locationId) : [];
        if (!locationId || matching.length === 0) {
          continue;
        }
      }
      entries.push([key, def]);
    }
    return entries;
  }, [fields, watchedValues, permissions, fundsEnabled, dependencies?.optionsByField, asyncOptions]);
  visibleKeysRef.current = new Set(visibleFieldEntries.map(([k]) => k));
  if (missingPermissions.length > 0) {
    return /* @__PURE__ */ jsxs2(
      "div",
      {
        role: "alert",
        "data-testid": "form-missing-permissions",
        className: "ar-r-schema-form__banner ar-r-schema-form__banner--warning",
        children: [
          /* @__PURE__ */ jsx2("p", { className: "ar-r-schema-form__banner-title", children: "Missing required permissions" }),
          /* @__PURE__ */ jsxs2("p", { className: "ar-r-schema-form__banner-body", children: [
            "You need the following permissions to use this form:",
            " ",
            /* @__PURE__ */ jsx2("code", { children: missingPermissions.join(", ") })
          ] })
        ]
      }
    );
  }
  const getOptionsForField = (key, def) => {
    if (key === "fundingId") {
      if (def.disabled && dependencies?.funds) {
        return dependencies.funds.map((f) => ({ value: f.id, label: f.name }));
      }
      return eligibleFunds.map((f) => ({
        value: f.id,
        label: f.amount !== void 0 && f.amount !== null ? `${f.name} ($${Number(f.amount).toFixed(2)} remaining)` : f.name
      }));
    }
    const base = asyncOptions[key] ?? dependencies?.optionsByField?.[key] ?? def.options ?? [];
    if (key === "departmentId" && watchedValues.locationId) {
      const loc = String(watchedValues.locationId);
      return base.filter((opt) => !opt.locationId || opt.locationId === loc);
    }
    return base;
  };
  const canCreateForField = (def) => {
    if (!def.createRoute || !def.modelName) return false;
    if (!permissions) return true;
    if (def.modelName.toLowerCase() === "location" && permissions.isLocationRestricted?.()) {
      return false;
    }
    const perm = `create${fixPermissionModelName(def.modelName)}s`;
    return permissions.canDo(perm);
  };
  const handleFormSubmit = form.handleSubmit(async (rawValues) => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setSubmitError(null);
    setIsSubmitting(true);
    try {
      const coerced = coerceFormOutput(fields, rawValues, permissions);
      await onSubmit(coerced);
    } catch (err) {
      setSubmitError(formatError(err));
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  });
  const handleClear = () => {
    form.reset(buildClearedValues(fields));
    setSubmitError(null);
  };
  const resolvedColumns = layout === "stack" ? 1 : columns;
  const shouldShowClear = showClear ?? mode === "create";
  return /* @__PURE__ */ jsxs2(
    "form",
    {
      onSubmit: handleFormSubmit,
      noValidate: true,
      "data-slot": "schema-form",
      "data-testid": "schema-form",
      className: cn("ar-r-schema-form", className),
      children: [
        submitError ? /* @__PURE__ */ jsxs2(
          "div",
          {
            role: "alert",
            "data-testid": "schema-form-error",
            className: "ar-r-schema-form__banner ar-r-schema-form__banner--danger",
            children: [
              /* @__PURE__ */ jsx2(AlertCircleIcon, { width: 16, height: 16 }),
              /* @__PURE__ */ jsx2("span", { children: submitError })
            ]
          }
        ) : null,
        /* @__PURE__ */ jsx2(
          "div",
          {
            className: cn("ar-r-schema-form__grid", `ar-r-schema-form__grid--cols-${resolvedColumns}`),
            children: visibleFieldEntries.map(([key, def]) => {
              const label = resolveFieldLabel(key, def);
              const fieldError = form.formState.errors[key]?.message;
              const isFieldDisabled = Boolean(def.disabled) || mode === "edit" && Boolean(def.disabledOnEdit) || isSubmitting;
              const isBooleanInline = def.formType === "checkbox" || def.formType === "switch";
              const defaultFullWidth = def.formType === "textarea" || def.formType === "keyval";
              const colSpan = def.colSpan ?? (defaultFullWidth ? "full" : 1);
              const renderer = registry[def.formType];
              const fieldId = `field-${key}`;
              return /* @__PURE__ */ jsxs2(
                "div",
                {
                  "data-field": key,
                  "data-col-span": colSpan,
                  className: cn(
                    "ar-r-schema-form__field",
                    colSpan === "full" && "ar-r-schema-form__field--full",
                    colSpan === 2 && "ar-r-schema-form__field--span-2",
                    colSpan === 3 && "ar-r-schema-form__field--span-3"
                  ),
                  children: [
                    !isBooleanInline ? /* @__PURE__ */ jsxs2("div", { className: "ar-r-schema-form__label-row", children: [
                      /* @__PURE__ */ jsxs2("label", { htmlFor: fieldId, className: "ar-r-field-label", children: [
                        label,
                        def.required ? /* @__PURE__ */ jsx2("span", { className: "ar-r-field-required", "aria-hidden": "true", children: "*" }) : null
                      ] }),
                      def.subTitle ? /* @__PURE__ */ jsx2("span", { className: "ar-r-schema-form__subtitle", children: def.subTitle }) : null
                    ] }) : null,
                    /* @__PURE__ */ jsx2(
                      Controller,
                      {
                        name: key,
                        control: form.control,
                        render: ({ field }) => {
                          if (!renderer) {
                            throw new Error(
                              `[Harbor SchemaForm] No field renderer registered for formType "${def.formType}". Provide it via fieldRegistry.`
                            );
                          }
                          return /* @__PURE__ */ jsx2(Fragment, { children: renderer({
                            fieldKey: key,
                            id: fieldId,
                            label,
                            def,
                            value: field.value,
                            onChange: field.onChange,
                            onBlur: field.onBlur,
                            error: fieldError,
                            disabled: isFieldDisabled,
                            options: getOptionsForField(key, def),
                            optionsLoading: Boolean(asyncLoading[key]),
                            optionsError: asyncErrors[key] ?? null,
                            onSearchOptions: def.loadOptions ? (query) => {
                              void loadFieldOptions(key, def.loadOptions, query);
                            } : void 0,
                            canCreateDependency: canCreateForField(def),
                            onCreateDependency,
                            documentsEnabled,
                            canReadUploads: permissions?.canReadUploads?.() ?? false,
                            canCreateUploads: permissions?.canCreateUploads?.() ?? false,
                            availableFiles
                          }) });
                        }
                      }
                    ),
                    def.message && !fieldError ? /* @__PURE__ */ jsx2("p", { className: "ar-r-field-description", children: def.message }) : null,
                    fieldError ? /* @__PURE__ */ jsx2("p", { role: "alert", className: "ar-r-field-error", children: fieldError }) : null
                  ]
                },
                key
              );
            })
          }
        ),
        /* @__PURE__ */ jsxs2("div", { className: "ar-r-schema-form__footer", children: [
          /* @__PURE__ */ jsxs2("div", { className: "ar-r-schema-form__footer-left", children: [
            shouldShowClear ? /* @__PURE__ */ jsx2(Button, { type: "button", variant: "secondary", onClick: handleClear, disabled: isSubmitting, children: "Clear" }) : null,
            onCancel ? /* @__PURE__ */ jsx2(Button, { type: "button", variant: "ghost", onClick: onCancel, disabled: isSubmitting, children: cancelLabel }) : null
          ] }),
          /* @__PURE__ */ jsx2(
            Button,
            {
              type: "submit",
              variant: "primary",
              loading: isSubmitting,
              disabled: isSubmitting,
              "data-testid": "schema-form-submit",
              children: submitLabel || (mode === "edit" ? "Save Changes" : "Create")
            }
          )
        ] })
      ]
    }
  );
}
export {
  CustomValuesField,
  SchemaForm,
  buildClearedValues,
  buildDefaultValues,
  buildZodSchema,
  coerceFormOutput,
  defaultFieldRegistry,
  defaultFormatError,
  filterEligibleFunds,
  firstCharUpperName,
  fixPermissionModelName,
  formatYmd,
  getMissingRequiredPermissions,
  makeDate,
  mergeFieldOverrides,
  resolveFieldLabel,
  toDateInputValue
};
