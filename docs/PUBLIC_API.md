# Public API contract

Apps and sites import **only** from `@adminremix/design-system`. They never import `@ui-sdk/*`. UI SDK is an internal implementation detail of this package. Harbor (tokens, CSS, static layout classes) is the visual layer; UI SDK primitives supply keyboard, focus, ARIA, and agent actions underneath.

## Import surface

| Import | Who uses it | What it is |
| --- | --- | --- |
| `@adminremix/design-system/styles.css` | Every consumer | Harbor fonts, tokens, base, static layout, interactive, and motion styles |
| `@adminremix/design-system/fonts.css` | Tailwind / split imports | Self-hosted Inter + Bricolage Grotesque (OFL) |
| `@adminremix/design-system/brand-assets` | Sites | Inline Shuffle SVGs + favicon/app-icon path map |
| `@adminremix/design-system/assets/*` | Sites | Fonts, favicons, lockups, og template |
| `@adminremix/design-system/tokens.css` | Tailwind / split imports | Generated CSS variables |
| `@adminremix/design-system/base.css` | Tailwind / split imports | Reset, type, reduced-motion |
| `@adminremix/design-system/components.css` | Tailwind / split imports | Static marketing layout classes |
| `@adminremix/design-system/motion.css` | Tailwind / split imports | Reveal, stagger, lift, tilt, gradient drift |
| `@adminremix/design-system/ui-sdk.css` | Alias | Same as `ui-bridge.css` (Harbor → UI SDK variable bridge) |
| `@adminremix/design-system/ui-bridge.css` | Tailwind / split imports | `--ui-*` bridged from `--ar-*` |
| `@adminremix/design-system/tokens` | TS apps | Typed Harbor + opt-in warm paper palette, type scale, space, radius, motion |
| `@adminremix/design-system/theme` | Any | `resolveMode` for `?theme=dark`, `resolvePalette` for `?palette=warm`, `resolveWarmAccent` for `?accent=ink|clay|sage` (ink default) |
| `@adminremix/design-system/color` | TS apps | OKLCH helpers used by the token pipeline |
| `@adminremix/design-system/motion` | Sites | `initHarborMotion` / reveal / counters / magnetic / product video / tour / tilt |
| `@adminremix/design-system/tailwind-preset` | Tailwind apps | Preset wired to Harbor CSS variables |
| `@adminremix/design-system/client` | Astro / static sites | Alias of `web` — registers all `ar-*` custom elements |
| `@adminremix/design-system/web` | Astro / static sites | Side-effect import that registers all `ar-*` custom elements |
| `@adminremix/design-system/web/<name>` | Astro / static sites | Registers one interactive component’s elements |
| `@adminremix/design-system/web/agent` | Astro / static sites | `createAgent` bridge for AI agents (WebMCP-ready) |
| `@adminremix/design-system/agent` | Astro / static sites | Alias of `web/agent` |
| `@adminremix/design-system/vue` | AssetRemix (Vue) | Harbor-named Vue parts for interactive components |
| `@adminremix/design-system/vue/<name>` | AssetRemix (Vue) | One interactive component |
| `@adminremix/design-system/vue/agent` | AssetRemix (Vue) | Vue `createAgent` bridge |
| `@adminremix/design-system/react` | AssetRemix (React / Next.js) | Optional barrel of Harbor React parts + agent/table |
| `@adminremix/design-system/react/<name>` | AssetRemix (React / Next.js) | Preferred tree-shakeable entry (Harbor `dist/` or thin agent/table/extras) |
| `@adminremix/design-system/react/agent` | AssetRemix (React / Next.js) | React `createAgent` bridge |
| `@adminremix/design-system/react/table` | AssetRemix (React / Next.js) | Table styling primitives (`Table`, `TableRow`, …) |
| `@adminremix/design-system/react.css` | React apps | Harbor fonts, tokens, UI bridge, UI SDK web CSS, React component classes |
| `@adminremix/design-system/vue-bridge.css` | Embedded legacy Vue | Theme bridge for Buefy/Bulma inside `.ar-embedded-shell` |
| `@adminremix/design-system/components/*` | Astro sites | Static Astro marketing components (see below) |

Static marketing pieces are **CSS classes** under the `ar-` prefix, with optional Astro wrappers under `components/`. No framework import required beyond the stylesheet for class-only usage.

## React 19 library (additive)

- **ESM only** under `dist/react/*.js` with matching `.d.ts`.
- **Per-component subpath exports** — prefer `@adminremix/design-system/react/button` (and peers) for tree-shaking; `./react` barrel remains for convenience.
- **RSC-safe** entries omit `'use client'` (`badge`, `card`, `kbd`, `truncated`, `skeleton`, `empty-state`, `error-state`, `page-header`, `breadcrumbs`, `cn`).
- **Client** entries stamp `'use client'` only where interactivity requires it.
- Heavy deps stay behind `date-picker`, `data-table`, and `schema-form`.
- Bundle budgets: `.size-limit.json` (CI `npm run size`).
- Usage: `docs/USAGE_GUIDE.md`. Design bar: `docs/DESIGN_BAR.md`.

## Astro marketing components (additive)

Existing (kept stable; restyled): `Alert`, `Badge`, `Button`, `Card`, `CtaBand`, `EmailCapture`, `FaqAccordion`, `Hero`, `Icon`, `Input`, `Select`, `SiteFooter`, `SiteHeader`, `StatGrid`, `StatTile`.

Brand: `Logo` (mark / lockup, light / dark / mono / auto), `BrandMark` (mark-only). `SiteHeader` exposes a `logo` slot that defaults to the Shuffle lockup; the old AR tile / name / subtitle props are deprecated and unused. See `docs/BRAND.md`.

New Stripe-inspired pieces:

| Component | CSS classes | Role |
| --- | --- | --- |
| `MeshGradient` | `.ar-mesh`, `.ar-mesh__blob`, `.ar-mesh--static` | Animated aurora / static fallback hero background |
| `DeviceFrame` | `.ar-device`, `.ar-device__chrome`, `.ar-device__screen` | Browser/device frame for product screenshots |
| `FloatCard` | `.ar-float-card`, `.ar-float-card--tl/tr/bl/br` | Glass UI fragments that layer over the hero |
| `LogoStrip` | `.ar-logo-strip` | Partner / product logo row |
| `BentoGrid` / `BentoItem` | `.ar-bento`, `.ar-bento__item` | Asymmetric feature bento |
| `FeatureRow` | `.ar-feature-row` | Alternating media + copy rows |
| `PricingTable` | `.ar-pricing`, `.ar-price`, `.ar-price--featured` | Pricing with highlighted plan |
| `TestimonialCard` | `.ar-testimonial`, `.ar-testimonials` | Quote cards |
| `BrowserFrame` | `.ar-device`, … | Marketing alias for `DeviceFrame` browser chrome |
| `ProductVideo` | `.ar-product-video`, `.ar-product-video__*` | In-frame autoplay teaser with optional expand dialog |
| `ScreenshotSpotlight` | `.ar-spotlight`, `.ar-spotlight__hotspot`, `.ar-spotlight__lens` | Annotated screenshot with hotspots and magnifier lens |
| `ProductTour` | `.ar-product-tour`, `.ar-product-tour__*` | Scroll-synced sticky media product tour |
| `AssembleConsole` | `.ar-assemble`, `.ar-assemble__*` | Interactive Chromebook/console that assembles, syncs, and tags rows |
| `MeshCanvas` | `.ar-mesh-canvas` | Canvas aurora mesh with CSS gradient fallback |
| `CursorGlow` | `.ar-cursor-glow` | Pointer-reactive aurora glow overlay |
| `ScrollStory` | `.ar-scroll-story`, `.ar-scroll-story__*` | Scroll-driven fragments that fly in and connect |
| `LiveChart` | `.ar-live-chart`, `.ar-live-chart__*` | Animated SVG trend + bars with typing status |
| `StatusChip` | `.ar-status-chip`, `.ar-pulse-dot` | Live status chip with blinking dot |

Motion helpers (`@adminremix/design-system/motion`): `initHarborMotion`, `initAssembleConsole`, `initCursorGlow`, `initParallax`, `initScrollStory`, `initLiveChart`, `initTyping`, plus reveal/counters/magnetic/video/tour/tilt.

Utility classes: `.ar-text-gradient`, `.ar-section--angled`, `.ar-card--glass`, `.ar-reveal`, `.ar-stagger`, `.ar-lift`, `.ar-tilt`, `.ar-magnetic`, `.ar-pulse-dot`, `.ar-typing-caret`.

## Rules that keep the seal

1. **Consumers never import `@ui-sdk/*`.** Enforced in apps by quality-gates
   `qg-vue/no-direct-ui-sdk-import` and `qg-frontend/no-direct-ui-sdk-import`.
   No public export path of this package re-exports a `@ui-sdk/*` module specifier for apps to copy.
2. Web tags are Harbor-prefixed (`ar-accordion`, `ar-dialog`, …), not `ui-*`.
3. Vue and React exports use Harbor names (`Accordion`, `Dialog`, …) from our package paths only.
4. `@ui-sdk/core`, `@ui-sdk/web`, `@ui-sdk/vue`, and `@ui-sdk/react` are dependencies of this package. Consumers do not add them.
5. Pin exact beta versions here. Bump them in this repo only.
6. Public API changes are **additive**. Do not rename existing CSS classes, Astro props, or export paths used by the marketing site.
7. **`package.json` `sideEffects` must keep `web/` (and `vue/`) registration modules.** Side-effect-only imports like `import '@adminremix/design-system/web'` or `/client` call `createParts` / register `ar-*` custom elements. A consumer (or shim) that rewrites this package’s `sideEffects` to only `*.css` will let Vite/Rollup tree-shake those registrations out and every interactive control goes dead. Do not narrow `sideEffects` to CSS-only. See `tests/side-effects-bundle.test.ts`.
8. React entries start with `'use client'` so Next.js App Router can import them from Server Components. Table styling primitives are Harbor-owned (no UI SDK table); interactive parts re-export `@ui-sdk/react/*` under Harbor paths only.

## Agent-ready goal

Interactive controls must stay operable by AI agents and assistive tech: correct roles, stable accessible names, keyboard support, and predictable DOM. Prefer Harbor interactive parts over bare `<button>` / `<input>` so `createAgent` can see them.
