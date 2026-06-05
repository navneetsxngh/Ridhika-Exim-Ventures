import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { applySeoToDocument, getSeoForPath } from "@/lib/seo";

/**
 * Keeps the document <head> (title, meta, canonical, JSON-LD) in sync with the
 * current route on the client. Build-time HTML is produced separately by the
 * prerender step using the same `getSeoForPath` data, so SEO is identical
 * whether the page is server-rendered or navigated to client-side.
 */
export default function RouteSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    applySeoToDocument(getSeoForPath(pathname));
  }, [pathname]);

  return null;
}
