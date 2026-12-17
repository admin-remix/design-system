// @vitest-environment jsdom
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  SchemaForm,
  buildClearedValues,
  buildZodSchema,
  filterEligibleFunds,
  makeDate,
  type FormFieldMap,
} from '../react/components/schema-form';

afterEach(() => {
  cleanup();
});

const licenseFields: FormFieldMap = {
  name: { item: 'License Name', formType: 'input', required: true, minLength: 2 },
  email: { item: 'Vendor Email', formType: 'input', isEmail: true },
  seats: { item: 'Seat Count', formType: 'number', required: true, min: 1 },
  startDate: { item: 'Start Date', formType: 'datepicker', required: true },
  endDate: { item: 'End Date', formType: 'datepicker', minDateField: 'startDate' },
  autoRenew: { item: 'Auto-renew', formType: 'checkbox', defaultValue: true },
};

describe('SchemaForm validation, regression guards, registry, and async options', () => {
  it('parses ISO dates timezone-safely (#444) and filters eligible funds', () => {
    const date = makeDate('2026-06-15');
    expect(date.getFullYear()).toBe(2026);
    expect(date.getMonth()).toBe(5);
    expect(date.getDate()).toBe(15);

    const eligible = filterEligibleFunds(
      [
        { id: 'f1', name: 'IT FY26', amount: 5000, startDate: '2026-01-01', endDate: '2026-12-31' },
        { id: 'f2', name: 'Too Small', amount: 100, startDate: '2026-01-01', endDate: '2026-12-31' },
        { id: 'f3', name: 'Expired', amount: 9000, startDate: '2025-01-01', endDate: '2025-12-31' },
      ],
      '2026-06-15',
      1200,
    );
    expect(eligible.map((f) => f.id)).toEqual(['f1']);
  });

  it('validates required fields, email, whole numbers, and cross-field dates', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(<SchemaForm fields={licenseFields} onSubmit={onSubmit} />);

    // Submit empty form -> inline validation errors.
    await user.click(screen.getByTestId('schema-form-submit'));
    expect(await screen.findByText('License Name is required')).toBeInTheDocument();
    expect(screen.getByText('Seat Count is required')).toBeInTheDocument();
    expect(screen.getByText('Start Date is required')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();

    // Fill invalid email & endDate before startDate.
    await user.type(screen.getByLabelText(/License Name/i), 'Zoom');
    await user.type(screen.getByLabelText(/Vendor Email/i), 'not-an-email');
    await user.type(screen.getByLabelText(/Seat Count/i), '10');
    await user.type(screen.getByLabelText(/Start Date/i), '2026-08-10');
    await user.type(screen.getByLabelText(/End Date/i), '2026-08-01');
    await user.click(screen.getByTestId('schema-form-submit'));

    expect(await screen.findByText('Vendor Email must be a valid email address')).toBeInTheDocument();
    expect(screen.getByText('End Date cannot be before Start Date')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();

    // Fix errors -> submits coerced values.
    await user.clear(screen.getByLabelText(/Vendor Email/i));
    await user.type(screen.getByLabelText(/Vendor Email/i), 'billing@zoom.us');
    await user.clear(screen.getByLabelText(/End Date/i));
    await user.type(screen.getByLabelText(/End Date/i), '2027-08-10');
    await user.click(screen.getByTestId('schema-form-submit'));

    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith({
        name: 'Zoom',
        email: 'billing@zoom.us',
        seats: 10,
        startDate: '2026-08-10',
        endDate: '2027-08-10',
        autoRenew: true,
      }),
    );
  });

  it('resets checkboxes to false on Clear (#287) and blocks double-submit', async () => {
    const user = userEvent.setup();
    const cleared = buildClearedValues(licenseFields);
    expect(cleared.autoRenew).toBe(false);

    let resolveSubmit!: () => void;
    const onSubmit = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveSubmit = resolve;
        }),
    );

    render(
      <SchemaForm
        fields={{
          title: { item: 'Title', formType: 'input', required: true },
          active: { item: 'Active', formType: 'checkbox', defaultValue: true },
        }}
        onSubmit={onSubmit}
      />,
    );

    const checkbox = screen.getByRole('checkbox', { name: 'Active' });
    expect(checkbox).toHaveAttribute('aria-checked', 'true');

    await user.click(screen.getByRole('button', { name: 'Clear' }));
    expect(checkbox).toHaveAttribute('aria-checked', 'false');

    await user.type(screen.getByLabelText(/Title/i), 'Slack');
    const submitBtn = screen.getByTestId('schema-form-submit');
    await user.click(submitBtn);
    await user.click(submitBtn);
    expect(onSubmit).toHaveBeenCalledTimes(1);
    resolveSubmit();
  });

  it('supports custom fieldRegistry renderers, async loadOptions, and decoupled permissions', async () => {
    const loadOptions = vi.fn().mockResolvedValue([
      { value: '1', label: 'North High' },
      { value: '2', label: 'South Middle' },
    ]);

    const { rerender } = render(
      <SchemaForm
        fields={{
          locationId: {
            item: 'Location',
            formType: 'select',
            modelName: 'location',
            loadOptions,
          },
          tagCode: {
            item: 'Asset Tag',
            formType: 'assetTag',
          },
        }}
        fieldRegistry={{
          assetTag: ({ id, value, onChange }) => (
            <input
              id={id}
              data-testid="custom-asset-tag"
              value={String(value ?? '')}
              onChange={(e) => onChange(e.target.value.toUpperCase())}
            />
          ),
        }}
        onSubmit={vi.fn()}
      />,
    );

    expect(screen.getByTestId('custom-asset-tag')).toBeInTheDocument();
    await waitFor(() => expect(loadOptions).toHaveBeenCalledWith(''));

    // Missing permission shows banner.
    rerender(
      <SchemaForm
        fields={{
          vendorId: { item: 'Vendor', formType: 'select', modelName: 'vendor' },
        }}
        permissions={{ canDo: () => false }}
        onSubmit={vi.fn()}
      />,
    );
    expect(screen.getByTestId('form-missing-permissions')).toHaveTextContent('readVendors');

    // Direct zod-builder unit check.
    const schema = buildZodSchema({
      seats: { item: 'Seats', formType: 'number', decimal: false },
    });
    expect(schema.safeParse({ seats: '3.5' }).success).toBe(false);
    expect(schema.safeParse({ seats: '4' }).success).toBe(true);
  });
});
