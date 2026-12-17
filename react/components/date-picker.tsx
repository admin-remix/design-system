'use client';

import type { ComponentProps } from 'react';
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
  DatePickerTrigger as UiDatePickerTrigger,
} from '@ui-sdk/react/date-picker';
import { cn } from '../lib/cn';
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon, XIcon } from '../lib/icons';

export interface DatePickerProps extends Omit<ComponentProps<typeof UiDatePicker>, 'className'> {
  className?: string;
}

export function DatePicker({ className, ...props }: DatePickerProps) {
  return <UiDatePicker data-slot="date-picker" className={cn('ar-r-date-picker', className)} {...props} />;
}

export function DatePickerInput({
  className,
  ...props
}: Omit<ComponentProps<typeof UiDatePickerInput>, 'className'> & { className?: string }) {
  return (
    <UiDatePickerInput
      data-slot="date-picker-input"
      className={cn('ar-r-date-picker__input', className)}
      {...props}
    />
  );
}

export function DatePickerTrigger({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof UiDatePickerTrigger>, 'className'> & { className?: string }) {
  return (
    <UiDatePickerTrigger
      data-slot="date-picker-trigger"
      className={cn('ar-r-date-picker__trigger', className)}
      {...props}
    >
      {children ?? <CalendarIcon width={15} height={15} />}
    </UiDatePickerTrigger>
  );
}

export function DatePickerClear({
  className,
  children,
  'aria-label': ariaLabel = 'Clear date',
  ...props
}: Omit<ComponentProps<typeof UiDatePickerClear>, 'className'> & { className?: string }) {
  return (
    <UiDatePickerClear
      data-slot="date-picker-clear"
      aria-label={ariaLabel}
      className={cn('ar-r-combobox-clear', className)}
      {...props}
    >
      {children ?? <XIcon width={14} height={14} />}
    </UiDatePickerClear>
  );
}

export function DatePickerHint({
  className,
  ...props
}: Omit<ComponentProps<typeof UiDatePickerHint>, 'className'> & { className?: string }) {
  return (
    <UiDatePickerHint
      data-slot="date-picker-hint"
      className={cn('ar-r-field-description', className)}
      {...props}
    />
  );
}

export function DatePickerContent({
  className,
  sideOffset = 6,
  children,
  ...props
}: Omit<ComponentProps<typeof UiDatePickerContent>, 'className'> & { className?: string }) {
  return (
    <UiDatePickerContent
      data-slot="date-picker-content"
      sideOffset={sideOffset}
      className={cn('ar-r-popover-panel ar-r-calendar', className)}
      {...props}
    >
      {children ?? (
        <>
          <div className="ar-r-calendar__header">
            <CalendarPrevious className="ar-r-calendar__nav" aria-label="Previous month">
              <ChevronLeftIcon width={15} height={15} />
            </CalendarPrevious>
            <CalendarHeading className="ar-r-calendar__heading" />
            <CalendarNext className="ar-r-calendar__nav" aria-label="Next month">
              <ChevronRightIcon width={15} height={15} />
            </CalendarNext>
          </div>
          <CalendarGrid className="ar-r-calendar__grid">
            <CalendarWeekdays className="ar-r-calendar__weekdays">
              {(index) => <CalendarWeekday index={index} className="ar-r-calendar__weekday" />}
            </CalendarWeekdays>
            <CalendarWeeks className="ar-r-calendar__weeks">
              {(cell) => <CalendarDay value={cell.date} className="ar-r-calendar__day" />}
            </CalendarWeeks>
          </CalendarGrid>
        </>
      )}
    </UiDatePickerContent>
  );
}

export interface DateFieldProps {
  value?: string | null;
  defaultValue?: string;
  onValueChange?: (isoDate: string | null) => void;
  min?: string;
  max?: string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  invalid?: boolean;
  name?: string;
  id?: string;
  placeholder?: string;
  showHint?: boolean;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  className?: string;
}

export function DateField({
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
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  className,
}: DateFieldProps) {
  return (
    <DatePicker
      value={value === undefined ? undefined : value}
      defaultValue={defaultValue}
      onValueChange={(next) => {
        if (typeof next === 'string' || next === null) {
          onValueChange?.(next);
        }
      }}
      min={min}
      max={max}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      name={name}
      className={className}
    >
      <div className={cn('ar-r-date-picker__control', invalid && 'ar-r-input--invalid')}>
        <DatePickerInput
          id={id}
          placeholder={placeholder}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-invalid={invalid || undefined}
        />
        <DatePickerTrigger />
      </div>
      {showHint ? <DatePickerHint /> : null}
      <DatePickerContent />
    </DatePicker>
  );
}
