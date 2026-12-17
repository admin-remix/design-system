import {
  contrastRatio,
  ensureContrast,
  hexToOklch,
  mix,
  oklchToHex,
  readableOn,
  shiftLightness,
  withAlpha,
} from './color.ts';

export const ACCENTS = ['adminremix', 'assetremix', 'chromebook-getter', 'mes'] as const;
export type AccentId = (typeof ACCENTS)[number];

export const ACCENT_NAMES: Record<AccentId, string> = {
  adminremix: 'AdminRemix',
  assetremix: 'AssetRemix',
  'chromebook-getter': 'Chromebook Getter',
  mes: 'Meet Enhancement Suite',
};

/** Opt-in warm paper palette. Harbor remains the default on :root. */
export const PALETTE_IDS = ['harbor', 'warm'] as const;
export type PaletteId = (typeof PALETTE_IDS)[number];
export const DEFAULT_PALETTE: PaletteId = 'harbor';

/** Accents for `data-palette='warm'`. Same neutrals; one muted primary each. */
export const WARM_ACCENTS = ['clay', 'ink', 'sage'] as const;
export type WarmAccentId = (typeof WARM_ACCENTS)[number];
export const DEFAULT_WARM_ACCENT: WarmAccentId = 'ink';

export const WARM_ACCENT_NAMES: Record<WarmAccentId, string> = {
  clay: 'Clay',
  ink: 'Ink',
  sage: 'Sage',
};

export interface BrandPin {
  solid: string;
  hover: string;
  on: string;
  textLight: string;
  textDark: string;
}

export interface PaletteSeed {
  id: string;
  name: string;
  summary: string;
  /** Hue and chroma used to tint the neutral grays. */
  neutral: { hue: number; chroma: number };
  /** Darkest text and inverse surfaces. */
  ink: string;
  /** Light mode page background. */
  paper: string;
  /** Dark mode page background. */
  canvas: string;
  /** AdminRemix base action color. Product accents sit beside it. */
  brand: string;
  /** When set, brand solid/hover/on are fixed (Shuffle Coral Ink). */
  brandPin?: BrandPin;
  products: Record<Exclude<AccentId, 'adminremix'>, string>;
  /** Mesh / aurora gradient stops (brand-agnostic atmosphere). */
  mesh: {
    indigo: string;
    violet: string;
    cyan: string;
    coral: string;
  };
  /** Status seeds override (warm uses slate info, not ultraviolet). */
  status?: Partial<Record<'success' | 'warning' | 'danger' | 'info', string>>;
}

/** Shuffle brand tokens (version C). coral-500 is display/mark only on light. */
export const SHUFFLE = {
  coral500: '#FF5A5F',
  coral600: '#CC3339',
  coral700: '#B42A30',
  violet500: '#6B5CFF',
  violet300: '#9D93FF',
  night900: '#17122B',
  apricot300: '#FFB27A',
  cream50: '#FFF4EA',
  white: '#FFFFFF',
} as const;

/**
 * Harbor: Night Vinyl ink, Coral Ink actions, and Stripe-style mesh rebuilt
 * from Ultraviolet / Apricot / Remix Coral.
 */
export const PALETTE = {
  id: 'harbor',
  name: 'Harbor',
  summary: 'Shuffle brand — Night Vinyl, Coral Ink, Ultraviolet–Apricot–Coral mesh.',
  neutral: { hue: 265, chroma: 0.02 },
  ink: SHUFFLE.night900,
  paper: SHUFFLE.cream50,
  canvas: SHUFFLE.night900,
  /** Coral Ink — links, coral text, primary buttons with white label on light. */
  brand: SHUFFLE.coral600,
  brandPin: {
    solid: SHUFFLE.coral600,
    hover: SHUFFLE.coral700,
    on: SHUFFLE.white,
    textLight: SHUFFLE.coral600,
    textDark: SHUFFLE.coral500,
  },
  products: {
    assetremix: SHUFFLE.violet500,
    'chromebook-getter': SHUFFLE.coral600,
    mes: SHUFFLE.violet500,
  },
  mesh: {
    indigo: SHUFFLE.violet500,
    violet: SHUFFLE.violet300,
    cyan: SHUFFLE.apricot300,
    coral: SHUFFLE.coral500,
  },
} as const satisfies PaletteSeed;

/**
 * Warm paper seeds — our own ivory / ink / muted accent take. Not Anthropic hexes.
 * Opt-in via `data-palette='warm'`; Harbor stays default.
 */
export const WARM = {
  paper: '#F6F3EE',
  ink: '#1A1814',
  clay: '#B65A3C',
  charcoal: '#3A3530',
  sage: '#5F6B45',
  info: '#4A5D73',
  apricot: '#E8A06A',
} as const;

export const WARM_PALETTE = {
  id: 'warm',
  name: 'Warm Paper',
  summary: 'Ivory paper, warm near-black ink, default charcoal accent (ink); clay and sage remain options.',
  neutral: { hue: 55, chroma: 0.016 },
  ink: WARM.ink,
  paper: WARM.paper,
  canvas: WARM.ink,
  brand: WARM.charcoal,
  products: {
    assetremix: WARM.charcoal,
    'chromebook-getter': WARM.sage,
    mes: WARM.clay,
  },
  mesh: {
    indigo: WARM.charcoal,
    violet: WARM.clay,
    cyan: WARM.apricot,
    coral: WARM.sage,
  },
  status: {
    danger: SHUFFLE.coral700,
    info: WARM.info,
  },
} as const satisfies PaletteSeed;

export const WARM_ACCENT_SEEDS: Record<WarmAccentId, string> = {
  clay: WARM.clay,
  ink: WARM.charcoal,
  sage: WARM.sage,
};

export type Mode = 'light' | 'dark';

const STATUS_SEEDS = {
  success: '#16a34a',
  warning: '#d97706',
  danger: SHUFFLE.coral700,
  info: SHUFFLE.violet500,
} as const;

/**
 * Product application action seeds (AssetRemix violet/purple family + info blue).
 * Red/coral is strictly reserved for destructive actions (`status.danger`) and validation errors.
 */
export const APP_SEEDS = {
  action: '#7957d5',
  actionInfo: '#116fd6',
} as const;


export interface RoleSet {
  solid: string;
  hover: string;
  on: string;
  text: string;
  soft: string;
  softText: string;
  border: string;
}

export interface SemanticColors {
  bg: string;
  bgSubtle: string;
  bgApp: string;
  surface: string;
  surfaceSubtle: string;
  surfaceMuted: string;
  surfaceSunken: string;
  border: string;
  borderSubtle: string;
  borderStrong: string;
  borderInput: string;
  text: string;
  textMuted: string;
  textSubtle: string;
  /** Disabled control label — AA against content surfaces (not opacity-only). */
  textDisabled: string;
  inverseBg: string;
  inverseSurface: string;
  inverseText: string;
  inverseMuted: string;
  inverseBorder: string;
  focus: string;
  appFocus: string;
  action: RoleSet;
  actionInfo: RoleSet;
  brand: RoleSet;
  products: Record<AccentId, RoleSet>;
  status: Record<keyof typeof STATUS_SEEDS, RoleSet>;
  glowA: string;
  glowB: string;
  glowC: string;
  /** Opaque color at the strongest point of glowA over bg. */
  glowPeak: string;
  shadowColor: string;
  meshIndigo: string;
  meshViolet: string;
  meshCyan: string;
  meshCoral: string;
  glass: string;
  glassBorder: string;
}

export interface WarmSemanticColors extends SemanticColors {
  warmAccents: Record<WarmAccentId, RoleSet>;
}

function neutral(seed: PaletteSeed, l: number, chromaScale = 1): string {
  return oklchToHex({ l, c: seed.neutral.chroma * chromaScale, h: seed.neutral.hue });
}

function roleSet(solidSeed: string, mode: Mode, surfaces: string[], ink: string): RoleSet {
  const base = hexToOklch(solidSeed);
  const on = readableOn(solidSeed, '#ffffff', ink);
  const solid = ensureContrast(solidSeed, on, 4.5);
  const awayFromOn = on === '#ffffff' ? -0.06 : 0.06;
  const hover = ensureContrast(shiftLightness(solid, base.l < 0.3 ? -awayFromOn : awayFromOn), on, 4.5);
  const textOnSurfaces = surfaces.reduce((color, surface) => ensureContrast(color, surface, 4.5), solid);
  const soft =
    mode === 'light'
      ? oklchToHex({ l: 0.962, c: Math.min(0.04, base.c * 0.3), h: base.h })
      : oklchToHex({ l: 0.27, c: Math.min(0.06, base.c * 0.45), h: base.h });
  // Pills / selected nav often paint role.text on role.soft — keep both AA.
  const softText = ensureContrast(textOnSurfaces, soft, 4.5);
  const text = ensureContrast(textOnSurfaces, soft, 4.5);
  const border =
    mode === 'light'
      ? oklchToHex({ l: 0.86, c: Math.min(0.09, base.c * 0.55), h: base.h })
      : oklchToHex({ l: 0.4, c: Math.min(0.1, base.c * 0.6), h: base.h });
  return { solid, hover, on, text, soft, softText, border };
}

function buildBrand(
  seed: PaletteSeed,
  mode: Mode,
  roleSurfaces: string[],
  glowPeak: string,
): RoleSet {
  const light = mode === 'light';
  if (seed.brandPin) {
    const pin = seed.brandPin;
    const brandSoft = roleSet(pin.solid, mode, roleSurfaces, seed.ink);
    const brandTextSeed = light ? pin.textLight : pin.textDark;
    const text = ensureContrast(
      ensureContrast(brandTextSeed, glowPeak, 4.5),
      brandSoft.soft,
      4.5,
    );
    return {
      solid: pin.solid,
      hover: pin.hover,
      on: pin.on,
      text,
      soft: brandSoft.soft,
      softText: ensureContrast(brandTextSeed, brandSoft.soft, 4.5),
      border: brandSoft.border,
    };
  }
  const brand = roleSet(seed.brand, mode, roleSurfaces, seed.ink);
  return {
    ...brand,
    text: ensureContrast(ensureContrast(brand.text, glowPeak, 4.5), brand.soft, 4.5),
  };
}

export function semanticColors(seed: PaletteSeed, mode: Mode): SemanticColors {
  const light = mode === 'light';
  const paper = seed.paper;
  const canvas = seed.canvas;
  const bg = light ? paper : canvas;
  const bgSubtle = light ? mix(paper, 0.55, SHUFFLE.white) : neutral(seed, 0.18, 1.4);
  const harborApp = seed.id === 'harbor';
  // Harbor product chrome: Linear/Attio zinc neutrals. Warm/other palettes keep paper-tinted surfaces.
  const bgApp = harborApp
    ? (light ? '#fafafa' : '#120e22')
    : (light ? mix(paper, 0.2, SHUFFLE.white) : neutral(seed, 0.16, 1.4));
  const surface = light ? SHUFFLE.white : neutral(seed, 0.2, 1.4);
  const surfaceSubtle = harborApp
    ? (light ? '#f4f4f5' : neutral(seed, 0.225, 1.4))
    : (light ? mix(paper, 0.35, SHUFFLE.white) : neutral(seed, 0.225, 1.4));
  const surfaceMuted = harborApp
    ? (light ? '#f4f4f5' : neutral(seed, 0.24, 1.3))
    : (light ? mix(paper, 0.45, SHUFFLE.white) : neutral(seed, 0.24, 1.3));
  const sunkenMix = seed.id === 'harbor' ? SHUFFLE.apricot300 : seed.mesh.cyan;
  const surfaceSunken = light ? mix(sunkenMix, 0.12, paper) : neutral(seed, 0.145, 1.4);
  const border = harborApp
    ? (light ? '#e4e4e7' : neutral(seed, 0.3, 1.4))
    : (light ? neutral(seed, 0.88) : neutral(seed, 0.3, 1.4));
  const borderSubtle = harborApp
    ? (light ? '#f4f4f5' : neutral(seed, 0.25, 1.2))
    : (light ? neutral(seed, 0.92) : neutral(seed, 0.25, 1.2));
  const borderStrong = harborApp
    ? (light ? '#d4d4d8' : neutral(seed, 0.4, 1.4))
    : (light ? neutral(seed, 0.8) : neutral(seed, 0.4, 1.4));
  const borderInput = ensureContrast(
    harborApp
      ? (light ? '#d4d4d8' : neutral(seed, 0.5, 1.3))
      : (light ? neutral(seed, 0.68) : neutral(seed, 0.5, 1.3)),
    surface,
    3,
  );
  const text = light ? seed.ink : paper;
  let textMuted = ensureContrast(light ? neutral(seed, 0.42, 1.6) : neutral(seed, 0.78, 1.0), bgSubtle, 4.5);
  textMuted = ensureContrast(textMuted, surfaceSunken, 4.5);
  textMuted = ensureContrast(textMuted, surfaceMuted, 4.5);
  let textSubtle = ensureContrast(light ? neutral(seed, 0.5, 1.6) : neutral(seed, 0.7, 1.0), bgSubtle, 4.5);
  textSubtle = ensureContrast(textSubtle, surfaceSunken, 4.5);
  textSubtle = ensureContrast(textSubtle, surfaceMuted, 4.5);
  let textDisabled = ensureContrast(light ? neutral(seed, 0.55, 1.2) : neutral(seed, 0.62, 1.0), surface, 4.5);
  textDisabled = [bg, bgSubtle, bgApp, surfaceSubtle, surfaceMuted, surfaceSunken].reduce(
    (color, next) => ensureContrast(color, next, 4.5),
    textDisabled,
  );
  const inverseBg = light ? seed.ink : paper;
  const inverseSurface = light
    ? shiftLightness(seed.ink, 0.07)
    : mix(paper, 0.08, seed.id === 'harbor' ? SHUFFLE.apricot300 : seed.mesh.cyan);
  const inverseText = light ? SHUFFLE.white : seed.ink;
  const inverseMuted = ensureContrast(
    ensureContrast(light ? neutral(seed, 0.78) : neutral(seed, 0.4, 1.4), inverseBg, 4.5),
    inverseSurface,
    4.5,
  );
  const inverseBorder = light ? shiftLightness(seed.ink, 0.16) : neutral(seed, 0.82, 0.5);

  const glowBase = seed.mesh.indigo;
  const glowAlpha = light ? 0.26 : 0.34;
  const glowPeak = mix(glowBase, glowAlpha, bg);
  const roleSurfaces = [bgSubtle, bgApp, surface, surfaceSubtle, surfaceMuted, surfaceSunken, bg];
  const action = roleSet(APP_SEEDS.action, mode, roleSurfaces, seed.ink);
  const actionInfo = roleSet(APP_SEEDS.actionInfo, mode, roleSurfaces, seed.ink);
  const brand = buildBrand(seed, mode, roleSurfaces, glowPeak);
  const products = {
    adminremix: brand,
    assetremix: roleSet(seed.products.assetremix, mode, roleSurfaces, seed.ink),
    'chromebook-getter': roleSet(seed.products['chromebook-getter'], mode, roleSurfaces, seed.ink),
    mes: roleSet(seed.products.mes, mode, roleSurfaces, seed.ink),
  };
  const statusSeeds = { ...STATUS_SEEDS, ...seed.status };
  const status = Object.fromEntries(
    Object.entries(statusSeeds).map(([key, value]) => [key, roleSet(value, mode, roleSurfaces, seed.ink)]),
  ) as SemanticColors['status'];

  return {
    bg,
    bgSubtle,
    bgApp,
    surface,
    surfaceSubtle,
    surfaceMuted,
    surfaceSunken,
    border,
    borderSubtle,
    borderStrong,
    borderInput,
    text,
    textMuted,
    textSubtle,
    textDisabled,
    inverseBg,
    inverseSurface,
    inverseText,
    inverseMuted,
    inverseBorder,
    focus: brand.text,
    appFocus: action.text,
    action,
    actionInfo,
    brand,
    products,
    status,
    glowA: withAlpha(seed.mesh.indigo, glowAlpha),
    glowPeak,
    glowB: withAlpha(seed.mesh.cyan, light ? 0.22 : 0.26),
    glowC: withAlpha(seed.mesh.coral, light ? 0.2 : 0.24),
    shadowColor: light ? seed.ink : '#000000',
    meshIndigo: seed.mesh.indigo,
    meshViolet: seed.mesh.violet,
    meshCyan: seed.mesh.cyan,
    meshCoral: seed.mesh.coral,
    glass: light ? withAlpha(SHUFFLE.white, 0.78) : withAlpha(neutral(seed, 0.2, 1.4), 0.78),
    glassBorder: light ? withAlpha(SHUFFLE.white, 0.55) : withAlpha(SHUFFLE.white, 0.12),
  };
}

export function warmSemanticColors(mode: Mode): WarmSemanticColors {
  const base = semanticColors(WARM_PALETTE, mode);
  const roleSurfaces = [base.bgSubtle, base.surface, base.surfaceSubtle, base.surfaceSunken, base.bg];
  // Dark soft chips / pills scrape AA at ~4.5 — require a clearer floor.
  const softMin = mode === 'dark' ? 5.5 : 4.5;
  const warmAccents = Object.fromEntries(
    WARM_ACCENTS.map((id) => {
      let role = roleSet(WARM_ACCENT_SEEDS[id], mode, roleSurfaces, WARM_PALETTE.ink);
      if (id === 'ink' && mode === 'dark') {
        // Inverted primary (Linear/Vercel): ivory fill + near-black label so the
        // CTA reads as the loudest control, not a mid-grey disabled chrome.
        const on: string = WARM_PALETTE.ink;
        let solid: string = WARM_PALETTE.paper;
        let hover: string = shiftLightness(WARM_PALETTE.paper, -0.05);
        solid = ensureContrast(solid, on, 7);
        hover = ensureContrast(hover, on, 7);
        if (hexToOklch(hover).l >= hexToOklch(solid).l) {
          hover = ensureContrast(shiftLightness(solid, -0.04), on, 7);
        }
        role = {
          ...role,
          solid,
          hover,
          on,
          text: ensureContrast(role.text, base.glowPeak, 4.5),
        };
      } else {
        // Primary fills: 3:1 vs page in light. Non-ink dark accents stay 4.5:1
        // so selected/primary reads louder than outlined peers.
        const fillMin = mode === 'dark' ? 4.5 : 3;
        const solid = ensureContrast(role.solid, base.bg, fillMin);
        const hover = ensureContrast(role.hover, base.bg, fillMin);
        // Light ink: charcoal fill + ivory label (never near-black on charcoal).
        const onLight = id === 'ink' ? WARM_PALETTE.paper : '#ffffff';
        role = {
          ...role,
          solid,
          hover,
          on: readableOn(solid, onLight, WARM_PALETTE.ink),
          text: ensureContrast(role.text, base.glowPeak, 4.5),
        };
        role.on = readableOn(role.solid, onLight, WARM_PALETTE.ink);
        if (id === 'ink' && mode === 'light') {
          role.on = WARM_PALETTE.paper;
        }
        // Primary / selected label AAA floor (7:1) for ink; AA for other accents.
        const onMin = id === 'ink' ? 7 : 4.5;
        role.solid = ensureContrast(role.solid, role.on, onMin);
        role.hover = ensureContrast(role.hover, role.on, onMin);
        role.hover = ensureContrast(role.hover, base.bg, fillMin);
      }
      // Soft current-page chips / nav: 5.5:1 in dark, AA in light; ink nav-current AAA.
      const inkSoftMin = id === 'ink' ? 7 : softMin;
      role.softText = ensureContrast(role.softText, role.soft, inkSoftMin);
      role.text = ensureContrast(role.text, role.soft, inkSoftMin);
      return [id, role];
    }),
  ) as Record<WarmAccentId, RoleSet>;

  // Destructive solid buttons: AAA label contrast in both modes (warm only).
  const danger = { ...base.status.danger };
  danger.on = readableOn(danger.solid, '#ffffff', WARM_PALETTE.ink);
  danger.solid = ensureContrast(danger.solid, danger.on, 7);
  danger.hover = ensureContrast(danger.hover, danger.on, 7);
  if (hexToOklch(danger.hover).l === hexToOklch(danger.solid).l) {
    const delta = hexToOklch(danger.on).l > 0.5 ? -0.05 : 0.05;
    danger.hover = ensureContrast(shiftLightness(danger.solid, delta), danger.on, 7);
  }
  danger.softText = ensureContrast(danger.softText, danger.soft, softMin);
  danger.text = ensureContrast(danger.text, danger.soft, softMin);

  const status = Object.fromEntries(
    Object.entries(base.status).map(([key, role]) => {
      if (key === 'danger') return [key, danger];
      const next = { ...role };
      next.softText = ensureContrast(next.softText, next.soft, softMin);
      next.text = ensureContrast(next.text, next.soft, softMin);
      return [key, next];
    }),
  ) as SemanticColors['status'];

  return {
    ...base,
    status,
    brand: warmAccents.ink,
    focus: warmAccents.ink.text,
    warmAccents,
  };
}

export const typeScale = {
  xs: ['0.75rem', '1.5'],
  sm: ['0.875rem', '1.5'],
  base: ['1rem', '1.6'],
  lg: ['1.125rem', '1.55'],
  xl: ['1.375rem', '1.4'],
  '2xl': ['1.75rem', '1.28'],
  '3xl': ['2.25rem', '1.18'],
  '4xl': ['clamp(2.5rem, 1.9rem + 2vw, 3.25rem)', '1.08'],
  '5xl': ['clamp(3.25rem, 2.2rem + 3.2vw, 4.5rem)', '1.02'],
  '6xl': ['clamp(3.75rem, 2.4rem + 4vw, 5.5rem)', '1'],
} as const;

export const space = {
  0: '0',
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
  20: '5rem',
  24: '6rem',
  32: '8rem',
} as const;

/** 6–8px product radius scale (Linear / Attio / shadcn-adjacent). */
export const radius = {
  xs: '4px',
  sm: '6px',
  md: '8px',
  lg: '10px',
  xl: '12px',
  '2xl': '16px',
  full: '9999px',
} as const;

/** Product UI motion: 150ms ease for interactive chrome. */
export const motion = {
  duration: { fast: '150ms', base: '150ms', slow: '250ms', drift: '18s' },
  ease: {
    out: 'cubic-bezier(0.16, 1, 0.3, 1)',
    inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
    spring: 'cubic-bezier(0.22, 1, 0.36, 1)',
    /** Alias used by app chrome transitions. */
    ease: 'ease',
  },
} as const;

export const fonts = {
  sans: "'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  display: "'Bricolage Grotesque', 'Inter', ui-sans-serif, system-ui, sans-serif",
  /** Optional heading pairing — apps may point `--ar-font-display` at this. Inter stays default. */
  serif: "'Literata', 'Source Serif 4', Georgia, 'Times New Roman', serif",
  mono: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
} as const;

function roleVars(prefix: string, role: RoleSet): string[] {
  return [
    `${prefix}: ${role.solid};`,
    `${prefix}-hover: ${role.hover};`,
    `${prefix}-on: ${role.on};`,
    `${prefix}-text: ${role.text};`,
    `${prefix}-soft: ${role.soft};`,
    `${prefix}-soft-text: ${role.softText};`,
    `${prefix}-border: ${role.border};`,
  ];
}

function layeredShadow(color: string, mode: Mode): Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', string> {
  // Minimal elevation — hairline borders carry hierarchy more than shadows.
  const a = (n: number) => withAlpha(color, mode === 'light' ? n : n * 1.5);
  return {
    xs: `0 1px 2px ${a(0.04)}`,
    sm: `0 1px 2px ${a(0.05)}`,
    md: `0 2px 8px ${a(0.06)}`,
    lg: `0 4px 16px ${a(0.08)}`,
    xl: `0 8px 24px ${a(0.1)}`,
  };
}

function shuffleVars(): string[] {
  return [
    `--ar-coral-500: ${SHUFFLE.coral500};`,
    `--ar-coral-600: ${SHUFFLE.coral600};`,
    `--ar-coral-700: ${SHUFFLE.coral700};`,
    `--ar-violet-500: ${SHUFFLE.violet500};`,
    `--ar-violet-300: ${SHUFFLE.violet300};`,
    `--ar-night-900: ${SHUFFLE.night900};`,
    `--ar-apricot-300: ${SHUFFLE.apricot300};`,
    `--ar-cream-50: ${SHUFFLE.cream50};`,
  ];
}

function colorVars(colors: SemanticColors, mode: Mode): string[] {
  const shadows = layeredShadow(colors.shadowColor, mode);
  return [
    `color-scheme: ${mode};`,
    ...shuffleVars(),
    `--ar-bg: ${colors.bg};`,
    `--ar-bg-subtle: ${colors.bgSubtle};`,
    `--ar-bg-app: ${colors.bgApp};`,
    `--ar-surface: ${colors.surface};`,
    `--ar-surface-subtle: ${colors.surfaceSubtle};`,
    `--ar-surface-muted: ${colors.surfaceMuted};`,
    `--ar-surface-sunken: ${colors.surfaceSunken};`,
    `--ar-border: ${colors.border};`,
    `--ar-border-subtle: ${colors.borderSubtle};`,
    `--ar-border-strong: ${colors.borderStrong};`,
    `--ar-border-input: ${colors.borderInput};`,
    `--ar-text: ${colors.text};`,
    `--ar-text-muted: ${colors.textMuted};`,
    `--ar-text-subtle: ${colors.textSubtle};`,
    `--ar-text-disabled: ${colors.textDisabled};`,
    `--ar-inverse-bg: ${colors.inverseBg};`,
    `--ar-inverse-surface: ${colors.inverseSurface};`,
    `--ar-inverse-text: ${colors.inverseText};`,
    `--ar-inverse-muted: ${colors.inverseMuted};`,
    `--ar-inverse-border: ${colors.inverseBorder};`,
    `--ar-focus: ${colors.focus};`,
    `--ar-app-focus: ${colors.appFocus};`,
    ...roleVars('--ar-brand', colors.brand),
    ...roleVars('--ar-action', colors.action),
    ...roleVars('--ar-action-info', colors.actionInfo),
    ...ACCENTS.flatMap((id) => roleVars(`--ar-product-${id}`, colors.products[id])),
    ...Object.entries(colors.status).flatMap(([key, role]) => roleVars(`--ar-${key}`, role)),
    `--ar-glow-a: ${colors.glowA};`,
    `--ar-glow-b: ${colors.glowB};`,
    `--ar-glow-c: ${colors.glowC};`,
    `--ar-mesh-indigo: ${colors.meshIndigo};`,
    `--ar-mesh-violet: ${colors.meshViolet};`,
    `--ar-mesh-cyan: ${colors.meshCyan};`,
    `--ar-mesh-coral: ${colors.meshCoral};`,
    `--ar-glass: ${colors.glass};`,
    `--ar-glass-border: ${colors.glassBorder};`,
    `--ar-shadow-xs: ${shadows.xs};`,
    `--ar-shadow-sm: ${shadows.sm};`,
    `--ar-shadow-md: ${shadows.md};`,
    `--ar-shadow-lg: ${shadows.lg};`,
    `--ar-shadow-xl: ${shadows.xl};`,
    `--ar-gradient-brand: linear-gradient(135deg, ${colors.meshIndigo}, ${colors.meshViolet} 40%, ${colors.meshCoral});`,
    `--ar-gradient-text: linear-gradient(105deg, ${colors.meshIndigo} 0%, ${colors.meshViolet} 35%, ${colors.meshCoral} 70%, ${colors.meshCyan} 100%);`,
    `--ar-gradient-cta: linear-gradient(120deg, ${colors.inverseBg} 0%, color-mix(in oklab, ${colors.meshIndigo} 35%, ${colors.inverseBg}) 55%, color-mix(in oklab, ${colors.meshCoral} 28%, ${colors.inverseBg}) 100%);`,
  ];
}

function block(selector: string, lines: string[]): string {
  return `${selector} {\n${lines.map((line) => `  ${line}`).join('\n')}\n}\n`;
}

export function renderTokensCss(): string {
  const scale = [
    `--ar-font-sans: ${fonts.sans};`,
    `--ar-font-display: ${fonts.display};`,
    `--ar-font-serif: ${fonts.serif};`,
    `--ar-font-mono: ${fonts.mono};`,
    ...Object.entries(typeScale).flatMap(([key, [size, lineHeight]]) => [
      `--ar-text-${key}: ${size};`,
      `--ar-leading-${key}: ${lineHeight};`,
    ]),
    `--ar-tracking-tight: -0.04em;`,
    `--ar-tracking-wide: 0.06em;`,
    ...Object.entries(space).map(([key, value]) => `--ar-space-${key}: ${value};`),
    ...Object.entries(radius).map(([key, value]) => `--ar-radius-${key}: ${value};`),
    ...Object.entries(motion.duration).map(([key, value]) => `--ar-duration-${key}: ${value};`),
    `--ar-ease-out: ${motion.ease.out};`,
    `--ar-ease-in-out: ${motion.ease.inOut};`,
    `--ar-ease-spring: ${motion.ease.spring};`,
    `--ar-ease: ${motion.ease.ease};`,
    `--ar-container: 1160px;`,
    `--ar-container-narrow: 720px;`,
    `--ar-gutter: 1.5rem;`,
    `--ar-header-height: 52px;`,
    `--ar-sidebar-width: 240px;`,
    `--ar-sidebar-collapsed: 56px;`,
    `--ar-topbar-height: 52px;`,
    `--ar-drawer-max-width: 420px;`,
  ];
  const parts = [
    '/* Generated by scripts/build-tokens.ts from src/tokens.ts. Do not edit by hand. */\n',
    block(':root', scale),
  ];
  const light = semanticColors(PALETTE, 'light');
  const dark = semanticColors(PALETTE, 'dark');
  parts.push(block(":root,\n[data-theme='light']", colorVars(light, 'light')));
  parts.push(block("[data-theme='dark']", colorVars(dark, 'dark')));

  const suffixes = ['', '-hover', '-on', '-text', '-soft', '-soft-text', '-border'] as const;
  const roleValues = (role: RoleSet) => [role.solid, role.hover, role.on, role.text, role.soft, role.softText, role.border];
  // Each accent carries literal values for both modes. Custom properties inherit as computed values,
  // so a nested data-theme can pick the nearest accent in its own mode from these.
  for (const id of ACCENTS) {
    const selector = id === 'adminremix' ? ":root,\n[data-accent='adminremix']" : `[data-accent='${id}']`;
    const literals = (mode: Mode, role: RoleSet) =>
      roleValues(role).map((value, i) => `--ar-accent-${mode}${suffixes[i]}: ${value};`);
    parts.push(block(selector, [...literals('light', light.products[id]), ...literals('dark', dark.products[id])]));
  }
  const pick = (mode: Mode) => suffixes.map((suffix) => `--ar-accent${suffix}: var(--ar-accent-${mode}${suffix});`);
  parts.push(block(":root,\n[data-theme='light']", pick('light')));
  parts.push(block("[data-theme='dark']", pick('dark')));
  for (const id of ACCENTS) {
    parts.push(
      block(
        `[data-accent='${id}']`,
        suffixes.map((suffix) => `--ar-accent${suffix}: var(--ar-product-${id}${suffix});`),
      ),
    );
  }

  // Opt-in warm paper. Higher-specificity selectors beat Harbor theme/accent rules.
  const warmLight = warmSemanticColors('light');
  const warmDark = warmSemanticColors('dark');
  const warmColorLines = (colors: WarmSemanticColors, mode: Mode) => [
    ...colorVars(colors, mode),
    ...WARM_ACCENTS.flatMap((id) => roleVars(`--ar-warm-${id}`, colors.warmAccents[id])),
  ];
  parts.push(
    block(
      "[data-palette='warm'],\n[data-palette='warm'][data-theme='light']",
      warmColorLines(warmLight, 'light'),
    ),
  );
  parts.push(block("[data-palette='warm'][data-theme='dark']", warmColorLines(warmDark, 'dark')));

  const warmLiterals = (mode: Mode, role: RoleSet) =>
    roleValues(role).map((value, i) => `--ar-accent-${mode}${suffixes[i]}: ${value};`);
  // Default warm accent is ink when palette=warm without data-accent (or with ink).
  parts.push(
    block(`[data-palette='warm']:not([data-accent]),\n[data-palette='warm'][data-accent='ink']`, [
      ...warmLiterals('light', warmLight.warmAccents.ink),
      ...warmLiterals('dark', warmDark.warmAccents.ink),
    ]),
  );
  for (const id of WARM_ACCENTS) {
    if (id === 'ink') continue;
    parts.push(
      block(`[data-palette='warm'][data-accent='${id}']`, [
        ...warmLiterals('light', warmLight.warmAccents[id]),
        ...warmLiterals('dark', warmDark.warmAccents[id]),
      ]),
    );
  }
  parts.push(block("[data-palette='warm'],\n[data-palette='warm'][data-theme='light']", pick('light')));
  parts.push(block("[data-palette='warm'][data-theme='dark']", pick('dark')));
  // Remap after pick so warm accents beat Harbor product [data-accent] rules.
  // Brand + focus follow the selected accent so links and rings match primary actions.
  const followAccent = (id: WarmAccentId) => [
    ...suffixes.map((suffix) => `--ar-accent${suffix}: var(--ar-warm-${id}${suffix});`),
    ...suffixes.map((suffix) => `--ar-brand${suffix}: var(--ar-warm-${id}${suffix});`),
    `--ar-focus: var(--ar-warm-${id}-text);`,
  ];
  for (const id of WARM_ACCENTS) {
    parts.push(block(`[data-palette='warm'][data-accent='${id}']`, followAccent(id)));
  }
  parts.push(block(`[data-palette='warm']:not([data-accent])`, followAccent(DEFAULT_WARM_ACCENT)));

  return parts.join('\n');
}

export interface ContrastCheck {
  palette: PaletteId;
  mode: Mode;
  pair: string;
  ratio: number;
  min: number;
}

function pushContrastChecks(
  checks: ContrastCheck[],
  palette: PaletteId,
  mode: Mode,
  c: SemanticColors,
  extraRoles: [string, RoleSet][] = [],
): void {
  const add = (pair: string, fg: string, bg: string, min = 4.5) =>
    checks.push({ palette, mode, pair, ratio: contrastRatio(fg, bg), min });
  // Warm dark soft chips scraped AA at ~4.5; require a clearer soft-fill floor.
  const softFloor = palette === 'warm' && mode === 'dark' ? 5.5 : 4.5;
  for (const [name, bg] of Object.entries({
    bg: c.bg,
    bgSubtle: c.bgSubtle,
    bgApp: c.bgApp,
    surface: c.surface,
    surfaceSubtle: c.surfaceSubtle,
    surfaceMuted: c.surfaceMuted,
    surfaceSunken: c.surfaceSunken,
  })) {
    add(`text on ${name}`, c.text, bg);
    add(`textMuted on ${name}`, c.textMuted, bg);
    add(`textSubtle on ${name}`, c.textSubtle, bg);
    add(`textDisabled on ${name}`, c.textDisabled, bg);
    add(`focus on ${name}`, c.focus, bg, 3);
    add(`appFocus on ${name}`, c.appFocus, bg, 3);
    add(`brand.text (link) on ${name}`, c.brand.text, bg);
  }
  add('borderInput on surface', c.borderInput, c.surface, 3);
  add('text on hero glow', c.text, c.glowPeak);
  add('textMuted on hero glow', c.textMuted, c.glowPeak);
  add('brand.text on hero glow', c.brand.text, c.glowPeak);
  add('inverseText on inverseBg', c.inverseText, c.inverseBg);
  add('inverseMuted on inverseBg', c.inverseMuted, c.inverseBg);
  add('inverseMuted on inverseSurface', c.inverseMuted, c.inverseSurface);
  const roles: [string, RoleSet][] = [
    ...(palette === 'harbor'
      ? ([['action', c.action], ['actionInfo', c.actionInfo]] as [string, RoleSet][])
      : []),
    ['brand', c.brand],
    ...extraRoles,
    ...Object.entries(c.status),
  ];
  for (const [name, role] of roles) {
    add(`${name}.on on ${name}.solid`, role.on, role.solid);
    add(`${name}.on on ${name}.hover`, role.on, role.hover);
    add(`${name}.text on surface`, role.text, c.surface);
    add(`${name}.text on bg`, role.text, c.bg);
    add(`${name}.text on bgSubtle`, role.text, c.bgSubtle);
    add(`${name}.text on bgApp`, role.text, c.bgApp);
    add(`${name}.text on surfaceSubtle`, role.text, c.surfaceSubtle);
    add(`${name}.text on surfaceMuted`, role.text, c.surfaceMuted);
    add(`${name}.text on surfaceSunken`, role.text, c.surfaceSunken);
    add(`${name}.text on ${name}.soft`, role.text, role.soft, softFloor);
    add(`${name}.softText on ${name}.soft`, role.softText, role.soft, softFloor);
  }
}

/** Every foreground and background pairing the components use, with its WCAG AA minimum. */
export function contrastChecks(): ContrastCheck[] {
  const checks: ContrastCheck[] = [];
  for (const mode of ['light', 'dark'] as Mode[]) {
    const harbor = semanticColors(PALETTE, mode);
    pushContrastChecks(
      checks,
      'harbor',
      mode,
      harbor,
      ACCENTS.map((id) => [id, harbor.products[id]] as [string, RoleSet]),
    );
    const warm = warmSemanticColors(mode);
    pushContrastChecks(
      checks,
      'warm',
      mode,
      warm,
      WARM_ACCENTS.map((id) => [id, warm.warmAccents[id]] as [string, RoleSet]),
    );
    // Warm primary fills must stay 3:1 against the page (control edge / non-text).
    for (const id of WARM_ACCENTS) {
      const role = warm.warmAccents[id];
      const fillMin = mode === 'dark' ? 4.5 : 3;
      checks.push({
        palette: 'warm',
        mode,
        pair: `${id}.solid on bg`,
        ratio: contrastRatio(role.solid, warm.bg),
        min: fillMin,
      });
      checks.push({
        palette: 'warm',
        mode,
        pair: `${id}.hover on bg`,
        ratio: contrastRatio(role.hover, warm.bg),
        min: fillMin,
      });
      checks.push({
        palette: 'warm',
        mode,
        pair: `${id}.solid on surface`,
        ratio: contrastRatio(role.solid, warm.surface),
        min: fillMin,
      });
    }
    const ink = warm.warmAccents.ink;
    // Selected accent pill / primary label (AAA).
    checks.push({
      palette: 'warm',
      mode,
      pair: 'selected.on on selected.solid (ink)',
      ratio: contrastRatio(ink.on, ink.solid),
      min: 7,
    });
    // Side-nav link text on surface (AA) — body text, not muted brand-link chrome.
    checks.push({
      palette: 'warm',
      mode,
      pair: 'nav.text on surface',
      ratio: contrastRatio(warm.text, warm.surface),
      min: 4.5,
    });
    checks.push({
      palette: 'warm',
      mode,
      pair: 'nav.current softText on soft (ink)',
      ratio: contrastRatio(ink.softText, ink.soft),
      min: 7,
    });
    checks.push({
      palette: 'warm',
      mode,
      pair: 'nav.current text on surfaceSunken',
      ratio: contrastRatio(warm.text, warm.surfaceSunken),
      min: 7,
    });
    // Disabled control label on disabled fill (AA).
    checks.push({
      palette: 'warm',
      mode,
      pair: 'disabled.text on surfaceSunken',
      ratio: contrastRatio(warm.textDisabled, warm.surfaceSunken),
      min: 4.5,
    });
    // Primary fill must stay distinct from the disabled fill (non-text).
    checks.push({
      palette: 'warm',
      mode,
      pair: 'ink.solid vs disabled surfaceSunken',
      ratio: contrastRatio(ink.solid, warm.surfaceSunken),
      min: mode === 'dark' ? 4.5 : 3,
    });

    pushComponentContrastChecks(checks, 'warm', mode, warm, ink);
  }
  return checks;
}

/**
 * Foreground/background pairs every Harbor button variant + common filled
 * surfaces (badge, chip, toast, tooltip, selected nav) resolve to via tokens.
 * Primary/destructive labels + selected/nav-current: AAA 7:1. Dark soft fills:
 * 5.5:1. Other text AA 4.5:1; focus non-text AA 3:1. No suppressions.
 */
function pushComponentContrastChecks(
  checks: ContrastCheck[],
  palette: PaletteId,
  mode: Mode,
  c: SemanticColors,
  primary: RoleSet,
): void {
  const add = (pair: string, fg: string, bg: string, min = 4.5) =>
    checks.push({ palette, mode, pair, ratio: contrastRatio(fg, bg), min });
  const softFloor = palette === 'warm' && mode === 'dark' ? 5.5 : 4.5;

  // Button — primary (default / loading spinner uses currentColor) — AAA
  add('button.primary.on on solid', primary.on, primary.solid, 7);
  add('button.primary.on on hover', primary.on, primary.hover, 7);
  add('button.primary.on on active(=hover)', primary.on, primary.hover, 7);
  // Button — secondary
  add('button.secondary.text on surfaceSunken', c.text, c.surfaceSunken);
  add('button.secondary.text on muted(hover)', c.text, c.surfaceSunken);
  // Button — outline / ghost (default + hover)
  add('button.outline.text on surface', c.text, c.surface);
  add('button.outline.text on bg', c.text, c.bg);
  add('button.ghost.text on surface', c.text, c.surface);
  add('button.ghost.text on surfaceSunken(hover)', c.text, c.surfaceSunken);
  // Button — destructive — AAA
  add('button.destructive.on on solid', c.status.danger.on, c.status.danger.solid, 7);
  add('button.destructive.on on hover', c.status.danger.on, c.status.danger.hover, 7);
  // Button — icon primary (same FG/BG as primary; AAA so dark mid-grey cannot scrape by)
  add('button.icon.primary.on on solid', primary.on, primary.solid, 7);
  // Button — disabled / loading (disabled fill)
  add('button.disabled.text on surfaceSunken', c.textDisabled, c.surfaceSunken);
  // Focus ring (non-text)
  add('button.focus ring on bg', c.focus, c.bg, 3);
  add('button.focus ring on surface', c.focus, c.surface, 3);

  // Badges / soft chips (status + accent)
  for (const [name, role] of [
    ['badge.accent', primary],
    ['badge.success', c.status.success],
    ['badge.warning', c.status.warning],
    ['badge.danger', c.status.danger],
    ['badge.info', c.status.info],
  ] as [string, RoleSet][]) {
    const floor = name === 'badge.accent' ? 7 : softFloor;
    add(`${name}.softText on soft`, role.softText, role.soft, floor);
  }
  add('badge.neutral.muted on surfaceSunken', c.textMuted, c.surfaceSunken);

  // Toast / tooltip (surface + inverse)
  add('toast.text on surface', c.text, c.surface);
  add('toast.muted on surface', c.textMuted, c.surface);
  add('tooltip.inverseText on inverseBg', c.inverseText, c.inverseBg);
  add('tooltip.inverseMuted on inverseBg', c.inverseMuted, c.inverseBg);
}
