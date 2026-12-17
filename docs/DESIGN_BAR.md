# Harbor design bar

Non-negotiable visual and interaction bar for AssetRemix React surfaces.

## Typography & brand

- Fonts: **Inter** default for product chrome (tabular nums in tables) + **Bricolage Grotesque** for marketing display — self-hosted via `fonts.css`.
- Product chrome uses Harbor tokens; app surfaces set `data-surface="app"` for Linear/Attio neutrals + AssetRemix violet primary.

## Color

- Neutrals: near-white app bg (`#fafafa`), white surfaces, zinc hairline borders (`~#e4e4e7`).
- Primary / action: AssetRemix violet (`#7957d5` → `--ar-action`). Never red for primary CTAs.
- Info: `#116fd6` (`--ar-action-info`).
- Danger / destructive / validation: red (`--ar-danger`) only.
- Light and dark themes must pass WCAG AA contrast (enforced in `tests/tokens.test.ts`).

## Density & layout

- Radius 6–8px, 4px spacing grid, minimal shadows, 150ms `ease` motion.
- Buttons default to h-8 / h-9; sidebar rows 32px with 16px muted icons; tables 40px rows with sticky muted headers.
- Compact drawers/sheets: `sm` 320px, `md` 380px, `lg` 420px max.
- Data tables scroll inside their container — never widen the page. Truncation uses ellipsis + tooltip (`title` / `Truncated`).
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
