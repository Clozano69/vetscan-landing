import type { MetadataRoute } from "next";
import { brand } from "@/data/vetscan-data";
import { isIndexable } from "@/lib/site";

/** Sin `SITE_INDEXABLE=true` bloquea todo; al publicar permite el sitio y excluye rutas internas. */
export default function robots(): MetadataRoute.Robots {
  if (!isIndexable()) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/sistema-de-diseno"] },
    sitemap: `${brand.url}/sitemap.xml`,
  };
}
