import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import WebThreads from "@/components/vendor/WebThreads";
import {
  clinicalBenefits,
  clinicalBenefitsTitle,
  processSection,
  processSteps,
} from "@/data/vetscan-data";
import { brandColors } from "@/tokens/brand-colors";

/** Fondo de hilos detrás de los pasos. Ajustar aquí (ver props en React Bits). */
const threads = {
  colors: [brandColors.violet400, brandColors.violet600, brandColors.navy500],
  coreColor: brandColors.violet600,
  backgroundColor: "transparent",
  lightMode: true,
  threadCount: 7,
  speed: 0.18,
  frequency: 5.5,
  spread: 0.28,
  taper: 0.3,
  position: 0.66, // 0 = abajo, 1 = arriba; centra el tejido en las tarjetas
  pinch: 0.5, // punto donde convergen, a lo ancho
  glow: 0.018,
  thickness: 1.8, // grosor; es relativo al alto del fondo
  brightness: 0.55,
  opacity: 0.5,
  grain: 0,
  mouseStrength: 0.35,
  pulseOnClick: false,
  dpr: 1.25, // limita el costo gráfico en pantallas densas
  style: undefined, // obligatorio para TypeScript: el componente es .jsx
};

/** Interés: ¿Por qué Vetscan? — proceso en pasos + beneficios clínicos. */
export function Process() {
  return (
    <section
      id={processSection.id}
      aria-labelledby="process-title"
      className="overflow-x-clip bg-pearl py-section"
    >
      <Container className="flex flex-col gap-12 md:gap-16">
        <SectionHeading
          headingId="process-title"
          eyebrow={processSection.eyebrow}
          title={processSection.title}
          description={processSection.description}
        />

        {/* Pasos con el fondo de hilos detrás. El fondo sobresale por debajo para conservar su alto
            (de él dependen el grosor y la forma). `isolate` mantiene sus z-index aquí dentro. */}
        <div className="relative isolate">
          <div
            aria-hidden="true"
            data-process-threads=""
            className="pointer-events-none absolute -top-10 -bottom-[calc(13.625rem+var(--spacing-section))] left-1/2 z-0 w-screen -translate-x-1/2 mask-[linear-gradient(to_bottom,transparent,black_14%,black_82%,transparent)] md:-top-14 md:-bottom-[calc(19.625rem+var(--spacing-section))]"
          >
            <WebThreads {...threads} />
          </div>

          <ol className="relative z-10 grid grid-cols-1 gap-bento md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, index) => (
              <li
                key={step.id}
                className="group bento-interactive relative flex min-w-0 flex-col gap-4 p-6 md:p-7 md:max-lg:last:col-span-2"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-14 items-center justify-center rounded-card bg-action text-ink-inverse shadow-icon transition-[scale,box-shadow] duration-(--duration-base) ease-vet group-hover:shadow-icon-hover motion-safe:group-hover:scale-110">
                    <Icon name={step.icon} size={28} strokeWidth={2.1} />
                  </span>
                  <span
                    aria-hidden="true"
                    className="tabular font-display text-display text-pearl-deep"
                  >
                    {index + 1}
                  </span>
                </div>
                <h3 className="text-h3">
                  <span className="sr-only">Paso {index + 1}: </span>
                  {step.title}
                </h3>
                <p className="text-ink-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Beneficios clínicos (zona de contraste) */}
        <div className="relative z-10 rounded-bento-lg bg-contrast p-6 sm:p-8 lg:p-12">
          <h3 className="text-h2 mb-8 max-w-prose-vet font-display text-contrast-ink">
            {clinicalBenefitsTitle}
          </h3>
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {clinicalBenefits.map((benefit) => (
              <li key={benefit.id} className="group flex min-w-0 gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-card bg-canvas text-action shadow-icon-contrast transition-[scale,box-shadow] duration-(--duration-base) ease-vet group-hover:shadow-icon-contrast-hover motion-safe:group-hover:scale-110">
                  <Icon name={benefit.icon} size={26} strokeWidth={2.1} />
                </span>
                <div className="min-w-0">
                  <h4 className="font-display text-lead font-bold text-contrast-ink">
                    {benefit.title}
                  </h4>
                  <p className="mt-1 text-contrast-muted">{benefit.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
