import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { brandAssetPaths, brandSvgs } from '../src/brand-assets.ts';
import { SHUFFLE } from '../src/tokens.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

describe('Shuffle brand assets', () => {
  it('exports every package asset path on disk', () => {
    for (const rel of Object.values(brandAssetPaths)) {
      expect(existsSync(resolve(root, rel)), rel).toBe(true);
    }
  });

  it('ships outlined mark and lockup SVGs for light, dark, and mono', () => {
    for (const id of [
      'mark',
      'markOnDark',
      'markMonoLight',
      'markMonoDark',
      'lockupLight',
      'lockupDark',
      'lockupMonoLight',
      'lockupMonoDark',
    ] as const) {
      expect(brandSvgs[id]).toContain('<svg');
      expect(brandSvgs[id]).toContain('viewBox');
    }
    expect(brandSvgs.mark).toContain(SHUFFLE.coral500);
    expect(brandSvgs.mark).toContain(SHUFFLE.violet500);
    expect(brandSvgs.markOnDark).toContain(SHUFFLE.violet300);
    expect(brandSvgs.lockupLight).toContain(SHUFFLE.night900);
  });

  it('self-hosts OFL fonts and wires font-display swap', () => {
    const fontsCss = readFileSync(resolve(root, 'styles/fonts.css'), 'utf8');
    expect(fontsCss).toContain("font-family: 'Inter'");
    expect(fontsCss).toContain("font-family: 'Bricolage Grotesque'");
    expect(fontsCss).toContain('font-display: swap');
    expect(fontsCss).toContain('inter-latin.woff2');
    expect(fontsCss).toContain('bricolage-grotesque-latin.woff2');
    expect(existsSync(resolve(root, 'assets/fonts/OFL-Inter.txt'))).toBe(true);
    expect(existsSync(resolve(root, 'assets/fonts/OFL-BricolageGrotesque.txt'))).toBe(true);
  });

  it('documents favicon wiring for sites', () => {
    const doc = readFileSync(resolve(root, 'docs/BRAND.md'), 'utf8');
    for (const needle of [
      'favicon.svg',
      'favicon.ico',
      'apple-touch-icon',
      'icon-192',
      'icon-512',
      'maskable',
      'og-image',
      'Logo',
      'SiteHeader',
    ]) {
      expect(doc).toContain(needle);
    }
  });
});
