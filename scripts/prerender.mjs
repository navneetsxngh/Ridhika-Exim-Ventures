// Static prerender step.
//
// Runs after `vite build` (client) and the SSR bundle build. For every route it
// renders the React app to an HTML string + collected <head> tags, injects them
// into the built index.html template, and writes a per-route index.html. Also
// emits a SPA fallback (404.html) and a sitemap.xml.
//
// Result: dist/ contains fully static, per-page HTML — no server required.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const distDir = path.join(root, "dist");
const ssrEntry = path.join(root, ".ssr-dist", "entry-server.js");

const SITE_URL = "https://ridhikaexim.com";

const template = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");
const { render, getRoutesToPrerender, getProductSlugs, getSeoForPath, renderSeoTags } =
  await import(pathToFileURL(ssrEntry).href);

const routes = getRoutesToPrerender();

for (const url of routes) {
  const { html } = render(url);
  const head = renderSeoTags(getSeoForPath(url));
  // Drop the template's default <title>/description so the only ones left are
  // the per-page tags we inject (avoids duplicate title tags).
  const page = template
    .replace(/\s*<title>[\s\S]*?<\/title>/, "")
    .replace(/\s*<meta\s+name="description"[\s\S]*?\/>/, "")
    .replace("<!--app-head-->", head)
    .replace("<!--app-html-->", html);

  const outPath =
    url === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, url.replace(/^\//, "").replace(/\/$/, ""), "index.html");

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, page);
  console.log("prerendered", url, "->", path.relative(root, outPath));
}

// SPA fallback so deep links / refreshes on unknown routes still load the app
// (e.g. GitHub Pages 404.html, Netlify/Cloudflare can also use it).
const fallback = template
  .replace("<!--app-head-->", "")
  .replace("<!--app-html-->", "");
fs.writeFileSync(path.join(distDir, "404.html"), fallback);
console.log("wrote 404.html (SPA fallback)");

// sitemap.xml
const lastmod = new Date().toISOString();
const staticUrls = [
  { loc: "/", priority: "1.0", freq: "weekly" },
  { loc: "/about/", priority: "0.8", freq: "monthly" },
  { loc: "/products/", priority: "0.9", freq: "weekly" },
  { loc: "/export-capabilities/", priority: "0.8", freq: "monthly" },
  { loc: "/contact/", priority: "0.8", freq: "monthly" },
];
const productUrls = getProductSlugs().map((slug) => ({
  loc: `/products/${slug}/`,
  priority: "0.7",
  freq: "weekly",
}));

const entries = [...staticUrls, ...productUrls]
  .map(
    (u) =>
      `  <url>\n    <loc>${SITE_URL}${u.loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${u.freq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
  )
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap);
console.log("wrote sitemap.xml");
