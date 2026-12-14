# Proposed quality-gates rules

Suggested checkable rules for `admin-remix/quality-gates` (or ESLint/custom CI) once apps consume Harbor:

1. **No `@ui-sdk/*` imports in apps** — only `@adminremix/design-system/**`.
2. **No raw shadcn / copy-pasted primitive components** in apps for anything Harbor already exports.
3. **No barrel import** of a nonexistent `@adminremix/design-system/react` root — require `@adminremix/design-system/react/<component>`.
4. **No red primary buttons** — `variant="destructive"` (or danger tokens) only for delete/revoke/error actions.
5. **WCAG AA contrast** for text/icon vs background on Harbor tokens (already unit-tested here).
6. **`:focus-visible` rings** present on interactive Harbor controls (Storybook axe + visual baselines).
7. **Compact drawers** — Sheet/Drawer content width ≤ 420px.
8. **Single AppShell** — at most one navigation shell per route tree.
9. **Enforce `npm run size`** in design-system CI (per-component + common bundle).
10. **Storybook gate** — `build-storybook` + Playwright axe (serious/critical = 0) + overflow self-audit at 1920/1440/1280/768/390.
