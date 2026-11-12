export interface Oklch {
  l: number;
  c: number;
  h: number;
}

type Rgb = [number, number, number];

function srgbToLinear(value: number): number {
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function linearToSrgb(value: number): number {
  return value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055;
}

export function hexToRgb(hex: string): Rgb {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? [...clean].map((char) => char + char).join('') : clean.slice(0, 6);
  const value = Number.parseInt(full, 16);
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
}

export function rgbToHex(rgb: Rgb): string {
  return `#${rgb
    .map((channel) =>
      Math.round(Math.min(1, Math.max(0, channel)) * 255)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
}

export function hexToOklch(hex: string): Oklch {
  const [r, g, b] = hexToRgb(hex).map(srgbToLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const c = Math.hypot(A, B);
  const h = ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360;
  return { l: L, c, h };
}

function oklchToLinear({ l, c, h }: Oklch): Rgb {
  const rad = (h * Math.PI) / 180;
  const A = c * Math.cos(rad);
  const B = c * Math.sin(rad);
  const l1 = (l + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m1 = (l - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s1 = (l - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return [
    4.0767416621 * l1 - 3.3077115913 * m1 + 0.2309699292 * s1,
    -1.2684380046 * l1 + 2.6097574011 * m1 - 0.3413193965 * s1,
    -0.0041960863 * l1 - 0.7034186147 * m1 + 1.707614701 * s1,
  ];
}

/** Converts to hex, reducing chroma until the color fits in sRGB. */
export function oklchToHex(color: Oklch): string {
  let c = color.c;
  for (let i = 0; i < 40; i += 1) {
    const linear = oklchToLinear({ ...color, c });
    if (linear.every((channel) => channel >= -0.0005 && channel <= 1.0005)) {
      return rgbToHex(linear.map(linearToSrgb) as Rgb);
    }
    c *= 0.92;
  }
  return rgbToHex(oklchToLinear({ ...color, c: 0 }).map(linearToSrgb) as Rgb);
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map(srgbToLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Moves lightness toward black or white until the color reaches the target ratio on the background. */
export function ensureContrast(hex: string, background: string, target: number): string {
  if (contrastRatio(hex, background) >= target) return hex;
  const base = hexToOklch(hex);
  const darker = relativeLuminance(background) > 0.18;
  for (let step = 1; step <= 100; step += 1) {
    const l = darker ? base.l - step * 0.01 : base.l + step * 0.01;
    const candidate = oklchToHex({ ...base, l: Math.min(1, Math.max(0, l)) });
    if (contrastRatio(candidate, background) >= target) return candidate;
  }
  return darker ? '#000000' : '#ffffff';
}

/** Picks the more readable of two foregrounds for a solid fill. */
export function readableOn(fill: string, light = '#ffffff', dark = '#0b1220'): string {
  return contrastRatio(light, fill) >= contrastRatio(dark, fill) ? light : dark;
}

export function withAlpha(hex: string, alpha: number): string {
  const channel = Math.round(Math.min(1, Math.max(0, alpha)) * 255)
    .toString(16)
    .padStart(2, '0');
  return `${hex.slice(0, 7)}${channel}`;
}

/** The opaque color of `top` at `alpha` painted over `bottom`. */
export function mix(top: string, alpha: number, bottom: string): string {
  const a = Math.min(1, Math.max(0, alpha));
  const t = hexToRgb(top);
  const b = hexToRgb(bottom);
  return rgbToHex([0, 1, 2].map((i) => t[i] * a + b[i] * (1 - a)) as Rgb);
}

export function shiftLightness(hex: string, delta: number, chromaScale = 1): string {
  const base = hexToOklch(hex);
  return oklchToHex({ l: Math.min(1, Math.max(0, base.l + delta)), c: base.c * chromaScale, h: base.h });
}
