import type { Mode } from './tokens.ts';

export const DEFAULT_MODE: Mode = 'light';

export function isMode(value: unknown): value is Mode {
  return value === 'light' || value === 'dark';
}

/** `?theme=dark` previews dark mode without a deploy. Light is the default. */
export function resolveMode(params: URLSearchParams): Mode {
  const mode = params.get('theme');
  return isMode(mode) ? mode : DEFAULT_MODE;
}
