# Ridhika Exim Ventures

A static marketing and product-catalog website for **Ridhika Exim Ventures**, an
Indian exporter of agricultural and herbal goods (Aloe Vera products, herbal
powders, spices, pulses, chickpeas & beans, and cocopeat).

Built with **Next.js 16** (App Router), **React 19**, and **Tailwind CSS v4**,
and exported as a fully static site. There is no backend, database, or API —
every page is generated at build time, and lead generation runs through WhatsApp
deep links.

## Prerequisites

- **Node.js 18.18 or later** (Node 20+ recommended).
- **npm** (ships with Node). The repo includes a `package-lock.json`, so npm is
  the supported package manager.

Check your version:

```bash
node --version
```

## Install

Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd "Ridhika Exim"
npm install
```

## Run in development

```bash
npm run build
```

Start the dev server (uses Turbopack with hot reloading):

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser. Pages
auto-update as you edit files.

## Build (static export)

`next.config.ts` sets `output: "export"`, so the build produces a fully static
site:

```bash
npm run build
```

The generated site is written to the **`out/`** directory. There is no Node
server in production — `out/` can be deployed to any static host (Netlify,
GitHub Pages, S3/CloudFront, nginx, etc.).

> This project has no test suite. `npm run build` is the main validation step —
> it catches type errors, invalid `generateStaticParams`, and any code that is
> incompatible with static export.

## Preview the production build

Serve the static `out/` directory with any static file server, for example:

```bash
npx serve out
```

## Lint

```bash
npm run lint
```

## Project layout

```
src/
  app/                 # App Router pages (home, about, products, contact, etc.)
    products/[slug]/   # Per-product pages, statically generated
    sitemap.ts         # SEO sitemap, robots.ts
  components/          # UI components grouped by area
  lib/
    products.ts        # Single source of truth for the product catalog
    metadata.ts        # SEO metadata + JSON-LD helpers
    whatsapp.ts        # Builds wa.me inquiry deep links
public/images/         # Product and category images
```

### Editing the catalog

To add or change a product or category, edit **`src/lib/products.ts`**. Pages,
the sitemap, and SEO metadata regenerate from this file automatically. When
adding a product, make sure its `imagePath` (e.g.
`/images/products/<slug>.jpg`) has a matching file under `public/images/`, and
keep each category's `productCount` in sync.

## Configuration notes

- **Trailing slashes:** `trailingSlash: true` is set, so internal links and
  canonical URLs use a trailing slash (`/products/`, not `/products`).
- **Images:** `images.unoptimized: true` is required for static export, so
  `next/image` does no server-side optimization.
- **WhatsApp number:** the contact number lives in `src/lib/whatsapp.ts`
  (`WHATSAPP_NUMBER`).
