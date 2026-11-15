# Public API contract

Apps and sites import **only** from `@adminremix/design-system`. They never import `@ui-sdk/*`. UI SDK is an internal implementation detail of this package. Harbor (tokens, CSS, static layout classes) is the visual layer; UI SDK primitives supply keyboard, focus, ARIA, and agent actions underneath.

## Import surface

| Import | Who uses it | What it is |
| --- | --- | --- |
| `@adminremix/design-system/styles.css` | Every consumer | Harbor fonts, tokens, base, static layout, and interactive styles |
| `@adminremix/design-system/tokens` | TS apps | Typed Harbor palette, type scale, space, radius, motion |
| `@adminremix/design-system/theme` | Any | `resolveMode` for `?theme=dark` review links |
| `@adminremix/design-system/tailwind-preset` | Tailwind apps | Preset wired to Harbor CSS variables |
| `@adminremix/design-system/web` | Astro / static sites | Side-effect import that registers all `ar-*` custom elements |
| `@adminremix/design-system/web/<name>` | Astro / static sites | Registers one interactive component’s elements |
| `@adminremix/design-system/web/agent` | Astro / static sites | `createAgent` bridge for AI agents (WebMCP-ready) |
| `@adminremix/design-system/vue` | AssetRemix (Vue) | Harbor-named Vue parts for interactive components |
| `@adminremix/design-system/vue/<name>` | AssetRemix (Vue) | One interactive component |
| `@adminremix/design-system/vue/agent` | AssetRemix (Vue) | Vue `createAgent` bridge |

Static marketing pieces (hero, feature grid, cards, pricing, CTA band, badges, tool card, logo strip, footer) are **CSS classes** under the `ar-` prefix. No framework import required beyond the stylesheet.

## Rules that keep the seal

1. No public export path re-exports a `@ui-sdk/*` module specifier for apps to copy.
2. Web tags are Harbor-prefixed (`ar-accordion`, `ar-dialog`, …), not `ui-*`.
3. Vue exports use Harbor names (`Accordion`, `Dialog`, …) from our package paths only.
4. `@ui-sdk/core`, `@ui-sdk/web`, and `@ui-sdk/vue` are dependencies of this package. Consumers do not add them.
5. Pin exact beta versions here. Bump them in this repo only.

## Agent-ready goal

Interactive controls must stay operable by AI agents and assistive tech: correct roles, stable accessible names, keyboard support, and predictable DOM. Prefer Harbor interactive parts over bare `<button>` / `<input>` so `createAgent` can see them.
