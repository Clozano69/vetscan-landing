import { TODO_CLIENTE } from "@/data/types";
import { brand, contact, coverage, services } from "@/data/vetscan-data";
import { facebookUrl, instagramUrl } from "@/lib/contact";

/**
 * Datos estructurados schema.org `VeterinaryCare`, generados SOLO con datos reales del cliente.
 * No se incluyen: dirección, horarios, calificaciones ni precios (aún son TODO_CLIENTE o de ejemplo).
 * Al recibir esos datos, añadirlos aquí (address, openingHoursSpecification).
 */
export function StructuredData() {
  const sameAs = [instagramUrl(), facebookUrl()].filter((u): u is string => Boolean(u));
  const logo = `${brand.url}${brand.logo.src}`;

  const data = {
    "@context": "https://schema.org",
    "@type": "VeterinaryCare",
    "@id": `${brand.url}/#negocio`,
    name: brand.name,
    url: brand.url,
    description: brand.descriptor,
    image: logo,
    logo,
    ...(contact.phone !== TODO_CLIENTE ? { telephone: `+${contact.phone}` } : {}),
    ...(contact.email !== TODO_CLIENTE ? { email: contact.email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    // Zona de servicio declarada por el cliente (Bogotá y la Sabana) + zonas CONFIRMADAS.
    // Las zonas de ejemplo no se publican como reales.
    areaServed: [
      { "@type": "City", name: "Bogotá" },
      { "@type": "AdministrativeArea", name: "Sabana de Bogotá" },
      ...coverage.zones
        .filter((z) => z.status === "confirmed")
        .map((z) => ({ "@type": z.area === "bogota" ? "AdministrativeArea" : "City", name: z.name })),
    ],
    knowsLanguage: "es-CO",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios veterinarios a domicilio",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: service.name, description: service.summary },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      // `<` escapado para que ningún texto pueda cerrar el <script>.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
