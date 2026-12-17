/**
 * Timezone-safe date parsing (#444).
 * ISO date strings (`YYYY-MM-DD`) are parsed as local midnight so UTC offsets
 * never shift a calendar date to the previous day.
 */
export function makeDate(input: string | Date): Date {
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

export function formatYmd(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function toDateInputValue(input: string | Date | null | undefined): string {
  if (!input) return '';
  if (typeof input === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(input.trim())) {
    return input.trim();
  }
  const date = makeDate(input);
  if (Number.isNaN(date.getTime())) return '';
  return formatYmd(date);
}

export function firstCharUpperName(key: string): string {
  const spaced = key
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .trim();
  if (!spaced) return key;
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

export function fixPermissionModelName(modelName: string): string {
  const clean = modelName.trim();
  if (!clean) return clean;
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

export function defaultFormatError(err: unknown): string {
  if (!err) return 'An unexpected error occurred.';
  if (typeof err === 'string') return err;
  if (typeof err === 'object') {
    const record = err as Record<string, unknown>;
    if (Array.isArray(record.graphQLErrors) && record.graphQLErrors.length > 0) {
      const first = record.graphQLErrors[0] as Record<string, unknown> | undefined;
      if (typeof first?.message === 'string' && first.message) return first.message;
    }
    if (typeof record.message === 'string' && record.message) return record.message;
  }
  return 'An unexpected error occurred.';
}
