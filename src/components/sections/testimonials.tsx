import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { services, testimonials, testimonialsSection } from "@/data/vetscan-data";

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/** Deseo: prueba social. Testimonios marcados como ejemplo hasta tener reales. */
export function Testimonials() {
  const hasPlaceholders = testimonials.some((t) => t.status !== "confirmed");

  return (
    <section
      id={testimonialsSection.id}
      aria-labelledby="testimonials-title"
      className="bg-pearl py-section"
    >
      <Container className="flex flex-col gap-12">
        <SectionHeading
          headingId="testimonials-title"
          eyebrow={testimonialsSection.eyebrow}
          title={testimonialsSection.title}
          description={testimonialsSection.description}
        />

        <ul className="grid grid-cols-1 gap-bento md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => {
            const service = services.find((s) => s.id === t.serviceId);
            return (
              <li key={t.id} className="min-w-0 md:max-lg:last:col-span-2">
                <figure className="bento flex h-full flex-col gap-5 p-6 md:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex size-10 items-center justify-center rounded-full bg-action-soft text-action">
                      <Icon name="quote" size={20} />
                    </span>
                    {t.status !== "confirmed" && <Badge tone="urgency">Ejemplo</Badge>}
                  </div>

                  <blockquote className="flex-1 text-body text-ink">
                    «{t.quote}»
                  </blockquote>

                  <figcaption className="flex items-center gap-3 border-t border-line pt-4">
                    <span
                      aria-hidden="true"
                      className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand font-display text-small font-bold text-ink-inverse"
                    >
                      {initials(t.author)}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-display font-bold">{t.author}</span>
                      <span className="block text-small text-ink-subtle">
                        {t.petType === "gato" ? "Gato" : "Perro"} {t.petName} · {t.zone}
                      </span>
                      {service && (
                        <span className="block truncate text-caption text-action">
                          {service.name}
                        </span>
                      )}
                    </span>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>

        {hasPlaceholders && (
          <p className="mx-auto max-w-prose-vet text-center text-small text-ink-subtle">
            {testimonialsSection.exampleNotice}
          </p>
        )}
      </Container>
    </section>
  );
}
