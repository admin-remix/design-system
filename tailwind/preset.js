/**
 * Tailwind preset for AdminRemix properties. Every value points at a CSS variable from
 * styles/tokens.css, so switching data-theme or data-accent restyles utilities too.
 * Works as a v3 preset and through `@config` in Tailwind v4.
 */
const role = (name) => ({
  DEFAULT: `var(--ar-${name})`,
  hover: `var(--ar-${name}-hover)`,
  on: `var(--ar-${name}-on)`,
  text: `var(--ar-${name}-text)`,
  soft: `var(--ar-${name}-soft)`,
  'soft-text': `var(--ar-${name}-soft-text)`,
  border: `var(--ar-${name}-border)`,
});

const steps = (prefix, keys) => Object.fromEntries(keys.map((key) => [key, `var(--ar-${prefix}-${key})`]));

/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      colors: {
        bg: { DEFAULT: 'var(--ar-bg)', subtle: 'var(--ar-bg-subtle)' },
        surface: {
          DEFAULT: 'var(--ar-surface)',
          subtle: 'var(--ar-surface-subtle)',
          sunken: 'var(--ar-surface-sunken)',
        },
        line: { DEFAULT: 'var(--ar-border)', strong: 'var(--ar-border-strong)', input: 'var(--ar-border-input)' },
        fg: { DEFAULT: 'var(--ar-text)', muted: 'var(--ar-text-muted)', subtle: 'var(--ar-text-subtle)' },
        inverse: {
          DEFAULT: 'var(--ar-inverse-bg)',
          surface: 'var(--ar-inverse-surface)',
          fg: 'var(--ar-inverse-text)',
          muted: 'var(--ar-inverse-muted)',
          line: 'var(--ar-inverse-border)',
        },
        focus: 'var(--ar-focus)',
        brand: role('brand'),
        accent: role('accent'),
        success: role('success'),
        warning: role('warning'),
        danger: role('danger'),
        info: role('info'),
      },
      fontFamily: {
        sans: 'var(--ar-font-sans)',
        display: 'var(--ar-font-display)',
        mono: 'var(--ar-font-mono)',
      },
      fontSize: Object.fromEntries(
        ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl'].map((key) => [
          key,
          [`var(--ar-text-${key})`, { lineHeight: `var(--ar-leading-${key})` }],
        ]),
      ),
      letterSpacing: { tight: 'var(--ar-tracking-tight)', wide: 'var(--ar-tracking-wide)' },
      spacing: steps('space', ['1', '2', '3', '4', '5', '6', '8', '10', '12', '16', '20', '24', '32']),
      borderRadius: steps('radius', ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'full']),
      boxShadow: steps('shadow', ['xs', 'sm', 'md', 'lg', 'xl']),
      transitionDuration: steps('duration', ['fast', 'base', 'slow', 'drift']),
      transitionTimingFunction: {
        out: 'var(--ar-ease-out)',
        'in-out': 'var(--ar-ease-in-out)',
        spring: 'var(--ar-ease-spring)',
      },
      maxWidth: { container: 'var(--ar-container)', narrow: 'var(--ar-container-narrow)' },
    },
  },
};
