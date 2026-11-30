import { BookingCtaBorder } from "@/components/booking-cta-border";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon, WhatsAppIcon } from "@/components/ui/icon";
import { PixelCard } from "@/components/ui/PixelCard";
import { SectionHeading } from "@/components/ui/section-heading";
import { coverage, coverageSection } from "@/data/vetscan-data";
import { whatsappUrl } from "@/lib/contact";
import { brandColors } from "@/tokens/brand-colors";

const pixelProps = {
  colors: [brandColors.violet300, brandColors.violet400, brandColors.navy200],
  glowColor: brandColors.violet300,
  theme: "light",
  trigger: "hover",
  origin: "pointer",
  opacity: 0.3,
  fade: 0.6,
} as const;

/** Interés: cobertura por zonas (Bogotá y Sabana) + CTA para confirmar la zona. */
export function Coverage() {
  const hasPlaceholders = coverage.zones.some((z) => z.status !== "confirmed");

  return (
    <section
      id={coverageSection.id}
      aria-labelledby="coverage-title"
      className="bg-canvas py-section"
    >
      <Container className="flex flex-col gap-12">
        <SectionHeading
          headingId="coverage-title"
          eyebrow={coverageSection.eyebrow}
          title={coverageSection.title}
          description={coverageSection.description}
        />

        <div className="grid grid-cols-1 gap-bento md:grid-cols-2">
          {coverage.groups.map((group) => {
            const zones = coverage.zones.filter((z) => z.area === group.area);
            return (
              <PixelCard
                {...pixelProps}
                as="article"
                key={group.area}
                className="flex min-w-0 flex-col gap-5 rounded-bento border border-line bg-pearl p-6 md:p-7"
              >
                <div key="titulo" className="flex items-start gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-card bg-action-soft text-action">
                    <Icon name="map-pin" size={24} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-h3">{group.title}</h3>
                    <p className="text-small text-ink-muted">{group.description}</p>
                  </div>
                </div>
                <ul key="zonas" className="flex flex-wrap gap-2">
                  {zones.map((zone) => (
                    <li
                      key={zone.id}
                      className="rounded-full border border-line bg-canvas px-3 py-1.5 text-small font-semibold text-ink-muted"
                    >
                      {zone.name}
                    </li>
                  ))}
                </ul>
              </PixelCard>
            );
          })}

          <PixelCard
            {...pixelProps}
            className="flex flex-col items-start gap-4 rounded-bento-lg border border-action-line bg-action-soft p-6 sm:flex-row sm:items-center sm:justify-between md:col-span-2 md:p-8"
          >
            <p key="pregunta" className="font-display text-h3 font-bold">{coverageSection.ctaPrompt}</p>
            <BookingCtaBorder key="consulta" emphasis="secondary" className="w-full sm:w-auto">
              <Button
                variant="secondary"
                size="lg"
                href={whatsappUrl(coverageSection.ctaWhatsappMessage)}
                className="w-full sm:w-auto"
              >
                <WhatsAppIcon size={20} className="text-whatsapp" />
                {coverageSection.ctaLabel}
              </Button>
            </BookingCtaBorder>
          </PixelCard>
        </div>

        {hasPlaceholders && (
          <p className="mx-auto max-w-prose-vet text-center text-small text-ink-subtle">
            {coverageSection.exampleNotice}
          </p>
        )}
      </Container>
    </section>
  );
}
