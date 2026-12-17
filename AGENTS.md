# Agent notes for @adminremix/design-system

## Before changing UI

1. Follow the **ui-sdk** skill at `.agents/skills/ui-sdk/SKILL.md` (installed from `vercel-labs/ui`).
2. Read `node_modules/@ui-sdk/web/docs/llms.txt`, `node_modules/@ui-sdk/vue/docs/llms.txt`, or `node_modules/@ui-sdk/react/docs/llms.txt` for the installed version, then only the component pages you need.
3. Read `docs/PUBLIC_API.md`.

## Public API seal (enforced in consumers)

Apps and sites import **only** `@adminremix/design-system`. They never import `@ui-sdk/*`.
That consumer ban is encoded as:

- `qg-vue/no-direct-ui-sdk-import` (quality-gates `frontend` preset)
- `qg-frontend/no-direct-ui-sdk-import` (quality-gates `frontend-react` preset)

This package itself may import `@ui-sdk/*` as an implementation detail. Do not re-export `@ui-sdk/*`
module specifiers on public paths. See `docs/PUBLIC_API.md` for the full contract (Harbor prefix,
additive API, `sideEffects` must keep `web/` / `vue/` registration modules).

## Stack

- **Harbor** — visual layer (`src/tokens.ts`, `styles/`, Tailwind preset).
- **UI SDK** (`@ui-sdk/core` / `web` / `vue` / `react`, pinned exact betas) — headless behaviors. Web tags are registered as `ar-*` in `web/`. Vue parts are re-exported from `vue/`. React parts are re-exported from `react/` (plus Harbor `react/table` styling primitives).

## pstack

`.cursor/rules/pstack.mdc` loads pstack. Vendored skills live under `.cursor/skills/` at the commit in `.cursor/skills/PSTACK_VERSION`.
