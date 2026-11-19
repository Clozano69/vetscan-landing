import { Booking } from "@/components/sections/booking";
import { Coverage } from "@/components/sections/coverage";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { StructuredData } from "@/components/structured-data";
import { Testimonials } from "@/components/sections/testimonials";

/**
 * Orden AIDA
 *  Atención  → Hero
 *  Interés   → Servicios (bento) → ¿Por qué Vetscan? (proceso + beneficios) → Cobertura
 *  Deseo     → Testimonios
 *  Acción    → Agendamiento (BookingWidget, 4 pasos)
 *  Objeciones→ FAQ
 *  Cierre    → Footer (en layout.tsx)
 */
export default function HomePage() {
  return (
    <main id="contenido" tabIndex={-1} className="flex-1 focus:outline-none">
      <Hero />
      <Services />
      <Process />
      <Coverage />
      <Testimonials />
      <Booking />
      <Faq />
      <StructuredData />
    </main>
  );
}
