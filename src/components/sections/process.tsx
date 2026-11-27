import { ProcessOrbit } from "@/components/process-orbit";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  clinicalBenefits,
  clinicalBenefitsTitle,
  processSection,
  processSteps,
} from "@/data/vetscan-data";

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

        {/* Pasos */}
        <ol className="grid grid-cols-1 gap-bento md:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <li
              key={step.id}
              className="bento-interactive relative flex min-w-0 flex-col gap-4 p-6 md:p-7 md:max-lg:last:col-span-2"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-card bg-action-soft text-action">
                  <Icon name={step.icon} size={24} />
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

        <ProcessOrbit images={processSection.orbitImages} />

        {/* Beneficios clínicos (zona de contraste) */}
        <div className="rounded-bento-lg bg-contrast p-6 sm:p-8 lg:p-12">
          <h3 className="text-h2 mb-8 max-w-prose-vet font-display text-contrast-ink">
            {clinicalBenefitsTitle}
          </h3>
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {clinicalBenefits.map((benefit) => (
              <li key={benefit.id} className="flex min-w-0 gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-card bg-contrast-soft text-contrast-ink">
                  <Icon name={benefit.icon} size={22} />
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
