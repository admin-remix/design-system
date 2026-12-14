/**
 * Tailwind preset for AdminRemix properties and React applications.
 * Every value points at a CSS variable from styles/tokens.css so switching
 * data-theme or data-accent restyles utilities without rebuilding.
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

const uiSdkDataPlugin = ({ addVariant }) => {
  for (const attr of [
    'open',
    'closed',
    'checked',
    'unchecked',
    'indeterminate',
    'selected',
    'highlighted',
    'disabled',
    'pending',
    'invalid',
    'pressed',
    'expanded',
    'current',
    'placeholder',
    'empty',
    'focus-visible',
  ]) {
    addVariant(`data-${attr}`, `&[data-${attr}]`);
    addVariant(`group-data-${attr}`, `:merge(.group)[data-${attr}] &`);
  }
  for (const side of ['top', 'right', 'bottom', 'left']) {
    addVariant(`data-side-${side}`, `&[data-side="${side}"]`);
  }
  for (const type of ['success', 'info', 'warning', 'error', 'loading']) {
    addVariant(`data-type-${type}`, `&[data-type="${type}"]`);
  }
};

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['selector', "[data-theme='dark']"],
  plugins: [uiSdkDataPlugin],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: 'var(--ar-bg)',
          subtle: 'var(--ar-bg-subtle)',
          app: 'var(--ar-bg-app)',
        },
        surface: {
          DEFAULT: 'var(--ar-surface)',
          subtle: 'var(--ar-surface-subtle)',
          muted: 'var(--ar-surface-muted)',
          sunken: 'var(--ar-surface-sunken)',
        },
        line: {
          DEFAULT: 'var(--ar-border)',
          subtle: 'var(--ar-border-subtle)',
          strong: 'var(--ar-border-strong)',
          input: 'var(--ar-border-input)',
        },
        fg: {
          DEFAULT: 'var(--ar-text)',
          muted: 'var(--ar-text-muted)',
          subtle: 'var(--ar-text-subtle)',
        },
        inverse: {
          DEFAULT: 'var(--ar-inverse-bg)',
          surface: 'var(--ar-inverse-surface)',
          fg: 'var(--ar-inverse-text)',
          muted: 'var(--ar-inverse-muted)',
          line: 'var(--ar-inverse-border)',
        },
        focus: 'var(--ar-focus)',
        'app-focus': 'var(--ar-app-focus)',
        action: role('action'),
        'action-info': role('action-info'),
        brand: role('brand'),
        accent: role('accent'),
        success: role('success'),
        warning: role('warning'),
        danger: role('danger'),
        info: role('info'),
        ui: {
          bg: 'var(--ui-background)',
          fg: 'var(--ui-foreground)',
          muted: 'var(--ui-muted)',
          'muted-fg': 'var(--ui-muted-foreground)',
          border: 'var(--ui-border)',
          input: 'var(--ui-input)',
          primary: 'var(--ui-primary)',
          'primary-fg': 'var(--ui-primary-foreground)',
          destructive: 'var(--ui-destructive)',
          ring: 'var(--ui-ring)',
        },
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
      maxWidth: {
        container: 'var(--ar-container)',
        narrow: 'var(--ar-container-narrow)',
        drawer: 'var(--ar-drawer-max-width)',
      },
    },
  },
};
