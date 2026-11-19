/**
 * Interruptor de publicación.
 *
 * Mientras `SITE_INDEXABLE` no valga exactamente "true", el sitio NO se indexa:
 * meta robots `noindex`, `robots.txt` con `Disallow: /` y `sitemap.xml` vacío.
 *
 * Para publicar: en Vercel → Settings → Environment Variables → `SITE_INDEXABLE=true`
 * (Production) y redesplegar. No requiere cambios de código.
 */
export function isIndexable(): boolean {
  return process.env.SITE_INDEXABLE === "true";
}
