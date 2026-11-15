import { readdirSync, readFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { contrastRatio, hexToOklch, oklchToHex } from '../src/color';
import { resolveMode } from '../src/theme';
import { PALETTE, contrastChecks, renderTokensCss } from '../src/tokens';

describe('color math', () => {
  it('matches the WCAG reference ratios', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(contrastRatio('#767676', '#ffffff')).toBeCloseTo(4.54, 2);
  });

  it('round-trips hex through OKLCH', () => {
    for (const hex of ['#f46d1f', '#0b1a30', '#6e56cf', '#ffffff']) {
      expect(oklchToHex(hexToOklch(hex))).toBe(hex);
    }
  });
});

describe('design tokens', () => {
  it('meet WCAG AA for every pairing in light and dark', () => {
    const failures = contrastChecks()
      .filter((check) => check.ratio < check.min)
      .map((check) => `${check.mode} ${check.pair}: ${check.ratio.toFixed(2)} < ${check.min}`);
    expect(failures).toEqual([]);
  });

  it('keeps the committed tokens.css in sync with tokens.ts', () => {
    const committed = readFileSync(new URL('../styles/tokens.css', import.meta.url), 'utf8');
    expect(committed).toBe(renderTokensCss());
  });

  it('ships Harbor only, as light on :root and dark under data-theme', () => {
    const css = renderTokensCss();
    expect(PALETTE.id).toBe('harbor');
    expect(css).toContain(":root,\n[data-theme='light'] {\n  color-scheme: light;");
    expect(css).toContain("[data-theme='dark'] {\n  color-scheme: dark;");
    expect(css).not.toContain('data-palette');
    for (const accent of ['assetremix', 'chromebook-getter', 'mes']) {
      expect(css).toContain(`[data-accent='${accent}']`);
    }
  });

  it('defaults to light and honors only a valid ?theme=', () => {
    expect(resolveMode(new URLSearchParams())).toBe('light');
    expect(resolveMode(new URLSearchParams('theme=dark'))).toBe('dark');
    expect(resolveMode(new URLSearchParams('theme=sepia&palette=signal'))).toBe('light');
  });

  it('imports nothing outside the package', () => {
    const packageRoot = fileURLToPath(new URL('..', import.meta.url));
    const allowed = (source: string, file: string) => {
      if (
        source.startsWith('node:') ||
        source.startsWith('astro') ||
        source.startsWith('@fontsource-variable/') ||
        source === 'vitest' ||
        source === 'jsdom' ||
        source.startsWith('@types/')
      ) {
        return true;
      }
      // UI SDK stays internal to sealed adapters and the styles bridge.
      if (source.startsWith('@ui-sdk/')) {
        const rel = relative(packageRoot, file).replaceAll('\\', '/');
        return /^(web|vue|styles|tests)\//.test(rel);
      }
      return false;
    };
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        if (entry.name === 'node_modules' || entry.name === 'showcase' || entry.name === '.agents' || entry.name === '.cursor') continue;
        const path = resolve(dir, entry.name);
        if (entry.isDirectory()) walk(path);
        else if (/\.(astro|css|js|mjs|ts)$/.test(entry.name)) files.push(path);
      }
    };
    walk(packageRoot);
    const specifier = /(?:from\s+|import\s+|@import\s+)['"]([^'"]+)['"]/g;
    const outside = files.flatMap((file) =>
      [...readFileSync(file, 'utf8').matchAll(specifier)].flatMap((match) => {
        const source = match[1];
        if (source.startsWith('.')) {
          const rel = relative(packageRoot, resolve(dirname(file), source));
          return rel.startsWith('..') ? [`${relative(packageRoot, file)} -> ${source}`] : [];
        }
        return allowed(source, file) ? [] : [`${relative(packageRoot, file)} -> ${source}`];
      }),
    );
    expect(outside).toEqual([]);
  });
});
