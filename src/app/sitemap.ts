import type { MetadataRoute } from "next";
import { brand } from "@/data/vetscan-data";
import { isIndexable } from "@/lib/site";

/**
 * Solo la portada: las páginas legales son provisionales (noindex) y `/sistema-de-diseno` es interna.
 * Añadir las legales aquí cuando tengan su texto definitivo.
 * Vacío mientras el sitio no esté publicado.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return isIndexable() ? [{ url: brand.url, changeFrequency: "monthly", priority: 1 }] : [];
}
