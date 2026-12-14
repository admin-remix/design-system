import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox, CheckboxGroup } from '../react/components/checkbox';
import {
  Combobox,
  ComboboxContent,
  ComboboxControl,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from '../react/components/combobox';
import { DateField } from '../react/components/date-picker';
import { Field, FieldDescription, FieldError, FieldLabel } from '../react/components/field';
import { Input, InputClear, InputGroup } from '../react/components/input';
import { RadioGroup, RadioGroupItem } from '../react/components/radio-group';
import { SimpleSelect } from '../react/components/select';
import { Switch } from '../react/components/switch';
import { Textarea } from '../react/components/textarea';

const meta: Meta = {
  title: 'Primitives/Form Controls',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

const VENDORS = [
  { value: 'adobe', label: 'Adobe Systems' },
  { value: 'figma', label: 'Figma' },
  { value: 'github', label: 'GitHub Enterprise' },
  { value: 'jetbrains', label: 'JetBrains' },
  { value: 'slack', label: 'Slack Technologies' },
];

export const TextAndFieldStates: Story = {
  render: () => {
    const [assetTag, setAssetTag] = useState('AR-2026-00412');
    return (
      <div style={{ display: 'grid', gap: '1rem', maxWidth: 460 }}>
        <Field name="assetTag">
          <FieldLabel required>Asset tag</FieldLabel>
          <InputGroup>
            <Input
              value={assetTag}
              onValueChange={setAssetTag}
              placeholder="e.g. AR-2026-00001"
            />
            <InputClear aria-label="Clear asset tag" />
          </InputGroup>
          <FieldDescription>Unique barcode identifier synced to inventory scans.</FieldDescription>
        </Field>

        <Field name="serialNumber" invalid>
          <FieldLabel required>Serial number</FieldLabel>
          <Input invalid defaultValue="BAD" />
          <FieldError>Serial number must be at least 8 alphanumeric characters.</FieldError>
        </Field>

        <Field name="notes">
          <FieldLabel>Procurement notes</FieldLabel>
          <Textarea
            rows={3}
            defaultValue="Includes AppleCare+ for 3 years under FY26 IT Hardware budget."
          />
        </Field>
      </div>
    );
  },
};

export const SelectionAndChoices: Story = {
  render: () => {
    const [vendor, setVendor] = useState('figma');
    const [comboVendor, setComboVendor] = useState<string | null>('adobe');
    const [autoRenew, setAutoRenew] = useState(true);
    const [notifyOwner, setNotifyOwner] = useState(true);
    const [billingCycle, setBillingCycle] = useState('annual');
    const [renewalDate, setRenewalDate] = useState<string | null>('2026-11-30');

    return (
      <div style={{ display: 'grid', gap: '1.25rem', maxWidth: 520 }}>
        <Field name="vendor">
          <FieldLabel>Vendor (Select)</FieldLabel>
          <SimpleSelect
            value={vendor}
            onValueChange={setVendor}
            options={VENDORS}
            placeholder="Choose a vendor…"
          />
        </Field>

        <Field name="vendorSearch">
          <FieldLabel>Vendor lookup (Combobox)</FieldLabel>
          <Combobox
            value={comboVendor}
            onValueChange={(val) => setComboVendor(typeof val === 'string' ? val : null)}
          >
            <ComboboxControl>
              <ComboboxInput placeholder="Search vendors…" />
              <ComboboxTrigger aria-label="Toggle vendor list" />
            </ComboboxControl>
            <ComboboxContent>
              <ComboboxList>
                {VENDORS.map((v) => (
                  <ComboboxItem key={v.value} value={v.value}>
                    {v.label}
                  </ComboboxItem>
                ))}
                <ComboboxEmpty>No matching vendors</ComboboxEmpty>
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </Field>

        <Field name="renewalDate">
          <FieldLabel>Renewal date (DatePicker)</FieldLabel>
          <DateField value={renewalDate} onValueChange={setRenewalDate} />
          <FieldDescription>Selected ISO date: {renewalDate ?? 'none'}</FieldDescription>
        </Field>

        <CheckboxGroup aria-label="License options">
          <Checkbox
            checked={autoRenew}
            onCheckedChange={(checked) => setAutoRenew(checked === true)}
            label="Enable auto-renewal"
            description="Automatically issue a renewal reminder 30 days before expiration."
          />
          <Checkbox
            checked="indeterminate"
            label="Apply department-wide default"
            description="Mixed state across selected seats."
          />
        </CheckboxGroup>

        <Switch
          checked={notifyOwner}
          onCheckedChange={setNotifyOwner}
          label="Notify license owner on seat reclamation"
        />

        <RadioGroup
          value={billingCycle}
          onValueChange={(val) => {
            if (val) setBillingCycle(val);
          }}
          aria-label="Billing cycle"
        >
          <RadioGroupItem value="annual" label="Annual contract" description="Billed once per fiscal year." />
          <RadioGroupItem value="monthly" label="Monthly seats" description="Flexible seat count adjusted monthly." />
        </RadioGroup>
      </div>
    );
  },
};
