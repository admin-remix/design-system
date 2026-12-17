'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { cn } from '../../lib/cn';
import { AlertCircleIcon, CalendarIcon, LoaderIcon } from '../../lib/icons';
import { Button } from '../button';
import { Checkbox } from '../checkbox';
import {
  Combobox,
  ComboboxClear,
  ComboboxContent,
  ComboboxControl,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxStatus,
  ComboboxTrigger,
} from '../combobox';
import { Input } from '../input';
import { RadioGroup, RadioGroupItem } from '../radio-group';
import { SimpleSelect } from '../select';
import { Switch } from '../switch';
import { Textarea } from '../textarea';
import { CustomValuesField } from './CustomValuesField';
import { defaultFormatError, fixPermissionModelName, formatYmd } from './date-utils';
import type {
  BuiltInFormFieldType,
  EnabledModelsMap,
  FieldRendererProps,
  FormDependencies,
  FormFieldDefinition,
  FormFieldMap,
  FormSelectOption,
  SchemaFieldRegistry,
  SchemaFormOverrides,
  SchemaFormPermissions,
  UploadedFileRecord,
} from './types';
import {
  buildClearedValues,
  buildDefaultValues,
  buildZodSchema,
  coerceFormOutput,
  filterEligibleFunds,
  getMissingRequiredPermissions,
  mergeFieldOverrides,
  resolveFieldLabel,
} from './zod-builder';

function renderBuiltInField(props: FieldRendererProps) {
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
    availableFiles,
  } = props;

  const builtInType = def.formType as BuiltInFormFieldType;

  switch (builtInType) {
    case 'input':
      return (
        <Input
          id={id}
          name={fieldKey}
          type={def.isPassword ? 'password' : def.isEmail ? 'email' : 'text'}
          placeholder={def.placeholder}
          disabled={disabled}
          invalid={Boolean(error)}
          value={String(value ?? '')}
          onValueChange={(next) => onChange(next)}
          onBlur={() => {
            if (typeof value === 'string') onChange(value.trim());
            onBlur();
          }}
        />
      );

    case 'textarea':
      return (
        <Textarea
          id={id}
          name={fieldKey}
          placeholder={def.placeholder}
          disabled={disabled}
          invalid={Boolean(error)}
          value={String(value ?? '')}
          onValueChange={(next) => onChange(next)}
          onBlur={onBlur}
        />
      );

    case 'number':
      return (
        <Input
          id={id}
          name={fieldKey}
          type="number"
          step={def.decimal ? '0.01' : '1'}
          min={def.min}
          max={def.max}
          placeholder={def.placeholder}
          disabled={disabled}
          invalid={Boolean(error)}
          value={String(value ?? '')}
          onValueChange={(next) => onChange(next)}
          onBlur={onBlur}
        />
      );

    case 'checkbox':
      return (
        <Checkbox
          id={id}
          name={fieldKey}
          checked={Boolean(value)}
          disabled={disabled}
          label={label}
          description={def.subTitle}
          onCheckedChange={(checked) => onChange(checked === true)}
        />
      );

    case 'switch':
      return (
        <Switch
          id={id}
          name={fieldKey}
          checked={Boolean(value)}
          disabled={disabled}
          label={label}
          description={def.subTitle}
          onCheckedChange={(checked) => onChange(checked === true)}
        />
      );

    case 'datepicker':
      return (
        <div className="ar-r-schema-form__inline-row">
          <Input
            id={id}
            name={fieldKey}
            type="date"
            min={def.minDate}
            max={def.maxDate}
            disabled={disabled}
            invalid={Boolean(error)}
            value={String(value ?? '')}
            onValueChange={(next) => onChange(next)}
            onBlur={onBlur}
          />
          <Button
            type="button"
            size="sm"
            variant="secondary"
            disabled={disabled}
            onClick={() => onChange(formatYmd(new Date()))}
            title={`Set ${label} to today`}
          >
            <CalendarIcon width={14} height={14} />
            <span>Today</span>
          </Button>
        </div>
      );

    case 'select':
    case 'select_basic': {
      const showCreate = canCreateDependency && Boolean(onCreateDependency) && Boolean(def.createRoute);
      const placeholder = optionsLoading
        ? 'Loading options…'
        : options.length === 0
          ? `No ${label.toLowerCase()} available`
          : `Select ${label}…`;

      return (
        <div className="ar-r-schema-form__inline-row">
          <div className="ar-r-schema-form__grow">
            <SimpleSelect
              id={id}
              name={fieldKey}
              value={String(value ?? '')}
              disabled={disabled || optionsLoading}
              invalid={Boolean(error)}
              placeholder={placeholder}
              options={options}
              onValueChange={(next) => onChange(next)}
              aria-label={label}
            />
            {optionsError ? <p className="ar-r-field-error">{optionsError}</p> : null}
          </div>
          {showCreate && def.createRoute ? (
            <Button
              type="button"
              size="sm"
              variant="secondary"
              disabled={disabled}
              onClick={() => onCreateDependency?.(def.createRoute as string)}
            >
              {options.length === 0 ? `Create ${label}` : '+ New'}
            </Button>
          ) : null}
        </div>
      );
    }

    case 'combobox': {
      const currentVal = String(value ?? '');
      return (
        <div className="ar-r-schema-form__grow">
          <Combobox
            value={currentVal || null}
            items={options}
            disabled={disabled}
            onValueChange={(next) => onChange(typeof next === 'string' ? next : '')}
            onQueryChange={(query) => onSearchOptions?.(query)}
          >
            <ComboboxControl invalid={Boolean(error)}>
              <ComboboxInput
                id={id}
                name={fieldKey}
                placeholder={def.placeholder ?? `Search ${label.toLowerCase()}…`}
                aria-label={label}
              />
              {optionsLoading ? (
                <LoaderIcon className="ar-r-spin ar-r-combobox-loader" width={14} height={14} />
              ) : null}
              <ComboboxClear />
              <ComboboxTrigger />
            </ComboboxControl>
            <ComboboxContent>
              {optionsLoading ? (
                <ComboboxStatus>Loading options…</ComboboxStatus>
              ) : (
                <>
                  <ComboboxEmpty>No matching {label.toLowerCase()} found.</ComboboxEmpty>
                  <ComboboxList>
                    {options.map((opt) => (
                      <ComboboxItem
                        key={opt.value}
                        value={opt.value}
                        label={opt.label}
                        disabled={opt.disabled}
                      >
                        {opt.label}
                      </ComboboxItem>
                    ))}
                  </ComboboxList>
                </>
              )}
            </ComboboxContent>
          </Combobox>
          {optionsError ? <p className="ar-r-field-error">{optionsError}</p> : null}
        </div>
      );
    }

    case 'radio':
      return (
        <RadioGroup
          orientation="horizontal"
          value={String(value ?? '')}
          disabled={disabled}
          aria-label={label}
          onValueChange={(next) => onChange(next)}
        >
          {options.map((opt) => (
            <RadioGroupItem
              key={opt.value}
              value={opt.value}
              disabled={opt.disabled}
              label={opt.label}
            />
          ))}
        </RadioGroup>
      );

    case 'keyval':
      return (
        <CustomValuesField
          value={(value as Record<string, string | { file: string }>) || {}}
          onChange={(next) => onChange(next)}
          documentsEnabled={documentsEnabled}
          canReadUploads={canReadUploads}
          canCreateUploads={canCreateUploads}
          availableFiles={availableFiles}
          disabled={disabled}
        />
      );

    default: {
      const exhaustive: never = builtInType;
      throw new Error(`Unhandled formType: ${String(exhaustive)}`);
    }
  }
}

export const defaultFieldRegistry: SchemaFieldRegistry = {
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
  keyval: renderBuiltInField,
};

export interface SchemaFormProps {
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
export function SchemaForm({
  fields: rawFields,
  fieldOverrides,
  fieldRegistry,
  initialValues,
  mode = 'create',
  layout = 'grid',
  columns = 2,
  submitLabel,
  cancelLabel = 'Cancel',
  showClear,
  permissions,
  enabledModels,
  dependencies,
  availableFiles = [],
  formatError = defaultFormatError,
  onSubmit,
  onCancel,
  onCreateDependency,
  className,
}: SchemaFormProps) {
  const fields = useMemo(
    () => mergeFieldOverrides(rawFields, fieldOverrides),
    [rawFields, fieldOverrides],
  );

  const registry = useMemo(
    () => ({ ...defaultFieldRegistry, ...fieldRegistry }),
    [fieldRegistry],
  );

  const missingPermissions = useMemo(
    () => getMissingRequiredPermissions(fields, permissions),
    [fields, permissions],
  );

  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);

  // Async options cache per field key
  const [asyncOptions, setAsyncOptions] = useState<Record<string, FormSelectOption[]>>({});
  const [asyncLoading, setAsyncLoading] = useState<Record<string, boolean>>({});
  const [asyncErrors, setAsyncErrors] = useState<Record<string, string | null>>({});
  const asyncSeqRef = useRef<Record<string, number>>({});

  const loadFieldOptions = useCallback(
    async (key: string, loader: (query: string) => Promise<FormSelectOption[]>, query: string) => {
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
    [formatError],
  );

  // Trigger initial async option loads for fields declaring `loadOptions`.
  useEffect(() => {
    for (const [key, def] of Object.entries(fields)) {
      if (def.loadOptions) {
        void loadFieldOptions(key, def.loadOptions, '');
      }
    }
  }, [fields, loadFieldOptions]);

  const defaultValues = useMemo(
    () => buildDefaultValues(fields, initialValues),
    [fields, initialValues],
  );

  const visibleKeysRef = useRef<Set<string>>(new Set(Object.keys(fields)));

  const form = useForm<Record<string, unknown>>({
    defaultValues,
    resolver: async (values, context, options) => {
      const schema = buildZodSchema(fields, visibleKeysRef.current);
      return zodResolver(schema)(values, context, options);
    },
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  const watchedValues = form.watch();
  const fundsEnabled = enabledModels?.fund?.eye !== false;
  const documentsEnabled = enabledModels?.document?.eye !== false;

  const eligibleFunds = useMemo(() => {
    if (!dependencies?.funds) return [];
    return filterEligibleFunds(
      dependencies.funds,
      String(watchedValues.purchaseDate || ''),
      String(watchedValues.purchaseCost || ''),
    );
  }, [dependencies?.funds, watchedValues.purchaseDate, watchedValues.purchaseCost]);

  const visibleFieldEntries = useMemo(() => {
    const entries: Array<[string, FormFieldDefinition]> = [];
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

      if (key === 'fundingId') {
        if (!fundsEnabled) continue;
        const cost = Number(watchedValues.purchaseCost || 0);
        const hasPurchaseInfo =
          Boolean(watchedValues.purchaseDate) && !Number.isNaN(cost) && cost > 0;
        if (!def.disabled && !hasPurchaseInfo) {
          continue;
        }
      }

      if (key === 'departmentId') {
        const locationId = String(watchedValues.locationId || '');
        const allDepts =
          asyncOptions.departmentId ??
          dependencies?.optionsByField?.departmentId ??
          def.options ??
          [];
        const matching = locationId
          ? allDepts.filter((d) => !d.locationId || d.locationId === locationId)
          : [];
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
    return (
      <div
        role="alert"
        data-testid="form-missing-permissions"
        className="ar-r-schema-form__banner ar-r-schema-form__banner--warning"
      >
        <p className="ar-r-schema-form__banner-title">Missing required permissions</p>
        <p className="ar-r-schema-form__banner-body">
          You need the following permissions to use this form:{' '}
          <code>{missingPermissions.join(', ')}</code>
        </p>
      </div>
    );
  }

  const getOptionsForField = (key: string, def: FormFieldDefinition): FormSelectOption[] => {
    if (key === 'fundingId') {
      if (def.disabled && dependencies?.funds) {
        return dependencies.funds.map((f) => ({ value: f.id, label: f.name }));
      }
      return eligibleFunds.map((f) => ({
        value: f.id,
        label:
          f.amount !== undefined && f.amount !== null
            ? `${f.name} ($${Number(f.amount).toFixed(2)} remaining)`
            : f.name,
      }));
    }
    const base = asyncOptions[key] ?? dependencies?.optionsByField?.[key] ?? def.options ?? [];
    if (key === 'departmentId' && watchedValues.locationId) {
      const loc = String(watchedValues.locationId);
      return base.filter((opt) => !opt.locationId || opt.locationId === loc);
    }
    return base;
  };

  const canCreateForField = (def: FormFieldDefinition): boolean => {
    if (!def.createRoute || !def.modelName) return false;
    if (!permissions) return true;
    if (
      def.modelName.toLowerCase() === 'location' &&
      permissions.isLocationRestricted?.()
    ) {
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

  const resolvedColumns = layout === 'stack' ? 1 : columns;
  const shouldShowClear = showClear ?? mode === 'create';

  return (
    <form
      onSubmit={handleFormSubmit}
      noValidate
      data-slot="schema-form"
      data-testid="schema-form"
      className={cn('ar-r-schema-form', className)}
    >
      {submitError ? (
        <div
          role="alert"
          data-testid="schema-form-error"
          className="ar-r-schema-form__banner ar-r-schema-form__banner--danger"
        >
          <AlertCircleIcon width={16} height={16} />
          <span>{submitError}</span>
        </div>
      ) : null}

      <div
        className={cn('ar-r-schema-form__grid', `ar-r-schema-form__grid--cols-${resolvedColumns}`)}
      >
        {visibleFieldEntries.map(([key, def]) => {
          const label = resolveFieldLabel(key, def);
          const fieldError = form.formState.errors[key]?.message as string | undefined;
          const isFieldDisabled =
            Boolean(def.disabled) ||
            (mode === 'edit' && Boolean(def.disabledOnEdit)) ||
            isSubmitting;
          const isBooleanInline = def.formType === 'checkbox' || def.formType === 'switch';
          const defaultFullWidth = def.formType === 'textarea' || def.formType === 'keyval';
          const colSpan = def.colSpan ?? (defaultFullWidth ? 'full' : 1);
          const renderer = registry[def.formType];
          const fieldId = `field-${key}`;

          return (
            <div
              key={key}
              data-field={key}
              data-col-span={colSpan}
              className={cn(
                'ar-r-schema-form__field',
                colSpan === 'full' && 'ar-r-schema-form__field--full',
                colSpan === 2 && 'ar-r-schema-form__field--span-2',
                colSpan === 3 && 'ar-r-schema-form__field--span-3',
              )}
            >
              {!isBooleanInline ? (
                <div className="ar-r-schema-form__label-row">
                  <label htmlFor={fieldId} className="ar-r-field-label">
                    {label}
                    {def.required ? (
                      <span className="ar-r-field-required" aria-hidden="true">
                        *
                      </span>
                    ) : null}
                  </label>
                  {def.subTitle ? (
                    <span className="ar-r-schema-form__subtitle">{def.subTitle}</span>
                  ) : null}
                </div>
              ) : null}

              <Controller
                name={key}
                control={form.control}
                render={({ field }) => {
                  if (!renderer) {
                    throw new Error(
                      `[Harbor SchemaForm] No field renderer registered for formType "${def.formType}". Provide it via fieldRegistry.`,
                    );
                  }
                  return (
                    <>
                      {renderer({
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
                        onSearchOptions: def.loadOptions
                          ? (query) => {
                              void loadFieldOptions(key, def.loadOptions!, query);
                            }
                          : undefined,
                        canCreateDependency: canCreateForField(def),
                        onCreateDependency,
                        documentsEnabled,
                        canReadUploads: permissions?.canReadUploads?.() ?? false,
                        canCreateUploads: permissions?.canCreateUploads?.() ?? false,
                        availableFiles,
                      })}
                    </>
                  );
                }}
              />

              {def.message && !fieldError ? (
                <p className="ar-r-field-description">{def.message}</p>
              ) : null}
              {fieldError ? (
                <p role="alert" className="ar-r-field-error">
                  {fieldError}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="ar-r-schema-form__footer">
        <div className="ar-r-schema-form__footer-left">
          {shouldShowClear ? (
            <Button type="button" variant="secondary" onClick={handleClear} disabled={isSubmitting}>
              Clear
            </Button>
          ) : null}
          {onCancel ? (
            <Button type="button" variant="ghost" onClick={onCancel} disabled={isSubmitting}>
              {cancelLabel}
            </Button>
          ) : null}
        </div>
        <Button
          type="submit"
          variant="primary"
          loading={isSubmitting}
          disabled={isSubmitting}
          data-testid="schema-form-submit"
        >
          {submitLabel || (mode === 'edit' ? 'Save Changes' : 'Create')}
        </Button>
      </div>
    </form>
  );
}
