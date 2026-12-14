import { describe, expect, it } from 'vitest';
import { isHeavyChange, isInertPath } from '../scripts/ci-change-classifier.mjs';

describe('isInertPath', () => {
  it('allows markdown anywhere', () => {
    expect(isInertPath('README.md')).toBe(true);
    expect(isInertPath('docs/PUBLIC_API.md')).toBe(true);
    expect(isInertPath('components/Button.md')).toBe(true);
  });

  it('allows docs, .agents, and .cursor trees', () => {
    expect(isInertPath('docs/BRAND.md')).toBe(true);
    expect(isInertPath('docs/diagrams/flow.svg')).toBe(true);
    expect(isInertPath('.agents/skills/ui-sdk/SKILL.md')).toBe(true);
    expect(isInertPath('.cursor/skills/PSTACK_VERSION')).toBe(true);
  });

  it('rejects product and workflow paths', () => {
    expect(isInertPath('src/tokens.ts')).toBe(false);
    expect(isInertPath('package.json')).toBe(false);
    expect(isInertPath('.github/workflows/ci.yml')).toBe(false);
    expect(isInertPath('showcase/src/pages/index.astro')).toBe(false);
  });
});

describe('isHeavyChange', () => {
  it('treats empty or unknown change sets as heavy (tag-vs-main fail-safe)', () => {
    expect(isHeavyChange([])).toBe(true);
    expect(isHeavyChange(null)).toBe(true);
    expect(isHeavyChange(undefined)).toBe(true);
  });

  it('skips only when every path is on the inert allowlist', () => {
    expect(isHeavyChange(['README.md', 'docs/PUBLIC_API.md'])).toBe(false);
    expect(isHeavyChange(['.agents/skills/ui-sdk/SKILL.md', '.cursor/rules/pstack.mdc'])).toBe(
      false,
    );
  });

  it('runs heavy when any path is outside the allowlist', () => {
    expect(isHeavyChange(['README.md', 'src/tokens.ts'])).toBe(true);
    expect(isHeavyChange(['.github/workflows/ci.yml'])).toBe(true);
    expect(isHeavyChange(['package-lock.json'])).toBe(true);
  });
});
