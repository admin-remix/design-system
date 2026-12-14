# Harbor React usage guide

Apps import **only** `@adminremix/design-system` — never `@ui-sdk/*` or raw shadcn.

## Install

Pin a versioned git tag (committed `dist/` means Netlify/CI need no build step or registry secret):

```bash
npm install "git+https://github.com/admin-remix/design-system.git#v0.2.0"
```

```json
"@adminremix/design-system": "git+https://github.com/admin-remix/design-system.git#v0.2.0"
```

## Stylesheet + theme

```ts
import '@adminremix/design-system/react.css';
```

Set `data-theme="light|dark"` and optionally `data-surface="app"` on `<html>` (or a root wrapper). App surfaces map `--ui-primary` to AssetRemix violet (`--ar-action`).

Tailwind consumers extend `@adminremix/design-system/tailwind-preset`.

## Per-component imports (tree-shakeable, ESM only)

There is **no** `@adminremix/design-system/react` barrel. Import one entry at a time:

```ts
import { Button } from '@adminremix/design-system/react/button';
import { Input } from '@adminremix/design-system/react/input';
import { DataTable } from '@adminremix/design-system/react/data-table';
import { SchemaForm } from '@adminremix/design-system/react/schema-form';
```

### Server Components (no `'use client'`)

`badge`, `card`, `kbd`, `truncated`, `skeleton`, `empty-state`, `error-state`, `page-header`, `breadcrumbs`, `cn`

### Client Components (`'use client'` only where needed)

`button`, `input`, `textarea`, `field`, `select`, `combobox`, `checkbox`, `switch`, `radio-group`, `date-picker`, `dialog`, `confirm-dialog`, `sheet`, `popover`, `tooltip`, `dropdown-menu`, `tabs`, `avatar`, `toast`, `toolbar`, `pagination`, `app-shell`, `command-trigger`, `data-table`, `schema-form`

Heavy deps stay isolated:

| Entry | Extra runtime deps |
| --- | --- |
| `date-picker` | `@ui-sdk/react/date-picker` calendar |
| `data-table` | `@tanstack/react-table`, `@tanstack/react-virtual` |
| `schema-form` | `react-hook-form`, `@hookform/resolvers`, `zod` |

## Design rules (quick)

- Primary buttons use violet (`variant="primary"` / `--ar-action`). Red is **only** for destructive actions and validation errors.
- Sheets/drawers stay compact (≤ 420px).
- Prefer CSS variables + `styles/react.css` — no runtime CSS-in-JS in the library.
- One `AppShell` navigation surface per page.

## Legacy Vue bridge

Embedded Buefy/Bulma pages under `/__legacy/*` can import `@adminremix/design-system/vue-bridge.css` inside `.ar-embedded-shell` so chrome matches Harbor while the React shell owns navigation.
