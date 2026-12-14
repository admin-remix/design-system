import {
  DEFAULT_PALETTE,
  DEFAULT_WARM_ACCENT,
  PALETTE_IDS,
  WARM_ACCENTS,
  type Mode,
  type PaletteId,
  type WarmAccentId,
} from './tokens.ts';

export const DEFAULT_MODE: Mode = 'light';

export { DEFAULT_PALETTE, DEFAULT_WARM_ACCENT };

export function isMode(value: unknown): value is Mode {
  return value === 'light' || value === 'dark';
}

export function isPalette(value: unknown): value is PaletteId {
  return typeof value === 'string' && (PALETTE_IDS as readonly string[]).includes(value);
}

export function isWarmAccent(value: unknown): value is WarmAccentId {
  return typeof value === 'string' && (WARM_ACCENTS as readonly string[]).includes(value);
}

/** `?theme=dark` previews dark mode without a deploy. Light is the default. */
export function resolveMode(params: URLSearchParams): Mode {
  const mode = params.get('theme');
  return isMode(mode) ? mode : DEFAULT_MODE;
}

/** `?palette=warm` previews the warm paper set. Harbor is the default. */
export function resolvePalette(params: URLSearchParams): PaletteId {
  const palette = params.get('palette');
  return isPalette(palette) ? palette : DEFAULT_PALETTE;
}

/** `?accent=clay|ink|sage` under warm. Clay is the default warm accent. */
export function resolveWarmAccent(params: URLSearchParams): WarmAccentId {
  const accent = params.get('accent');
  return isWarmAccent(accent) ? accent : DEFAULT_WARM_ACCENT;
}
