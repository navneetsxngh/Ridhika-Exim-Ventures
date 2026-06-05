# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

> **Heed AGENTS.md.** This is Next.js 16 with App Router — APIs and conventions
> differ from older Next.js. Before writing routing/metadata/config code, read the
> relevant guide under `node_modules/next/dist/docs/` rather than relying on memory.

## Commands

- `npm run dev` — start the dev server (Turbopack).
- `npm run build` — produce the static export. Because `next.config.ts` sets
  `output: "export"`, this writes a fully static site to `out/`. There is no
  Node server in production; `npm run start` is rarely used.
- `npm run lint` — ESLint (`eslint-config-next`).

There is no test suite. Validate changes with `npm run build` (catches type
errors, bad `generateStaticParams`, and export-incompatible code).

## Architecture

A static marketing + product-catalog site for **Ridhika Exim Ventures**, an
Indian agricultural/herbal goods exporter. Next.js 16 App Router, React 19,
Tailwind CSS v4, exported as static HTML. **No backend, no database, no API
routes** — every page is statically generated at build time.

### Content is data-driven from `src/lib/products.ts`

This file is the single source of truth for the catalog. It exports the
`products` and `categories` arrays plus helper functions (`getProductBySlug`,
`getProductsByCategory`, `getRelatedProducts`, `getCategoryBySlug`, etc.).

To add or edit a product/category, **edit this file** — pages regenerate
automatically:
- `src/app/products/[slug]/page.tsx` calls `generateStaticParams()` over
  `getAllProducts()`, so a new product entry becomes a new static page.
- `src/app/sitemap.ts` enumerates product URLs from the same data.
- Keep each category's `productCount` in sync with its actual products, and make
  sure each product's `imagePath` (e.g. `/images/products/<slug>.jpg`) has a
  matching file under `public/images/`.

### SEO is centralized in `src/lib/metadata.ts`

`generateProductMetadata`, `generateProductJsonLd`, and
`generateOrganizationJsonLd` build per-page `Metadata` and JSON-LD. `SITE_URL`
and `SITE_NAME` live here. The root `src/app/layout.tsx` injects the
Organization JSON-LD and sets the title template; product pages inject Product
JSON-LD via `dangerouslySetInnerHTML`. `robots.ts` and `sitemap.ts` round out
SEO and must stay statically resolvable (`dynamic = "force-static"`).

### Lead generation runs through WhatsApp, not forms

There is no form backend. `src/lib/whatsapp.ts` builds `wa.me` deep links with a
prefilled inquiry message (optionally product-specific). The hardcoded
`WHATSAPP_NUMBER` lives here. Contact CTAs, the product pages, and the floating
button (`src/components/layout/WhatsAppFloat.tsx`) all call
`generateWhatsAppUrl()`.

### Routing & layout

App Router pages live in `src/app/<route>/page.tsx` (home, `about`, `products`,
`products/[slug]`, `export-capabilities`, `contact`). Each `page.tsx` is a thin
server component that pulls data and delegates rendering to a client component in
`src/components/<area>/` (e.g. `ProductPageContent`, `ContactContent`). The
shared chrome (`Header`, `Footer`, `WhatsAppFloat`) is mounted once in the root
layout.

> `next.config.ts` sets `trailingSlash: true` — always write internal links and
> canonical URLs **with** a trailing slash (`/products/`, not `/products`).
> `images.unoptimized: true` is required for static export, so `next/image` does
> no server optimization.

### Components, styling, UI kit

- Path alias `@/*` → `src/*` (see `components.json` aliases).
- `src/components/ui/` holds the shadcn-style primitives. This project uses the
  **`base-nova`** shadcn style on **`@base-ui/react`** (not Radix) and
  **lucide-react v1**. Add primitives with the `shadcn` CLI; check imports
  resolve to `@base-ui/react`.
- Styling is Tailwind v4 (config-less, configured via `src/app/globals.css` and
  `@tailwindcss/postcss`). Merge classes with `cn()` from `src/lib/utils.ts`.
- Animations use **`motion`** (the `motion`/Framer successor package), seen in
  `AuroraBackground`, `AnimatedCounter`, and the `*AnimatedSections` components.
- Fonts (`Inter`, `Outfit`, `Geist`) are loaded via `next/font/google` in the
  root layout and exposed as CSS variables.
