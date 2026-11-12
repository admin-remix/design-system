# @adminremix/design-system

Shared look for AdminRemix properties: the free tools site, AdminRemix and AssetRemix, Chromebook Getter, and Meet Enhancement Suite. The palette is **Harbor**: navy ink and signal orange, evolved from the AdminRemix brand, with one accent per product and a dark mode.

- `styles/` — framework-agnostic CSS. Tokens as CSS variables, a small reset, self-hosted fonts (Inter, Geist, Geist Mono), and `ar-` component classes.
- `tailwind/preset.js` — Tailwind preset whose colors, type, spacing, radius, shadows, and motion all point at the same variables.
- `components/` — Astro components that render the `ar-` markup.
- `src/` — the token source (`tokens.ts`), color math (`color.ts`), and the light/dark switch (`theme.ts`).
- `scripts/build-tokens.ts` — writes `styles/tokens.css` from `src/tokens.ts`.

## Install

The repo is private, so sites install it from a git tag. There is no registry to set up and no publish step. A release is a tag.

```bash
npm install "git+https://github.com/admin-remix/design-system.git#v0.1.0"
```

That writes this to `package.json`:

```json
"@adminremix/design-system": "git+https://github.com/admin-remix/design-system.git#v0.1.0"
```

npm installs only the files listed in `files` in `package.json` (no tests, no `.cursor`). To upgrade, change the tag and run `npm install`.

### Access to the private repo

- **On a laptop:** any git login that can clone the repo works, for example `gh auth login` (which sets up the git credential helper) or an SSH key with the `git+ssh://git@github.com/admin-remix/design-system.git#v0.1.0` form.
- **In CI or a Docker build (Coolify):** create a fine-grained token with **Contents: read** on `admin-remix/design-system` only. Pass it as a build secret, and point git at it before `npm ci`:

```dockerfile
RUN --mount=type=secret,id=gh_token \
    git config --global url."https://x-access-token:$(cat /run/secrets/gh_token)@github.com/".insteadOf "https://github.com/" \
 && npm ci \
 && git config --global --unset url."https://x-access-token:$(cat /run/secrets/gh_token)@github.com/".insteadOf
```

  In GitHub Actions for another admin-remix repo, set the same `insteadOf` with that token stored as a repository secret. The default `GITHUB_TOKEN` cannot read other private repos.

GitHub Packages was considered and not chosen. It needs a publish workflow, a scoped `.npmrc` in every consumer, and a `read:packages` token anyway, so it adds moving parts without removing the token.

## Use it

```css
/* Plain CSS, any framework */
@import '@adminremix/design-system/styles.css';
```

```css
/* Tailwind v4 */
@import 'tailwindcss';
@import '@adminremix/design-system/fonts.css';
@import '@adminremix/design-system/tokens.css' layer(base);
@import '@adminremix/design-system/base.css' layer(base);
@import '@adminremix/design-system/components.css' layer(components);
@config './tailwind.config.mjs';
```

```js
// tailwind.config.mjs (v3, or v4 through @config)
import adminremix from '@adminremix/design-system/tailwind-preset';
export default { presets: [adminremix], content: ['./src/**/*.{astro,html,js,ts}'] };
```

```astro
---
import Button from '@adminremix/design-system/components/Button.astro';
import { resolveMode } from '@adminremix/design-system/theme';
const mode = resolveMode(Astro.url.searchParams);
---
<html data-theme={mode}>
  <body>
    <Button href="/signup" trailingIcon="arrow">Start free</Button>
  </body>
</html>
```

The CSS works anywhere. `src/*.ts` and `components/*.astro` ship as source for a bundler to compile (Astro, Vite, or anything with a TypeScript loader). Plain `node` will not import them from `node_modules`, because Node does not strip types there.

## Theming

| Attribute | Values | Effect |
| --- | --- | --- |
| `data-theme` | `light`, `dark` | Mode. Works on `<html>` or any container, and nests both ways (a light card inside a dark band works). Light is the default and needs no attribute. |
| `data-accent` | `adminremix`, `assetremix`, `chromebook-getter`, `mes` | Product accent for primary buttons, eyebrows, badges, and CTA bands inside the element. The nearest accent wins, including across a nested `data-theme`. |

`resolveMode(url.searchParams)` reads `?theme=dark` for review links. Mark those URLs `noindex`, because they are the same document restyled.

## Components

`SiteHeader`, `Hero`, `Button` (primary, secondary, ghost; sm, md, lg), `Input`, `Select`, `Card`, `StatGrid` and `StatTile`, `Badge`, `Alert`, `CtaBand` (inline, stacked, band), `EmailCapture`, `FaqAccordion`, `SiteFooter`, and `Icon`. Components take copy and links as props and spread extra attributes onto the root element, so apps can add analytics attributes without changing the package.

## Develop

```bash
npm install
npm run tokens   # regenerate styles/tokens.css after editing src/tokens.ts; commit it
npm test         # contrast, tokens.css sync, import boundary, and component rendering
```

`npm test` fails if any text or fill pair drops below WCAG AA in light or dark (including text on the hero glow), if `styles/tokens.css` is stale, if a file imports anything outside the package, or if a component stops rendering its markup. CI runs the same checks on every pull request.

## Release

1. Bump `version` in `package.json` (`0.1.0` → `0.1.1` for fixes, `0.2.0` for new components or token changes, `1.0.0` once the API is stable).
2. Merge to `main`.
3. Tag the merge commit and push the tag:

```bash
git tag v0.1.1
git push origin v0.1.1
```

CI checks that the tag matches `package.json`. Consumers move by changing the tag in their dependency. Do not move a tag after it is pushed.

## pstack

`.cursor/rules/pstack.mdc` loads pstack for coding agents in this repo. The skills under `.cursor/skills/` are copied from [cursor/plugins](https://github.com/cursor/plugins/tree/main/pstack/skills) at the commit in `.cursor/skills/PSTACK_VERSION`. Do not edit them by hand. To update, run `npm run vendor:pstack -- <commit sha>` and commit the result. The **Vendor pstack** workflow does the same on any branch that changes `PSTACK_VERSION`, and can be run by hand with a new commit SHA.
