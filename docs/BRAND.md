# Shuffle brand assets

Harbor ships the approved **Shuffle** brand (version C): a coral disc cut on a bias with a violet slice slid out along the cut.

Color tokens live in `assets/brand/shuffle/brand.json` and are mirrored as CSS variables (`--ar-coral-500`, `--ar-coral-600`, `--ar-coral-700`, `--ar-violet-500`, `--ar-violet-300`, `--ar-night-900`, `--ar-apricot-300`, `--ar-cream-50`).

| Token | Hex | Use |
| --- | --- | --- |
| coral-500 | `#FF5A5F` | Mark, large display, accents on Night. Not body text or white-label buttons on light. |
| coral-600 | `#CC3339` | Links, coral text, primary buttons with white label (AA on white/cream). |
| coral-700 | `#B42A30` | Button hover / pressed. |
| violet-500 | `#6B5CFF` | Mark slice on light; accent text on white. |
| violet-300 | `#9D93FF` | Mark slice / accent on Night. |
| night-900 | `#17122B` | Ink and dark surfaces. |
| apricot-300 | `#FFB27A` | Mesh / illustration only. |
| cream-50 | `#FFF4EA` | Warm page background. |

Typography: **Bricolage Grotesque** (display / headings) and **Inter** (UI / body), self-hosted under `assets/fonts/` with SIL OFL 1.1 license files and `font-display: swap`.

## Logo components

```astro
---
import Logo from '@adminremix/design-system/components/Logo.astro';
import BrandMark from '@adminremix/design-system/components/BrandMark.astro';
import SiteHeader from '@adminremix/design-system/components/SiteHeader.astro';
---

<SiteHeader links={links}>
  <!-- Default logo slot is the Shuffle lockup (auto light/dark). Override if needed: -->
  <Logo slot="logo" variant="lockup" tone="auto" />
</SiteHeader>

<BrandMark tone="light" height={40} />
```

`tone`: `light` | `dark` | `mono` | `auto` (CSS swaps light/dark under `[data-theme]`).

Inline SVG strings and path constants: `import { brandSvgs, brandAssetPaths } from '@adminremix/design-system/brand-assets'`.

## Wiring favicons and app icons in a site

Copy or resolve files from `@adminremix/design-system/assets/brand/shuffle/` (or import path strings from `brandAssetPaths`).

```html
<link rel="icon" href="/favicon.ico" sizes="any" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />
<meta property="og:image" content="https://example.com/og-image.png" />
```

| File | Role |
| --- | --- |
| `favicon.svg` | Modern browsers; includes `@media (prefers-color-scheme: dark)` violet-300 slice. |
| `favicon.ico` | Legacy / fallback (`favicon-16` / `32` / `48` PNGs also shipped). |
| `apple-touch-icon.png` | iOS home screen. |
| `icon-192.png` / `icon-512.png` | PWA / Android. |
| `icon-maskable.svg` | Maskable adaptive icon. |
| `app-icon.svg` | App icon on Night Vinyl rounded square. |
| `og-image.png` / `og-image-template.html` | Open Graph template — customize title, then export PNG. |

Example `site.webmanifest` icons:

```json
{
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/icon-maskable.svg", "sizes": "any", "type": "image/svg+xml", "purpose": "maskable" }
  ]
}
```

Astro / Vite can import package assets:

```ts
import faviconSvg from '@adminremix/design-system/assets/brand/shuffle/favicon.svg';
```

Or copy into `public/` during site setup so absolute `/favicon.*` URLs work without bundler URL hashing.
