# VIDEO.8 — Space for Squash landing page

Single-page marketing site for **VIDEO.8** (a cosy video-store shop sim), built with
Svelte 5 + Vite 8.

## Scripts

| Command             | What it does                                    |
| ------------------- | ----------------------------------------------- |
| `pnpm dev`          | Start the Vite dev server                       |
| `pnpm build`        | Production build into `dist/` (runs the asset   |
|                     | preflight first, see below)                     |
| `pnpm preview`      | Serve the production build locally              |
| `pnpm check`        | Typecheck everything (svelte-check)             |
| `pnpm make:og-cover`| Regenerate the 1200×630 social card (see below) |

## Project structure

- `src/App.svelte` — page composer: splash screen, intro orchestration, modal
  open/close state, image preloading, and keyboard shortcuts. Small and focused.
- `src/components/` — one component per section: `Hero`, `Synopsis`, `Trailer`,
  `Gallery`, `Lightbox`, `WelcomeModal`, `Footer`. Each owns its markup, logic
  and scoped styles.
- `src/content.js` — **all editable content in one place**: store links,
  socials, rotating store messages, the trailer video, and the screenshot
  gallery (auto-discovered via `import.meta.glob`). Non-developers edit copy
  and links here without touching markup.
- `src/app.css` — global styles only (base resets + shared utilities like
  `wordmark-fill`, `crt-scanlines`, `film-grain`, `glass-btn`, and the
  VHS-glitch visuals).
- `src/actions/glitch.js` — reusable `use:glitch` Svelte action: fires
  randomized glitch bursts on any element (paired with the `.glitch` styles
  in `app.css`).

## Asset preflight

`pnpm build` runs `scripts/check-assets.mjs` first: it warns (non-blocking) if
`src/assets/banner/` is narrower than 2560px — the 2560w pipeline variant
would otherwise be an upscale on 4K / 2×-DPR displays — and verifies
`public/og-cover.jpg` is still 1200×630.

## Image pipeline

All images run through [vite-imagetools](https://github.com/JonasKruckenberg/imagetools)
+ sharp at build time: every asset is resized to several widths and emitted as
AVIF/WebP/JPEG, and the browser picks the right size/format via `srcset`/`sizes`.

- **Hero banner** (`src/assets/banner/`): widths `640–2560w`, `sizes="100vw"`.
  The source should be **at least 2560px wide** so the top variant is native-res
  on 4K / 2×-DPR displays.
- **Screenshots** (`src/assets/screenshots/`): widths `480–1920w`, auto-discovered
  via `import.meta.glob` — drop a new `.png` in the folder and it appears in the
  gallery automatically.
- **Logos** (`src/assets/Studio Logo/`): SVGs, rendered in the footer.

## Social card

`public/og-cover.jpg` is a branded 1200×630 card generated from the hero banner.
After replacing the banner art, regenerate it:

```sh
pnpm make:og-cover
```

(Requires `sharp` — a devDependency — and a font named Liberation Sans or Arial
on the machine, which is standard on most Linux/CI setups.)

## SEO & static files

- `index.html` carries OG/Twitter tags (absolute image URLs), `theme-color`,
  preconnects (fonts, YouTube nocookie, Steam) and a `VideoGame` JSON-LD block.
  **Update the `releaseDate` and `trailer.embedUrl` fields when the real
  release date / trailer are known.**
- `public/robots.txt` + `public/sitemap.xml` target `https://spaceforsquash.com/`.

## Deploy (Vercel)

- `vercel.json` sets caching: hashed `/assets/*` → `max-age=31536000, immutable`;
  HTML → `s-maxage=60, must-revalidate`; public images/crawler files → short cache.
- Vercel's edge network already serves gzip + Brotli compression automatically
  (no config needed); the `gzip:` sizes printed by `vite build` are local
  estimates only.
- Static single-page build: `pnpm build` → deploy `dist/` with zero config.

## Performance notes

- LCP: the hero AVIF is `<link rel="preload">`-ed in `<head>`; gallery images are
  lazy + low-priority; the lightbox paints the cached card image instantly and
  preloads neighbors on hover/open.
- `content-visibility: auto` skips painting the below-fold sections until scrolled
  near.
- **Splash FCP**: the splash's critical CSS is inlined in `index.html`, and the
  Google Fonts stylesheet is preloaded but applied async (`media="print"` swap),
  so the font CSS never blocks the first paint. Do **not** add `<link rel=preload
  as=font>` for the woff2 files — measured it slows FCP by competing with the JS
  bundle on slow connections. Keep the inline splash styles in sync with
  `src/App.svelte`.
- Run a Lighthouse audit against the local build:
  `pnpm preview` then
  `npx lighthouse http://localhost:4173 --only-categories=performance,accessibility,best-practices,seo
  --chrome-path=/usr/bin/chromium --output=json --output-path=/tmp/lh.json`
