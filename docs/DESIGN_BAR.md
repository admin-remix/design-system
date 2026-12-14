# Harbor design bar

Non-negotiable visual and interaction bar for AssetRemix React surfaces.

## Typography & brand

- Fonts: **Bricolage Grotesque** (display) + **Inter** (UI) — self-hosted via `fonts.css`.
- Product chrome uses Harbor tokens; app surfaces may set `data-surface="app"` for AssetRemix violet primary.

## Color

- Primary / action: AssetRemix violet (`#7957d5` → `--ar-action`). Never red for primary CTAs.
- Info: `#116fd6` (`--ar-action-info`).
- Danger / destructive / validation: red (`--ar-danger`) only.
- Light and dark themes must pass WCAG AA contrast (enforced in `tests/tokens.test.ts`).

## Density & layout

- Compact drawers/sheets: `sm` 320px, `md` 380px, `lg` 420px max.
- Data tables scroll inside their container — never widen the page.
- Expand carets sit on the **right** and expand the row downward.
- Focus rings use `:focus-visible` (`--ar-app-focus` on app surfaces).

## Feedback states

Every data surface must support skeleton loading, empty, and error (with retry). Toasts are non-blocking and dismissible.

## Performance / JS budget

- ESM-only React build; per-component subpath exports; no monolith barrel.
- `sideEffects` limited to CSS (+ existing web/vue registrars — not React JS).
- `size-limit` budgets in CI for each entry and the common Button/Input-style bundle.
- Prefer plain CSS variables over runtime CSS-in-JS.
- Mark RSC-safe components without `'use client'`; add the directive only for interactive entries.
