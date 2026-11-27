import { Container } from "@/components/ui/container";
import { PawEmblem } from "@/components/ui/paw-emblem";
import { PawPrint } from "@/components/ui/paw-print";
import { SectionHeading } from "@/components/ui/section-heading";
import { arrivalSection } from "@/data/vetscan-data";

/**
 * Puente Deseo → Acción: punto de llegada del rastro de huellas, justo antes de agendar.
 * Sin padding inferior: lo aporta la sección de agendamiento (mismo fondo).
 */
export function Arrival() {
  return (
    <section
      id={arrivalSection.id}
      aria-labelledby="arrival-title"
      className="bg-canvas pt-section"
    >
      <Container className="flex flex-col items-center gap-8">
        {/* En pantallas sin rastro lateral: tres pisadas cortas que llevan a la huella. */}
        <div aria-hidden="true" className="flex flex-col items-center gap-2 text-action opacity-55 xl:hidden">
          <PawPrint kind="dog" className="size-7 -translate-x-2 rotate-180" />
          <PawPrint kind="cat" className="size-6 translate-x-2 rotate-180 text-brand" />
          <PawPrint kind="dog" className="size-7 -translate-x-2 rotate-180" />
        </div>

        {/* PawTrail marca `data-arrived` en este elemento cuando el rastro llega. */}
        <div data-trail-end="" className="group w-48 sm:w-64">
          <PawEmblem
            label={arrivalSection.emblemLabel}
            className="w-full transition-[opacity,scale] duration-700 ease-vet group-data-[arrived=false]:scale-90 group-data-[arrived=false]:opacity-20"
          />
        </div>

        <SectionHeading
          headingId="arrival-title"
          eyebrow={arrivalSection.eyebrow}
          title={arrivalSection.title}
          description={arrivalSection.description}
        />
      </Container>
    </section>
  );
}
