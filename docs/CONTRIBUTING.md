# Contributing to Harbor

## Layering

```
@ui-sdk/*  →  @adminremix/design-system  →  apps
```

Apps never import `@ui-sdk/*`, raw shadcn, or local copies of primitives that already live here.

## Adding a React primitive

1. Follow `.agents/skills/ui-sdk/SKILL.md` and the installed `@ui-sdk/react` docs.
2. Put the component under `react/components/<name>.tsx`.
3. Prefer a server-safe export (no `'use client'`) unless the API needs events, state, or browser APIs.
4. Style with classes in `styles/react.css` + CSS variables — no `cva` / `tailwind-merge` / CSS-in-JS runtime.
5. Add a `./react/<name>` export in `package.json` (types + import only).
6. Add a `size-limit` entry in `.size-limit.json`.
7. Add Storybook stories covering every meaningful state.
8. Add unit/behavior tests; interactive overlays also need Playwright coverage via Storybook.
9. Run `npm run build:react` and commit updated `dist/react/*`.

## Gates before merge

```bash
npm run tokens && git diff --exit-code styles/tokens.css
npm run build:react && git diff --exit-code dist/
npm run lint
npm test
npm run size
npm run build-storybook
npm run test:storybook
npm run showcase
```

## Bundle isolation

Do not import `@tanstack/*`, date-picker calendar modules, or `react-hook-form`/`zod` from light primitives. Keep them behind `data-table`, `date-picker`, and `schema-form` entries only.
