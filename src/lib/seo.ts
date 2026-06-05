import { getProductBySlug, type Product } from "./products";
import { generateProductJsonLd, siteMetadata } from "./metadata";

const SITE_URL = siteMetadata.url;
const SITE_NAME = siteMetadata.name;

export interface SeoData {
  title: string;
  description: string;
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogUrl?: string;
  ogImage?: string;
  ogType?: string;
  jsonLd?: string;
}

const withSuffix = (t: string) => `${t} | ${SITE_NAME}`;

const staticSeo: Record<string, SeoData> = {
  "/": {
    title:
      "Ridhika Exim Ventures — Premium Agricultural Products Exporter from India",
    description: siteMetadata.description,
    canonical: `${SITE_URL}/`,
    ogUrl: `${SITE_URL}/`,
  },
  "/about/": {
    title: withSuffix("About Us — Premium Agricultural Exporter from India"),
    description:
      "Learn about Ridhika Exim Ventures — a trusted Indian export house supplying premium Aloe Vera products, herbal powders, spices, pulses, chickpeas, beans, and cocopeat to global markets.",
    canonical: `${SITE_URL}/about/`,
    ogTitle: "About Ridhika Exim Ventures — Premium Agricultural Exporter",
    ogDescription:
      "A trusted Indian export house dedicated to supplying premium agricultural, herbal, and sustainable products to businesses worldwide.",
    ogUrl: `${SITE_URL}/about/`,
  },
  "/products/": {
    title:
      "Premium Agricultural Exports & Product Catalog — Ridhika Exim Ventures",
    description:
      "Browse our complete catalog of premium Indian exports: Aloe Vera gel, juice and powders, herbal powders, spices, pulses, chickpeas, beans, and cocopeat products.",
    canonical: `${SITE_URL}/products/`,
    ogTitle: "Product Catalog — Ridhika Exim Ventures",
    ogDescription:
      "Explore our premium selection of agricultural, herbal, and sustainable products sourced directly from India.",
    ogUrl: `${SITE_URL}/products/`,
  },
  "/export-capabilities/": {
    title: withSuffix("Export Capabilities — Packaging, Documentation & Shipping"),
    description:
      "Explore Ridhika Exim Ventures' end-to-end export capabilities — packaging solutions, container loading, export documentation, quality assurance, and global shipping from India.",
    canonical: `${SITE_URL}/export-capabilities/`,
    ogTitle: "Export Capabilities — Ridhika Exim Ventures",
    ogDescription:
      "Packaging, documentation, quality assurance, and global shipping for premium Indian agricultural products.",
    ogUrl: `${SITE_URL}/export-capabilities/`,
  },
  "/contact/": {
    title: withSuffix("Contact Us — Get in Touch for Export Inquiries"),
    description:
      "Contact Ridhika Exim Ventures for bulk export inquiries, product pricing, samples, and partnership opportunities. Reach us via WhatsApp or email.",
    canonical: `${SITE_URL}/contact/`,
    ogTitle: "Contact Ridhika Exim Ventures",
    ogDescription:
      "Get in touch for export inquiries, product pricing, and partnership opportunities.",
    ogUrl: `${SITE_URL}/contact/`,
  },
};

function productSeo(product: Product): SeoData {
  const title = `${product.name} — Export Quality | ${SITE_NAME}`;
  const url = `${SITE_URL}/products/${product.slug}/`;
  const image = `${SITE_URL}${product.imagePath}`;
  return {
    title,
    description: product.description,
    canonical: url,
    ogTitle: title,
    ogDescription: product.description,
    ogUrl: url,
    ogImage: image,
    ogType: "website",
    jsonLd: generateProductJsonLd(product),
  };
}

const notFoundSeo: SeoData = {
  title: withSuffix("Page Not Found"),
  description: "The page you are looking for could not be found.",
};

/** Resolve the SEO metadata for any route path (trailing slash optional). */
export function getSeoForPath(pathname: string): SeoData {
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (staticSeo[path]) return staticSeo[path];

  const match = path.match(/^\/products\/([^/]+)\/$/);
  if (match) {
    const product = getProductBySlug(match[1]);
    if (product) return productSeo(product);
  }
  return notFoundSeo;
}

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Render the SEO metadata to an HTML <head> fragment (used when prerendering). */
export function renderSeoTags(seo: SeoData): string {
  const ogTitle = seo.ogTitle ?? seo.title;
  const ogDesc = seo.ogDescription ?? seo.description;

  return [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}"/>`,
    `<meta name="robots" content="index, follow"/>`,
    seo.canonical ? `<link rel="canonical" href="${esc(seo.canonical)}"/>` : "",
    `<meta property="og:type" content="${esc(seo.ogType ?? "website")}"/>`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}"/>`,
    `<meta property="og:title" content="${esc(ogTitle)}"/>`,
    `<meta property="og:description" content="${esc(ogDesc)}"/>`,
    seo.ogUrl ? `<meta property="og:url" content="${esc(seo.ogUrl)}"/>` : "",
    seo.ogImage ? `<meta property="og:image" content="${esc(seo.ogImage)}"/>` : "",
    `<meta name="twitter:card" content="summary_large_image"/>`,
    `<meta name="twitter:title" content="${esc(ogTitle)}"/>`,
    `<meta name="twitter:description" content="${esc(ogDesc)}"/>`,
    seo.ogImage ? `<meta name="twitter:image" content="${esc(seo.ogImage)}"/>` : "",
    seo.jsonLd
      ? `<script type="application/ld+json" id="seo-jsonld">${seo.jsonLd}</script>`
      : "",
  ]
    .filter(Boolean)
    .join("\n    ");
}

function upsertMeta(attr: "name" | "property", key: string, value?: string) {
  const head = document.head;
  const selector = `meta[${attr}="${key}"]`;
  let el = head.querySelector<HTMLMetaElement>(selector);
  if (!value) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    head.appendChild(el);
  }
  el.setAttribute("content", value);
}

/** Apply SEO metadata to the live document (client-side SPA navigation). */
export function applySeoToDocument(seo: SeoData) {
  const head = document.head;
  const ogTitle = seo.ogTitle ?? seo.title;
  const ogDesc = seo.ogDescription ?? seo.description;

  document.title = seo.title;
  upsertMeta("name", "description", seo.description);
  upsertMeta("name", "robots", "index, follow");
  upsertMeta("property", "og:type", seo.ogType ?? "website");
  upsertMeta("property", "og:site_name", SITE_NAME);
  upsertMeta("property", "og:title", ogTitle);
  upsertMeta("property", "og:description", ogDesc);
  upsertMeta("property", "og:url", seo.ogUrl);
  upsertMeta("property", "og:image", seo.ogImage);
  upsertMeta("name", "twitter:card", "summary_large_image");
  upsertMeta("name", "twitter:title", ogTitle);
  upsertMeta("name", "twitter:description", ogDesc);
  upsertMeta("name", "twitter:image", seo.ogImage);

  // Canonical link
  let canonical = head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (seo.canonical) {
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      head.appendChild(canonical);
    }
    canonical.setAttribute("href", seo.canonical);
  } else {
    canonical?.remove();
  }

  // Route-specific JSON-LD (kept separate from the site-wide Organization JSON-LD)
  let jsonLd = head.querySelector<HTMLScriptElement>("#seo-jsonld");
  if (seo.jsonLd) {
    if (!jsonLd) {
      jsonLd = document.createElement("script");
      jsonLd.type = "application/ld+json";
      jsonLd.id = "seo-jsonld";
      head.appendChild(jsonLd);
    }
    jsonLd.textContent = seo.jsonLd;
  } else {
    jsonLd?.remove();
  }
}
