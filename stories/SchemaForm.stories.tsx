import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, CardContent, CardHeader, CardTitle } from '../react/components/card';
import { Input } from '../react/components/input';
import {
  SchemaForm,
  type FieldRendererProps,
  type FormFieldMap,
} from '../react/components/schema-form';

const LICENSE_FIELDS: FormFieldMap = {
  name: {
    item: 'License name',
    formType: 'input',
    required: true,
    placeholder: 'e.g. Adobe Creative Cloud',
  },
  vendor: {
    item: 'Vendor',
    formType: 'select_basic',
    required: true,
    options: [
      { value: 'adobe', label: 'Adobe Systems' },
      { value: 'figma', label: 'Figma' },
      { value: 'github', label: 'GitHub' },
      { value: 'linear', label: 'Linear' },
    ],
  },
  seatCount: {
    item: 'Seat count',
    formType: 'number',
    required: true,
    min: 1,
    max: 10000,
  },
  renewalDate: {
    item: 'Renewal date',
    formType: 'datepicker',
    required: true,
  },
  autoRenew: {
    item: 'Enable auto-renewal alerts',
    formType: 'checkbox',
    defaultValue: true,
  },
  scimEnabled: {
    item: 'Provision seats via SCIM',
    formType: 'switch',
    defaultValue: false,
  },
  notes: {
    item: 'Contract notes',
    formType: 'textarea',
    colSpan: 'full',
    placeholder: 'PO number, renewal terms, or procurement owner…',
  },
  customValues: {
    item: 'Custom values',
    formType: 'keyval',
    colSpan: 'full',
  },
};

const meta: Meta = {
  title: 'Forms/SchemaForm',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const CreateLicenseForm: Story = {
  render: () => {
    const [submitted, setSubmitted] = useState<Record<string, unknown> | null>(null);
    return (
      <div style={{ display: 'grid', gap: '1rem', maxWidth: 760 }}>
        <Card>
          <CardHeader>
            <CardTitle>Create Software License (2-column layout)</CardTitle>
          </CardHeader>
          <CardContent>
            <SchemaForm
              fields={LICENSE_FIELDS}
              columns={2}
              showClear
              submitLabel="Save license"
              initialValues={{
                name: 'Figma Enterprise',
                vendor: 'figma',
                seatCount: 40,
                renewalDate: '2026-11-30',
                autoRenew: true,
              }}
              onSubmit={(values) => setSubmitted(values)}
              onCancel={() => setSubmitted(null)}
            />
          </CardContent>
        </Card>
        {submitted ? (
          <pre
            data-testid="schema-form-output"
            style={{
              margin: 0,
              padding: '0.875rem',
              borderRadius: 'var(--ar-radius-md)',
              background: 'var(--ar-surface)',
              border: '1px solid var(--ar-border)',
              fontSize: '0.75rem',
              overflow: 'auto',
            }}
          >
            {JSON.stringify(submitted, null, 2)}
          </pre>
        ) : null}
      </div>
    );
  },
};

export const EmptyForValidationDemo: Story = {
  render: () => {
    const [submitted, setSubmitted] = useState<Record<string, unknown> | null>(null);
    const { name, vendor, seatCount, renewalDate, autoRenew } = LICENSE_FIELDS;
    return (
      <div style={{ maxWidth: 520 }}>
        <Card>
          <CardContent>
            <SchemaForm
              fields={{ name, vendor, seatCount, renewalDate, autoRenew }}
              columns={1}
              showClear
              submitLabel="Save license"
              onSubmit={(values) => setSubmitted(values)}
            />
          </CardContent>
        </Card>
        {submitted ? <pre data-testid="validation-output">{JSON.stringify(submitted)}</pre> : null}
      </div>
    );
  },
};

function CostCenterRenderer({ id, value, onChange, onBlur, error, disabled }: FieldRendererProps) {
  return (
    <Input
      id={id}
      value={typeof value === 'string' ? value : ''}
      onValueChange={(v) => onChange(v.toUpperCase())}
      onBlur={onBlur}
      placeholder="CC-4000"
      invalid={Boolean(error)}
      disabled={disabled}
    />
  );
}

export const AsyncOptionsAndCustomRegistry: Story = {
  render: () => {
    const fields: FormFieldMap = {
      vendorId: {
        item: 'Vendor (loaded asynchronously)',
        formType: 'select_basic',
        required: true,
        loadOptions: async () => [
          { value: 'adobe', label: 'Adobe Systems' },
          { value: 'datadog', label: 'Datadog' },
          { value: 'okta', label: 'Okta' },
        ],
      },
      costCenter: {
        item: 'Cost center (custom registry renderer)',
        formType: 'cost_center',
        required: true,
      },
    };

    return (
      <div style={{ maxWidth: 460 }}>
        <Card>
          <CardContent>
            <SchemaForm
              fields={fields}
              submitLabel="Assign budget"
              fieldRegistry={{ cost_center: CostCenterRenderer }}
              onSubmit={() => {}}
            />
          </CardContent>
        </Card>
      </div>
    );
  },
};

export const MissingPermissions: Story = {
  render: () => (
    <div style={{ maxWidth: 460 }}>
      <Card>
        <CardContent>
          <SchemaForm
            fields={{
              name: {
                item: 'License name',
                formType: 'input',
                required: true,
                explicitPermission: 'licenses:write',
              },
            }}
            permissions={{ canDo: () => false }}
            onSubmit={() => {}}
          />
        </CardContent>
      </Card>
    </div>
  ),
};
