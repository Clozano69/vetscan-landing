import { PawTrail } from "@/components/paw-trail";
import { Arrival } from "@/components/sections/arrival";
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
 *  Deseo     → Testimonios → Llegada (huella con perro y gato)
 *  Acción    → Agendamiento (BookingWidget, 4 pasos)
 *  Objeciones→ FAQ
 *  Cierre    → Footer (en layout.tsx)
 *
 * PawTrail dibuja el rastro de huellas entre sus <section> hijas y termina en Arrival.
 */
export default function HomePage() {
  return (
    <main id="contenido" tabIndex={-1} className="flex-1 focus:outline-none">
      <PawTrail>
        <Hero />
        <Services />
        <Process />
        <Coverage />
        <Testimonials />
        <Arrival />
      </PawTrail>
      <Booking />
      <Faq />
      <StructuredData />
    </main>
  );
}
