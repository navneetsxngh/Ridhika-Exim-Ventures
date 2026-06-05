import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { getAllProducts } from "./lib/products";

export { getSeoForPath, renderSeoTags } from "./lib/seo";

export function render(url: string): { html: string } {
  const html = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
  return { html };
}

/** All routes that should be prerendered to static HTML at build time. */
export function getRoutesToPrerender(): string[] {
  const staticRoutes = [
    "/",
    "/about/",
    "/products/",
    "/export-capabilities/",
    "/contact/",
  ];
  const productRoutes = getAllProducts().map(
    (product) => `/products/${product.slug}/`
  );
  return [...staticRoutes, ...productRoutes];
}

/** Product slugs, used to build the sitemap. */
export function getProductSlugs(): string[] {
  return getAllProducts().map((product) => product.slug);
}
