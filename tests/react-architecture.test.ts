import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const root = fileURLToPath(new URL('..', import.meta.url));
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8')) as {
  exports: Record<string, unknown>;
  sideEffects: string[];
};

const RSC_ENTRIES = [
  'cn',
  'badge',
  'card',
  'kbd',
  'truncated',
  'skeleton',
  'empty-state',
  'error-state',
  'page-header',
  'breadcrumbs',
] as const;

const CLIENT_ENTRIES = [
  'button',
  'input',
  'textarea',
  'field',
  'select',
  'combobox',
  'checkbox',
  'switch',
  'radio-group',
  'date-picker',
  'dialog',
  'confirm-dialog',
  'sheet',
  'popover',
  'tooltip',
  'dropdown-menu',
  'tabs',
  'avatar',
  'toast',
  'toolbar',
  'pagination',
  'app-shell',
  'command-trigger',
  'data-table',
  'schema-form',
] as const;

describe('React library tree-shaking, RSC, and design-bar invariants', () => {
  it('keeps per-component ./react/<entry> exports for tree-shaking (barrel optional)', () => {
    // Main added an optional ./react barrel for agent/table convenience; per-entry
    // dist paths remain the tree-shakeable contract for Harbor components.
    expect(pkg.exports['./react']).toBe('./react/index.ts');
    for (const entry of [...RSC_ENTRIES, ...CLIENT_ENTRIES]) {
      expect(pkg.exports[`./react/${entry}`]).toBeDefined();
    }
  });

  it('keeps sideEffects free of React JS entries', () => {
    for (const pattern of pkg.sideEffects) {
      expect(pattern).not.toMatch(/dist\/react|^react\//);
    }
  });

  it('keeps server-safe RSC entries free of "use client" and heavy client dependencies', () => {
    for (const entry of RSC_ENTRIES) {
      const code = readFileSync(resolve(root, `dist/react/${entry}.js`), 'utf8');
      expect(code, `${entry} must stay RSC-safe`).not.toMatch(/['"]use client['"]/);
      expect(code).not.toContain('@ui-sdk/');
      expect(code).not.toContain('@tanstack/');
      expect(code).not.toContain('react-hook-form');
      expect(code).not.toContain('zod');
    }
  });

  it('marks interactive client entries with "use client" and isolates heavy deps', () => {
    for (const entry of CLIENT_ENTRIES) {
      const code = readFileSync(resolve(root, `dist/react/${entry}.js`), 'utf8');
      expect(/^['"]use client['"];/.test(code.trimStart()), `${entry} must start with 'use client'`).toBe(true);

      if (entry !== 'data-table') {
        expect(code, `${entry} must not pull in @tanstack/*`).not.toContain('@tanstack/');
      }
      if (entry !== 'schema-form') {
        expect(code, `${entry} must not pull in react-hook-form`).not.toContain('react-hook-form');
        expect(code, `${entry} must not pull in zod`).not.toContain('zod');
      }
      if (entry !== 'date-picker') {
        expect(code, `${entry} must not pull in date-picker calendar`).not.toContain('@ui-sdk/react/date-picker');
      }
    }
  });

  it('never uses red or coral tokens for primary buttons in styles/react.css', () => {
    const css = readFileSync(resolve(root, 'styles/react.css'), 'utf8');
    const primaryMatch = css.match(/\.ar-r-btn--primary\s*\{([^}]+)\}/);
    expect(primaryMatch).not.toBeNull();
    const primaryBlock = primaryMatch?.[1] ?? '';
    expect(primaryBlock).toContain('var(--ar-action)');
    expect(primaryBlock).not.toContain('coral');
    expect(primaryBlock).not.toContain('danger');

    const destructiveMatch = css.match(/\.ar-r-btn--destructive\s*\{([^}]+)\}/);
    expect(destructiveMatch?.[1] ?? '').toContain('var(--ar-danger)');
  });
});
