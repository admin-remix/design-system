import { z, type ZodTypeAny } from 'zod';
import {
  firstCharUpperName,
  fixPermissionModelName,
  makeDate,
  toDateInputValue,
} from './date-utils';
import type {
  FormFieldDefinition,
  FormFieldMap,
  FundRef,
  SchemaFormOverrides,
  SchemaFormPermissions,
} from './types';

export function resolveFieldLabel(key: string, field: FormFieldDefinition): string {
  return field.item || firstCharUpperName(key);
}

export function mergeFieldOverrides(
  baseFields: FormFieldMap,
  overrides?: SchemaFormOverrides,
): FormFieldMap {
  if (!overrides) return baseFields;
  const merged: FormFieldMap = {};
  for (const [key, def] of Object.entries(baseFields)) {
    merged[key] = overrides[key] ? { ...def, ...overrides[key] } : { ...def };
  }
  return merged;
}

/**
 * Filter funds matching `amount >= purchaseCost` and `startDate <= purchaseDate <= endDate`
 * using timezone-safe `makeDate` (#444).
 */
export function filterEligibleFunds(
  funds: FundRef[],
  purchaseDate?: string | null,
  purchaseCost?: number | string | null,
): FundRef[] {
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

export function buildDefaultValues(
  fields: FormFieldMap,
  initialValues?: Record<string, unknown>,
): Record<string, unknown> {
  const defaults: Record<string, unknown> = {};
  for (const [key, def] of Object.entries(fields)) {
    const incoming = initialValues?.[key];
    if (incoming !== undefined && incoming !== null) {
      if (def.formType === 'checkbox' || def.formType === 'switch') {
        defaults[key] = Boolean(incoming);
      } else if (def.formType === 'datepicker') {
        defaults[key] = toDateInputValue(incoming as string | Date);
      } else if (def.formType === 'keyval') {
        defaults[key] = typeof incoming === 'object' ? { ...(incoming as object) } : {};
      } else {
        defaults[key] = String(incoming);
      }
      continue;
    }

    if (def.formType === 'checkbox' || def.formType === 'switch') {
      defaults[key] = typeof def.defaultValue === 'boolean' ? def.defaultValue : false;
    } else if (def.formType === 'keyval') {
      defaults[key] = {};
    } else if (def.defaultValue !== undefined && def.defaultValue !== null) {
      defaults[key] = String(def.defaultValue);
    } else {
      defaults[key] = '';
    }
  }
  return defaults;
}

/**
 * Resets form values on Clear button click.
 * Regression #287: checkboxes and switches MUST reset to `false`, never `null`.
 */
export function buildClearedValues(fields: FormFieldMap): Record<string, unknown> {
  const cleared: Record<string, unknown> = {};
  for (const [key, def] of Object.entries(fields)) {
    if (def.formType === 'checkbox' || def.formType === 'switch') {
      cleared[key] = false;
    } else if (def.formType === 'keyval') {
      cleared[key] = {};
    } else {
      cleared[key] = '';
    }
  }
  return cleared;
}

export function getMissingRequiredPermissions(
  fields: FormFieldMap,
  permissions?: SchemaFormPermissions,
): string[] {
  if (!permissions) return [];
  const missing: string[] = [];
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

export function buildZodSchema(
  fields: FormFieldMap,
  visibleKeys?: Set<string>,
): z.ZodType<Record<string, unknown>> {
  const shape: Record<string, ZodTypeAny> = {};

  for (const [key, def] of Object.entries(fields)) {
    if (visibleKeys && !visibleKeys.has(key)) {
      shape[key] = z.any().optional();
      continue;
    }

    const label = resolveFieldLabel(key, def);

    switch (def.formType) {
      case 'checkbox':
      case 'switch': {
        shape[key] = z.boolean().default(false);
        break;
      }
      case 'keyval': {
        shape[key] = z.record(z.any()).optional().default({});
        break;
      }
      case 'number': {
        shape[key] = z
          .union([z.string(), z.number(), z.null(), z.undefined()])
          .superRefine((val, ctx) => {
            const raw = val === null || val === undefined ? '' : String(val).trim();
            if (!raw) {
              if (def.required) {
                ctx.addIssue({
                  code: z.ZodIssueCode.custom,
                  message: `${label} is required`,
                });
              }
              return;
            }
            const parsed = Number(raw);
            if (Number.isNaN(parsed)) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: `${label} must be a valid number`,
              });
              return;
            }
            if (!def.decimal && !Number.isInteger(parsed)) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: `${label} must be a whole number`,
              });
            }
            if (def.min !== undefined && parsed < def.min) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: `${label} must be at least ${def.min}`,
              });
            }
            if (def.max !== undefined && parsed > def.max) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: `${label} must be at most ${def.max}`,
              });
            }
          });
        break;
      }
      case 'datepicker': {
        shape[key] = z
          .union([z.string(), z.null(), z.undefined()])
          .superRefine((val, ctx) => {
            const raw = (val || '').trim();
            if (!raw) {
              if (def.required) {
                ctx.addIssue({
                  code: z.ZodIssueCode.custom,
                  message: `${label} is required`,
                });
              }
              return;
            }
            const dateMs = makeDate(raw).getTime();
            if (Number.isNaN(dateMs)) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: `${label} must be a valid date`,
              });
              return;
            }
            if (def.minDate && dateMs < makeDate(def.minDate).getTime()) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: `${label} cannot be earlier than ${def.minDate}`,
              });
            }
            if (def.maxDate && dateMs > makeDate(def.maxDate).getTime()) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: `${label} cannot be later than ${def.maxDate}`,
              });
            }
          });
        break;
      }
      default: {
        shape[key] = z
          .union([z.string(), z.number(), z.null(), z.undefined()])
          .superRefine((val, ctx) => {
            const raw = val === null || val === undefined ? '' : String(val).trim();
            if (!raw) {
              if (def.required) {
                ctx.addIssue({
                  code: z.ZodIssueCode.custom,
                  message: `${label} is required`,
                });
              }
              return;
            }
            if (def.minLength !== undefined && raw.length < def.minLength) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: `${label} must be at least ${def.minLength} characters`,
              });
            }
            if (def.maxLength !== undefined && raw.length > def.maxLength) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: `${label} must be at most ${def.maxLength} characters`,
              });
            }
            if (def.isEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: `${label} must be a valid email address`,
              });
            }
            if (def.pattern) {
              const regex = new RegExp(def.pattern);
              if (!regex.test(raw)) {
                ctx.addIssue({
                  code: z.ZodIssueCode.custom,
                  message: def.patternMessage || `${label} does not match required format`,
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
      if (def.formType !== 'datepicker') continue;
      const raw = String(values[key] || '').trim();
      if (!raw) continue;
      const currentMs = makeDate(raw).getTime();
      const label = resolveFieldLabel(key, def);

      if (def.minDateField) {
        const minRaw = String(values[def.minDateField] || '').trim();
        if (minRaw && currentMs < makeDate(minRaw).getTime()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: [key],
            message: `${label} cannot be before ${resolveFieldLabel(
              def.minDateField,
              fields[def.minDateField] || { formType: 'datepicker' },
            )}`,
          });
        }
      }
      if (def.maxDateField) {
        const maxRaw = String(values[def.maxDateField] || '').trim();
        if (maxRaw && currentMs > makeDate(maxRaw).getTime()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: [key],
            message: `${label} cannot be after ${resolveFieldLabel(
              def.maxDateField,
              fields[def.maxDateField] || { formType: 'datepicker' },
            )}`,
          });
        }
      }
    }
  });
}

export function coerceFormOutput(
  fields: FormFieldMap,
  values: Record<string, unknown>,
  permissions?: SchemaFormPermissions,
): Record<string, unknown> {
  const output: Record<string, unknown> = {};

  for (const [key, def] of Object.entries(fields)) {
    if (def.optionalPermission && def.modelName && permissions) {
      const perm = `read${fixPermissionModelName(def.modelName)}s`;
      if (!permissions.canDo(perm)) {
        continue;
      }
    }

    const raw = values[key];

    switch (def.formType) {
      case 'checkbox':
      case 'switch': {
        output[key] = Boolean(raw);
        break;
      }
      case 'number': {
        const str = raw === null || raw === undefined ? '' : String(raw).trim();
        if (!str) {
          output[key] = null;
        } else {
          output[key] = def.decimal ? parseFloat(str) : parseInt(str, 10);
        }
        break;
      }
      case 'select':
      case 'select_basic':
      case 'combobox':
      case 'radio': {
        const str = raw === null || raw === undefined ? '' : String(raw).trim();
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
      case 'datepicker': {
        const str = raw === null || raw === undefined ? '' : String(raw).trim();
        output[key] = str || null;
        break;
      }
      case 'keyval': {
        output[key] = raw && typeof raw === 'object' ? raw : {};
        break;
      }
      default: {
        const str = raw === null || raw === undefined ? '' : String(raw).trim();
        output[key] = str || null;
        break;
      }
    }
  }

  return output;
}
