# @adminremix/design-system

Harbor is AdminRemix’s shared look: the **Shuffle** brand (Night Vinyl ink, Coral Ink actions, Ultraviolet–Apricot–Coral mesh), Bricolage Grotesque + Inter, and product accents with light/dark mode. This package is the **only** place apps should import for UI. Under the hood, Harbor styles sit on [UI SDK](https://ui-sdk.dev/docs) behaviors (keyboard, focus, ARIA, agent actions). **Do not import `@ui-sdk/*` from an app or site** — change UI SDK or Harbor here once, and every consumer picks it up.

Brand kit (logo, favicons, OFL fonts): see [`docs/BRAND.md`](docs/BRAND.md).

UI SDK is **beta**. This package pins exact versions (`0.1.0-beta.5`). Expect occasional breaking changes when we bump the pin.

## Why agent-ready UI

AdminRemix sites should be easy for AI agents to operate, not only for people. Interactive controls ship with correct semantics and ARIA, stable roles and accessible names, keyboard support, and predictable DOM. Prefer Harbor interactive parts (`ar-button`, `ar-field`, `ar-input`, …) over bare native controls so `createAgent` can discover and drive them. See `docs/PUBLIC_API.md` and `.agents/skills/ui-sdk`.

## Install (until published)

Private git dependency (preferred for Coolify / CI):

```bash
npm install "git+https://github.com/admin-remix/design-system.git#v0.1.0"
```

```json
"@adminremix/design-system": "git+https://github.com/admin-remix/design-system.git#v0.1.0"
```

Local monorepo / marketing site workspace:

```json
"@adminremix/design-system": "workspace:*"
```

or `"file:../design-system"` while developing against a sibling clone.

Do **not** add `@ui-sdk/core`, `@ui-sdk/web`, or `@ui-sdk/vue` to the app — they are dependencies of this package.

Do **not** shim or override this package’s `sideEffects` to CSS-only (`["*.css"]`). Vite production builds will drop `import '@adminremix/design-system/web'` / `/client` and no `ar-*` elements will register. Keep our published `sideEffects` (CSS + `web/**` + `vue/**`).

### Private-repo access

- Laptop: `gh auth login` or SSH (`git+ssh://git@github.com/admin-remix/design-system.git#v0.1.0`).
- CI / Coolify: fine-grained token with **Contents: read** on `admin-remix/design-system` only. Before `npm ci`:

```dockerfile
RUN --mount=type=secret,id=gh_token \
    git config --global url."https://x-access-token:$(cat /run/secrets/gh_token)@github.com/".insteadOf "https://github.com/" \
 && npm ci \
 && git config --global --unset url."https://x-access-token:$(cat /run/secrets/gh_token)@github.com/".insteadOf
```

## Marketing site (Astro) — Web Components

```astro
---
import '@adminremix/design-system/styles.css';
import { resolveMode } from '@adminremix/design-system/theme';
const mode = resolveMode(Astro.url.searchParams);
---
<html data-theme={mode} data-accent="adminremix">
  <head>
    <script type="module">
      import '@adminremix/design-system/web';
    </script>
  </head>
  <body>
    <ar-accordion default-value="shipping" aria-label="Frequently asked questions">
      <ar-accordion-item value="shipping">
        <ar-accordion-header>
          <h3>
            <ar-accordion-trigger>
              <button type="button">What are your shipping options?</button>
            </ar-accordion-trigger>
          </h3>
        </ar-accordion-header>
        <ar-accordion-panel>Standard, express, and overnight.</ar-accordion-panel>
      </ar-accordion-item>
    </ar-accordion>
  </body>
</html>
```

Static layout (hero, pricing, CTA, cards, logo strip) uses Harbor CSS classes only — no custom elements required.

Granular registration: `import '@adminremix/design-system/web/accordion'`.

Agent bridge: `import { createAgent } from '@adminremix/design-system/web/agent'`.

## AssetRemix (Vue)

```ts
import '@adminremix/design-system/styles.css'
import { Accordion, AccordionItem, AccordionHeader, AccordionTrigger, AccordionPanel } from '@adminremix/design-system/vue'
```

Agent bridge: `@adminremix/design-system/vue/agent`.

## AssetRemix (React 19)

Tree-shakeable ESM entries — **no** `@adminremix/design-system/react` barrel:

```ts
import '@adminremix/design-system/react.css';
import { Button } from '@adminremix/design-system/react/button';
import { Input } from '@adminremix/design-system/react/input';
import { DataTable } from '@adminremix/design-system/react/data-table';
import { SchemaForm } from '@adminremix/design-system/react/schema-form';
```

- Install from a versioned git tag (`#v0.2.0`) with committed `dist/` — works in Netlify/CI without a private npm registry.
- RSC-safe components omit `'use client'`; interactive entries include it only when required.
- Bundle budgets: `npm run size` (per component + common Button/Input-style bundle).
- Docs: [`docs/USAGE_GUIDE.md`](docs/USAGE_GUIDE.md), [`docs/DESIGN_BAR.md`](docs/DESIGN_BAR.md), [`docs/CONTRIBUTING.md`](docs/CONTRIBUTING.md), [`docs/QUALITY_GATES.md`](docs/QUALITY_GATES.md).

## Theming

| Attribute | Values | Effect |
| --- | --- | --- |
| `data-theme` | `light`, `dark` | Mode (nests). Light is default. |
| `data-accent` | `adminremix`, `assetremix`, `chromebook-getter`, `mes` | Product accent for primary actions |
| `data-surface` | `app` | Maps UI SDK primary to AssetRemix violet (`--ar-action`) |

`resolveMode(url.searchParams)` reads `?theme=dark` for review links (`noindex` those URLs).

## Develop

```bash
npm install
npm run tokens          # regenerate styles/tokens.css from src/tokens.ts
npm run build:react     # ESM entries → dist/react (commit the output)
npm run lint
npm test
npm run size
npm run storybook
npm run build-storybook && npm run test:storybook
npm run showcase:dev
```

## Release

1. Bump `version` in `package.json`.
2. Ensure `dist/react` is rebuilt and committed.
3. Merge to `main`.
4. Tag `vX.Y.Z` and push the tag. Consumers point at the tag. Do not move tags.

## pstack / ui-sdk skills

- pstack: `.cursor/rules/pstack.mdc` and vendored `.cursor/skills/` (`PSTACK_VERSION`).
- ui-sdk: `.agents/skills/ui-sdk` (from `npx skills add vercel-labs/ui --skill ui-sdk`) and `.cursor/rules/ui-sdk.mdc`.
