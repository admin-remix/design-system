import * as react from 'react';
import { ReactNode } from 'react';
import { z } from 'zod';

type CustomValueEntry = string | {
    file: string;
};
type CustomValuesMap = Record<string, CustomValueEntry>;
interface UploadedFileRecord {
    id: string;
    name: string;
}
interface FundRef {
    id: string;
    name: string;
    amount?: number | string | null;
    startDate?: string | null;
    endDate?: string | null;
}
interface EnabledModelsMap {
    fund?: {
        eye?: boolean;
    };
    document?: {
        eye?: boolean;
    };
    [model: string]: {
        eye?: boolean;
    } | undefined;
}
type BuiltInFormFieldType = 'input' | 'textarea' | 'number' | 'checkbox' | 'switch' | 'datepicker' | 'select' | 'select_basic' | 'combobox' | 'radio' | 'keyval';
type FormFieldType = BuiltInFormFieldType | (string & {});
interface FormSelectOption {
    value: string;
    label: string;
    disabled?: boolean;
    locationId?: string;
}
interface FormFieldDefinition {
    item?: string;
    subTitle?: string;
    formType: FormFieldType;
    required?: boolean;
    defaultValue?: string | number | boolean | CustomValuesMap | null;
    placeholder?: string;
    message?: string;
    tooltip?: string;
    disabled?: boolean;
    disabledOnEdit?: boolean;
    /** Layout column span in grid mode (`'full'` spans the entire row). */
    colSpan?: 1 | 2 | 3 | 'full';
    isEmail?: boolean;
    isPassword?: boolean;
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    patternMessage?: string;
    min?: number;
    max?: number;
    decimal?: boolean;
    minDate?: string;
    maxDate?: string;
    minDateField?: string;
    maxDateField?: string;
    options?: FormSelectOption[];
    /** Async option loader invoked on mount and (for combobox) as the query changes. */
    loadOptions?: (query: string) => Promise<FormSelectOption[]>;
    modelName?: string;
    createRoute?: string;
    noParse?: boolean;
    optionalPermission?: boolean;
    explicitPermission?: string;
    alternateField?: string;
    visibleWhen?: (values: Record<string, unknown>) => boolean;
}
type FormFieldMap = Record<string, FormFieldDefinition>;
interface FormDependencies {
    optionsByField?: Record<string, FormSelectOption[]>;
    funds?: FundRef[];
}
interface SchemaFormOverrides {
    [fieldKey: string]: Partial<FormFieldDefinition>;
}
interface SchemaFormPermissions {
    canDo: (permission: string) => boolean;
    isLocationRestricted?: () => boolean;
    canReadUploads?: () => boolean;
    canCreateUploads?: () => boolean;
}
interface FieldRendererProps {
    fieldKey: string;
    id: string;
    label: string;
    def: FormFieldDefinition;
    value: unknown;
    onChange: (value: unknown) => void;
    onBlur: () => void;
    error?: string;
    disabled: boolean;
    options: FormSelectOption[];
    optionsLoading: boolean;
    optionsError?: string | null;
    onSearchOptions?: (query: string) => void;
    canCreateDependency: boolean;
    onCreateDependency?: (route: string) => void;
    documentsEnabled: boolean;
    canReadUploads: boolean;
    canCreateUploads: boolean;
    availableFiles: UploadedFileRecord[];
}
type FieldRenderer = (props: FieldRendererProps) => ReactNode;
type SchemaFieldRegistry = Record<string, FieldRenderer>;

declare const defaultFieldRegistry: SchemaFieldRegistry;
interface SchemaFormProps {
    fields: FormFieldMap;
    fieldOverrides?: SchemaFormOverrides;
    /** Extensible field renderer registry merged over `defaultFieldRegistry`. */
    fieldRegistry?: SchemaFieldRegistry;
    initialValues?: Record<string, unknown>;
    mode?: 'create' | 'edit';
    layout?: 'grid' | 'stack';
    columns?: 1 | 2 | 3;
    submitLabel?: string;
    cancelLabel?: string;
    showClear?: boolean;
    permissions?: SchemaFormPermissions;
    enabledModels?: EnabledModelsMap;
    dependencies?: FormDependencies;
    availableFiles?: UploadedFileRecord[];
    formatError?: (err: unknown) => string;
    onSubmit: (coercedValues: Record<string, unknown>) => Promise<void> | void;
    onCancel?: () => void;
    onCreateDependency?: (route: string) => void;
    className?: string;
}
/**
 * Canonical schema-driven form renderer (moved from AssetRemix PR #569).
 * Built on `react-hook-form` + `zod` + Harbor `@ui-sdk/react` primitives.
 */
declare function SchemaForm({ fields: rawFields, fieldOverrides, fieldRegistry, initialValues, mode, layout, columns, submitLabel, cancelLabel, showClear, permissions, enabledModels, dependencies, availableFiles, formatError, onSubmit, onCancel, onCreateDependency, className, }: SchemaFormProps): react.JSX.Element;

interface CustomValuesFieldProps {
    value: CustomValuesMap;
    onChange: (next: CustomValuesMap) => void;
    documentsEnabled?: boolean;
    canReadUploads?: boolean;
    canCreateUploads?: boolean;
    availableFiles?: UploadedFileRecord[];
    disabled?: boolean;
}
declare function CustomValuesField({ value, onChange, documentsEnabled, canReadUploads, canCreateUploads, availableFiles, disabled, }: CustomValuesFieldProps): react.JSX.Element;

declare function resolveFieldLabel(key: string, field: FormFieldDefinition): string;
declare function mergeFieldOverrides(baseFields: FormFieldMap, overrides?: SchemaFormOverrides): FormFieldMap;
/**
 * Filter funds matching `amount >= purchaseCost` and `startDate <= purchaseDate <= endDate`
 * using timezone-safe `makeDate` (#444).
 */
declare function filterEligibleFunds(funds: FundRef[], purchaseDate?: string | null, purchaseCost?: number | string | null): FundRef[];
declare function buildDefaultValues(fields: FormFieldMap, initialValues?: Record<string, unknown>): Record<string, unknown>;
/**
 * Resets form values on Clear button click.
 * Regression #287: checkboxes and switches MUST reset to `false`, never `null`.
 */
declare function buildClearedValues(fields: FormFieldMap): Record<string, unknown>;
declare function getMissingRequiredPermissions(fields: FormFieldMap, permissions?: SchemaFormPermissions): string[];
declare function buildZodSchema(fields: FormFieldMap, visibleKeys?: Set<string>): z.ZodType<Record<string, unknown>>;
declare function coerceFormOutput(fields: FormFieldMap, values: Record<string, unknown>, permissions?: SchemaFormPermissions): Record<string, unknown>;

/**
 * Timezone-safe date parsing (#444).
 * ISO date strings (`YYYY-MM-DD`) are parsed as local midnight so UTC offsets
 * never shift a calendar date to the previous day.
 */
declare function makeDate(input: string | Date): Date;
declare function formatYmd(date: Date): string;
declare function toDateInputValue(input: string | Date | null | undefined): string;
declare function firstCharUpperName(key: string): string;
declare function fixPermissionModelName(modelName: string): string;
declare function defaultFormatError(err: unknown): string;

export { CustomValuesField, SchemaForm, buildClearedValues, buildDefaultValues, buildZodSchema, coerceFormOutput, defaultFieldRegistry, defaultFormatError, filterEligibleFunds, firstCharUpperName, fixPermissionModelName, formatYmd, getMissingRequiredPermissions, makeDate, mergeFieldOverrides, resolveFieldLabel, toDateInputValue };
export type { BuiltInFormFieldType, CustomValueEntry, CustomValuesFieldProps, CustomValuesMap, EnabledModelsMap, FieldRenderer, FieldRendererProps, FormDependencies, FormFieldDefinition, FormFieldMap, FormFieldType, FormSelectOption, FundRef, SchemaFieldRegistry, SchemaFormOverrides, SchemaFormPermissions, SchemaFormProps, UploadedFileRecord };
