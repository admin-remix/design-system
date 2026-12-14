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

export interface PaletteSeed {
  id: string;
  name: string;
  summary: string;
  /** Hue and chroma used to tint the neutral grays. */
  neutral: { hue: number; chroma: number };
  /** Darkest text and inverse surfaces. */
  ink: string;
  /** AdminRemix base action color. Product accents sit beside it. */
  brand: string;
  products: Record<Exclude<AccentId, 'adminremix'>, string>;
  /** Mesh / aurora gradient stops (brand-agnostic atmosphere). */
  mesh: {
    indigo: string;
    violet: string;
    cyan: string;
    coral: string;
  };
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
  /** Coral Ink — links, coral text, primary buttons with white label on light. */
  brand: SHUFFLE.coral600,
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

function neutral(seed: PaletteSeed, l: number, chromaScale = 1): string {
  return oklchToHex({ l, c: seed.neutral.chroma * chromaScale, h: seed.neutral.hue });
}

function roleSet(solidSeed: string, mode: Mode, surfaces: string[], ink: string): RoleSet {
  const base = hexToOklch(solidSeed);
  const on = readableOn(solidSeed, '#ffffff', ink);
  const solid = ensureContrast(solidSeed, on, 4.5);
  const awayFromOn = on === '#ffffff' ? -0.06 : 0.06;
  const hover = ensureContrast(shiftLightness(solid, base.l < 0.3 ? -awayFromOn : awayFromOn), on, 4.5);
  const text = surfaces.reduce((color, surface) => ensureContrast(color, surface, 4.5), solid);
  const soft =
    mode === 'light'
      ? oklchToHex({ l: 0.962, c: Math.min(0.04, base.c * 0.3), h: base.h })
      : oklchToHex({ l: 0.27, c: Math.min(0.06, base.c * 0.45), h: base.h });
  const softText = ensureContrast(text, soft, 4.5);
  const border =
    mode === 'light'
      ? oklchToHex({ l: 0.86, c: Math.min(0.09, base.c * 0.55), h: base.h })
      : oklchToHex({ l: 0.4, c: Math.min(0.1, base.c * 0.6), h: base.h });
  return { solid, hover, on, text, soft, softText, border };
}

export function semanticColors(seed: PaletteSeed, mode: Mode): SemanticColors {
  const light = mode === 'light';
  const bg = light ? SHUFFLE.cream50 : SHUFFLE.night900;
  const bgSubtle = light ? mix(SHUFFLE.cream50, 0.55, SHUFFLE.white) : neutral(seed, 0.18, 1.4);
  // App chrome defaults toward Linear/Attio neutrals (near-white canvas, zinc hairlines).
  // Marketing Shuffle cream remains on `--ar-bg` for brand surfaces.
  const bgApp = light ? '#fafafa' : '#120e22';
  const surface = light ? SHUFFLE.white : neutral(seed, 0.2, 1.4);
  const surfaceSubtle = light ? '#f4f4f5' : neutral(seed, 0.225, 1.4);
  const surfaceMuted = light ? '#f4f4f5' : neutral(seed, 0.24, 1.3);
  const surfaceSunken = light ? '#f4f4f5' : neutral(seed, 0.145, 1.4);
  const border = light ? '#e4e4e7' : neutral(seed, 0.3, 1.4);
  const borderSubtle = light ? '#f4f4f5' : neutral(seed, 0.25, 1.2);
  const borderStrong = light ? '#d4d4d8' : neutral(seed, 0.4, 1.4);
  const borderInput = ensureContrast(light ? '#d4d4d8' : neutral(seed, 0.5, 1.3), surface, 3);
  const text = light ? seed.ink : SHUFFLE.cream50;
  let textMuted = ensureContrast(light ? neutral(seed, 0.42, 1.6) : neutral(seed, 0.78, 1.0), bgSubtle, 4.5);
  textMuted = ensureContrast(textMuted, surfaceSunken, 4.5);
  textMuted = ensureContrast(textMuted, surfaceMuted, 4.5);
  let textSubtle = ensureContrast(light ? neutral(seed, 0.5, 1.6) : neutral(seed, 0.7, 1.0), bgSubtle, 4.5);
  textSubtle = ensureContrast(textSubtle, surfaceSunken, 4.5);
  textSubtle = ensureContrast(textSubtle, surfaceMuted, 4.5);
  const inverseBg = light ? seed.ink : SHUFFLE.cream50;
  const inverseSurface = light ? shiftLightness(seed.ink, 0.07) : mix(SHUFFLE.cream50, 0.08, SHUFFLE.apricot300);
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
  // Coral Ink solid / Coral Deep hover / white label — pinned for AA (brand.json).
  const brandSoft = roleSet(SHUFFLE.coral600, mode, roleSurfaces, seed.ink);
  const brandTextSeed = light ? SHUFFLE.coral600 : SHUFFLE.coral500;
  const brand: RoleSet = {
    solid: SHUFFLE.coral600,
    hover: SHUFFLE.coral700,
    on: SHUFFLE.white,
    text: ensureContrast(brandTextSeed, glowPeak, 4.5),
    soft: brandSoft.soft,
    softText: ensureContrast(light ? SHUFFLE.coral600 : SHUFFLE.coral500, brandSoft.soft, 4.5),
    border: brandSoft.border,
  };
  const products = {
    adminremix: brand,
    assetremix: roleSet(seed.products.assetremix, mode, roleSurfaces, seed.ink),
    'chromebook-getter': roleSet(seed.products['chromebook-getter'], mode, roleSurfaces, seed.ink),
    mes: roleSet(seed.products.mes, mode, roleSurfaces, seed.ink),
  };
  const status = Object.fromEntries(
    Object.entries(STATUS_SEEDS).map(([key, value]) => [key, roleSet(value, mode, roleSurfaces, seed.ink)]),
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
    `--ar-inverse-bg: ${colors.inverseBg};`,
    `--ar-inverse-surface: ${colors.inverseSurface};`,
    `--ar-inverse-text: ${colors.inverseText};`,
    `--ar-inverse-muted: ${colors.inverseMuted};`,
    `--ar-inverse-border: ${colors.inverseBorder};`,
    `--ar-focus: ${colors.focus};`,
    `--ar-app-focus: ${colors.appFocus};`,
    ...roleVars('--ar-action', colors.action),
    ...roleVars('--ar-action-info', colors.actionInfo),
    ...roleVars('--ar-brand', colors.brand),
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
  return parts.join('\n');
}

export interface ContrastCheck {
  mode: Mode;
  pair: string;
  ratio: number;
  min: number;
}

/** Every foreground and background pairing the components use, with its WCAG AA minimum. */
export function contrastChecks(): ContrastCheck[] {
  const checks: ContrastCheck[] = [];
  for (const mode of ['light', 'dark'] as Mode[]) {
    const c = semanticColors(PALETTE, mode);
    const add = (pair: string, fg: string, bg: string, min = 4.5) =>
      checks.push({ mode, pair, ratio: contrastRatio(fg, bg), min });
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
      add(`focus on ${name}`, c.focus, bg, 3);
      add(`appFocus on ${name}`, c.appFocus, bg, 3);
    }
    add('borderInput on surface', c.borderInput, c.surface, 3);
    add('text on hero glow', c.text, c.glowPeak);
    add('textMuted on hero glow', c.textMuted, c.glowPeak);
    add('brand.text on hero glow', c.brand.text, c.glowPeak);
    add('inverseText on inverseBg', c.inverseText, c.inverseBg);
    add('inverseMuted on inverseBg', c.inverseMuted, c.inverseBg);
    add('inverseMuted on inverseSurface', c.inverseMuted, c.inverseSurface);
    const roles: [string, RoleSet][] = [
      ['action', c.action],
      ['actionInfo', c.actionInfo],
      ['brand', c.brand],
      ...ACCENTS.map((id) => [id, c.products[id]] as [string, RoleSet]),
      ...Object.entries(c.status),
    ];
    for (const [name, role] of roles) {
      add(`${name}.on on ${name}.solid`, role.on, role.solid);
      add(`${name}.on on ${name}.hover`, role.on, role.hover);
      add(`${name}.text on surface`, role.text, c.surface);
      add(`${name}.text on bgSubtle`, role.text, c.bgSubtle);
      add(`${name}.text on bgApp`, role.text, c.bgApp);
      add(`${name}.text on surfaceSubtle`, role.text, c.surfaceSubtle);
      add(`${name}.text on surfaceMuted`, role.text, c.surfaceMuted);
      add(`${name}.text on surfaceSunken`, role.text, c.surfaceSunken);
      add(`${name}.softText on ${name}.soft`, role.softText, role.soft);
    }
  }
  return checks;
}
