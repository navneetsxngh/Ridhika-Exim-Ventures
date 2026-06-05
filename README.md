# Ridhika Exim Ventures

A static marketing and product-catalog website for **Ridhika Exim Ventures**, an
Indian exporter of agricultural and herbal goods (Aloe Vera products, herbal
powders, spices, pulses, chickpeas & beans, and cocopeat).

Built with **React 19**, **Vite**, **React Router**, and **Tailwind CSS v4**.
Every route is prerendered to its own static HTML file at build time, so there
is no backend, database, server, or API — lead generation runs entirely through
WhatsApp deep links.

## Prerequisites

- **Node.js 18.18 or later** (Node 20+ recommended).
- **npm** (ships with Node).

Check your version:

```bash
node --version
```

## Install

```bash
git clone <repository-url>
cd "Ridhika Exim"
npm install
```

## Run in development

```bash
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173). Pages hot-reload as you
edit files.

## Build (static site)

```bash
npm run build
```

The build runs three steps:

1. `vite build` — bundles the client app into `dist/`.
2. `vite build --ssr` — builds a server bundle into `.ssr-dist/` (used only at
   build time).
3. `node scripts/prerender.mjs` — renders **every route** (including each
   product page) to its own `dist/<route>/index.html` with correct
   `<title>`/meta/OpenGraph/canonical/JSON-LD baked in, plus a `404.html` SPA
   fallback and `sitemap.xml`.

The output in **`dist/`** is 100% static and can be deployed to any static host
(AWS S3 + CloudFront, Cloudflare Pages, Netlify, GitHub Pages, nginx, etc.) with
no runtime server.

> There is no test suite. `npm run build` plus `npm run typecheck` are the main
> validation steps.

## Preview the production build

```bash
npm run preview
```

## Typecheck / Lint

```bash
npm run typecheck
npm run lint
```

## Project layout

```
index.html             # HTML template (placeholders filled by the prerenderer)
vite.config.ts         # Vite + Tailwind + "@/" alias
scripts/prerender.mjs  # Static prerender + sitemap generator
src/
  entry-client.tsx     # Client bootstrap (hydrates the prerendered HTML)
  entry-server.tsx     # Server entry used by the prerender step
  App.tsx              # Routes + layout (Header / Footer / WhatsApp / SEO)
  pages/               # One component per route
  components/
    compat/            # next/link + next/image drop-in replacements
    seo/RouteSeo.tsx   # Keeps document <head> in sync on client navigation
    util/ScrollToTop   # Scroll-to-top on route change
    ...                # UI components grouped by area
  lib/
    products.ts        # Single source of truth for the product catalog
    seo.ts             # Per-route SEO data (used by both prerender + client)
    metadata.ts        # JSON-LD helpers
    whatsapp.ts        # Builds wa.me inquiry deep links
public/images/         # Product and category images
```

### Editing the catalog

To add or change a product or category, edit **`src/lib/products.ts`**. The
prerendered pages, the sitemap, and SEO metadata regenerate from this file
automatically. When adding a product, make sure its `imagePath` (e.g.
`/images/products/<slug>.jpg`) has a matching file under `public/images/`, and
keep each category's `productCount` in sync.

## Configuration notes

- **Trailing slashes:** internal links and canonical URLs use a trailing slash
  (`/products/`, not `/products`). React Router matches both.
- **Images:** images are served as-is from `public/` (no optimization server).
  The `compat/Image` shim supports `fill`, `priority`, `sizes`, and lazy
  loading.
- **WhatsApp number:** the contact number lives in `src/lib/whatsapp.ts`
  (`WHATSAPP_NUMBER`).
- **Site URL / SEO:** canonical/OG URLs and titles live in `src/lib/seo.ts`.
