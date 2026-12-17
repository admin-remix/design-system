import type { ReactNode } from 'react';

export type CustomValueEntry = string | { file: string };
export type CustomValuesMap = Record<string, CustomValueEntry>;

export interface UploadedFileRecord {
  id: string;
  name: string;
}

export interface FundRef {
  id: string;
  name: string;
  amount?: number | string | null;
  startDate?: string | null;
  endDate?: string | null;
}

export interface EnabledModelsMap {
  fund?: { eye?: boolean };
  document?: { eye?: boolean };
  [model: string]: { eye?: boolean } | undefined;
}

export type BuiltInFormFieldType =
  | 'input'
  | 'textarea'
  | 'number'
  | 'checkbox'
  | 'switch'
  | 'datepicker'
  | 'select'
  | 'select_basic'
  | 'combobox'
  | 'radio'
  | 'keyval';

export type FormFieldType = BuiltInFormFieldType | (string & {});

export interface FormSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  locationId?: string;
}

export interface FormFieldDefinition {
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
  // Input constraints
  isEmail?: boolean;
  isPassword?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  patternMessage?: string;
  // Number constraints
  min?: number;
  max?: number;
  decimal?: boolean;
  // Date constraints
  minDate?: string;
  maxDate?: string;
  minDateField?: string;
  maxDateField?: string;
  // Select / Combobox / Async options
  options?: FormSelectOption[];
  /** Async option loader invoked on mount and (for combobox) as the query changes. */
  loadOptions?: (query: string) => Promise<FormSelectOption[]>;
  modelName?: string;
  createRoute?: string;
  noParse?: boolean;
  optionalPermission?: boolean;
  explicitPermission?: string;
  // Conditional visibility
  alternateField?: string;
  visibleWhen?: (values: Record<string, unknown>) => boolean;
}

export type FormFieldMap = Record<string, FormFieldDefinition>;

export interface FormDependencies {
  optionsByField?: Record<string, FormSelectOption[]>;
  funds?: FundRef[];
}

export interface SchemaFormOverrides {
  [fieldKey: string]: Partial<FormFieldDefinition>;
}

export interface SchemaFormPermissions {
  canDo: (permission: string) => boolean;
  isLocationRestricted?: () => boolean;
  canReadUploads?: () => boolean;
  canCreateUploads?: () => boolean;
}

export interface FieldRendererProps {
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

export type FieldRenderer = (props: FieldRendererProps) => ReactNode;
export type SchemaFieldRegistry = Record<string, FieldRenderer>;
