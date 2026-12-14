import { readdirSync, readFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { contrastRatio, hexToOklch, oklchToHex } from '../src/color';
import { resolveMode } from '../src/theme';
import { PALETTE, contrastChecks, radius, renderTokensCss } from '../src/tokens';

describe('color math', () => {
  it('matches the WCAG reference ratios', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(contrastRatio('#767676', '#ffffff')).toBeCloseTo(4.54, 2);
  });

  it('round-trips hex through OKLCH', () => {
    for (const hex of ['#cc3339', '#17122b', '#6b5cff', '#ffffff']) {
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
        source === 'vitest' ||
        source === 'jsdom' ||
        source === 'vite' ||
        source === '@playwright/test' ||
        source.startsWith('@types/')
      ) {
        return true;
      }
      // UI SDK stays internal to sealed adapters and the styles bridge.
      if (source.startsWith('@ui-sdk/')) {
        const rel = relative(packageRoot, file).replaceAll('\\', '/');
        return /^(web|vue|react|styles|tests)\//.test(rel);
      }
      // React library, Storybook stories, and React tests may import approved React runtime/UI deps.
      const rel = relative(packageRoot, file).replaceAll('\\', '/');
      if (/^(react|stories|\.storybook|tests|scripts|tsup\.config|vitest\.config|playwright\..*config|tailwind\.react\.config)/.test(rel)) {
        const reactAllowed = [
          'react',
          'react-dom',
          '@tanstack/react-table',
          '@tanstack/react-virtual',
          'react-hook-form',
          '@hookform/resolvers',
          'zod',
          'class-variance-authority',
          'clsx',
          'tailwind-merge',
          'lucide-react',
          '@testing-library/',
          '@storybook/',
          '@axe-core/playwright',
          '@vitejs/plugin-react',
          'tsup',
          'tailwindcss',
        ];
        if (reactAllowed.some((pkg) => source === pkg || source.startsWith(`${pkg}/`) || (pkg.endsWith('/') && source.startsWith(pkg)))) {
          return true;
        }
      }
      return false;
    };
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        if (
          entry.name === 'node_modules' ||
          entry.name === 'showcase' ||
          entry.name === 'dist' ||
          entry.name === 'storybook-static' ||
          entry.name === '.agents' ||
          entry.name === '.cursor'
        ) {
          continue;
        }
        const path = resolve(dir, entry.name);
        if (entry.isDirectory()) walk(path);
        else if (/\.(astro|css|js|mjs|ts|tsx)$/.test(entry.name)) files.push(path);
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

  it('ships 6–8px product radii, tight display tracking, and minimal shadows', () => {
    expect(Number.parseFloat(radius.sm)).toBe(6);
    expect(Number.parseFloat(radius.md)).toBe(8);
    expect(Number.parseFloat(radius.lg)).toBeGreaterThanOrEqual(8);
    expect(Number.parseFloat(radius.lg)).toBeLessThanOrEqual(12);
    expect(Number.parseFloat(radius['2xl'])).toBeGreaterThanOrEqual(16);
    expect(Number.parseFloat(radius['2xl'])).toBeLessThanOrEqual(28);
    const css = renderTokensCss();
    const tracking = Number(css.match(/--ar-tracking-tight:\s*(-?\d+(?:\.\d+)?)em/)?.[1]);
    expect(tracking).toBeLessThanOrEqual(-0.032);
    expect(css).toContain('--ar-duration-fast: 150ms');
    expect(css).toContain('--ar-ease:');
    for (const name of ['xs', 'sm', 'md']) {
      const layer = css.match(new RegExp(`--ar-shadow-${name}:\\s*([^;]+);`))?.[1] ?? '';
      expect(layer.length).toBeGreaterThan(0);
      // Minimal elevation — single soft layer, not stacked multi-shadow stacks.
      expect(layer.split(',').length).toBeLessThanOrEqual(2);
    }
    for (const token of [
      '--ar-mesh-indigo',
      '--ar-mesh-violet',
      '--ar-mesh-cyan',
      '--ar-mesh-coral',
      '--ar-gradient-brand',
      '--ar-gradient-text',
      '--ar-glass',
      '--ar-gutter',
      '--ar-coral-500',
      '--ar-coral-600',
      '--ar-coral-700',
      '--ar-violet-500',
      '--ar-violet-300',
      '--ar-night-900',
      '--ar-apricot-300',
      '--ar-cream-50',
    ]) {
      expect(css).toContain(token);
    }
    expect(css).toContain('--ar-coral-500: #FF5A5F');
    expect(css).toContain('--ar-coral-600: #CC3339');
    expect(css).toContain('--ar-night-900: #17122B');
    expect(css).toContain("'Bricolage Grotesque'");
    expect(css).toContain("'Inter'");
  });

  it('bridges Harbor onto UI SDK and ships the static marketing classes', () => {
    const read = (name: string) => readFileSync(new URL(`../styles/${name}`, import.meta.url), 'utf8');
    const index = read('index.css');
    expect(index.trimStart().startsWith('@layer ui-sdk;')).toBe(true);
    const order = [
      'fonts.css',
      'tokens.css',
      'base.css',
      'ui-bridge.css',
      "@ui-sdk/core/web.css' layer(ui-sdk)",
      'components.css',
      'motion.css',
    ];
    let at = -1;
    for (const part of order) {
      const next = index.indexOf(part);
      expect(next).toBeGreaterThan(at);
      at = next;
    }
    const bridge = read('ui-bridge.css');
    expect(bridge).toContain('[data-accent]');
    for (const pair of [
      ['--ui-background', '--ar-surface'],
      ['--ui-foreground', '--ar-text'],
      ['--ui-primary', '--ar-accent'],
      ['--ui-primary-foreground', '--ar-accent-on'],
      ['--ui-ring', '--ar-focus'],
      ['--ui-destructive', '--ar-danger-text'],
    ]) {
      expect(bridge).toContain(`${pair[0]}: var(${pair[1]})`);
    }
    const components = read('components.css');
    for (const name of [
      '.ar-hero',
      '.ar-feature-grid',
      '.ar-card',
      '.ar-pricing',
      '.ar-cta',
      '.ar-badge',
      '.ar-tool-card',
      '.ar-logo-strip',
      '.ar-testimonial',
      '.ar-footer',
      '.ar-link',
      '.ar-section-head',
      '.ar-mesh',
      '.ar-mesh-canvas',
      '.ar-device',
      '.ar-float-card',
      '.ar-bento',
      '.ar-feature-row',
      '.ar-text-gradient',
      '.ar-section--angled',
    ]) {
      expect(components).toContain(name);
    }
    const base = read('base.css');
    expect(base).toContain('prefers-reduced-motion: reduce');
    expect(base).toMatch(/animation:\s*none\s*!important/);
    expect(base).toMatch(/transition:\s*none\s*!important/);
    expect(read('interactive.css')).toContain('[data-slot=\'button\']');
    expect(read('interactive.css')).toContain('[data-slot=\'accordion\']');
    expect(read('interactive.css')).toContain("ar-navigation-menu-list");
    expect(read('interactive.css')).toContain('flex-direction: row');
    expect(read('motion.css')).toContain('.ar-reveal');
    expect(components).toContain('.ar-header__menu-btn');
    expect(components).toContain('.is-nav-open');
    expect(components).toContain('html.ar-nav-locked');
    expect(components).toMatch(/\.ar-header\.is-nav-open\s+\.ar-nav[\s\S]*background:\s*var\(--ar-surface\)/);
    expect(components).toContain('.ar-logo');
    expect(read('fonts.css')).toContain('font-display: swap');
  });
});

