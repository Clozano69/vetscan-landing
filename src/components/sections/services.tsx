import Image from "next/image";
import { BookingCtaBorder } from "@/components/booking-cta-border";
import { ServiceFilter } from "@/components/service-filter";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { PulseLine } from "@/components/ui/pulse-line";
import { SectionHeading } from "@/components/ui/section-heading";
import { servicesSection, services, uiText } from "@/data/vetscan-data";
import { whatsappUrl } from "@/lib/contact";
import { describePrice } from "@/lib/format";
import { cn } from "@/lib/cn";

/**
 * Interés: servicios en bento grid.
 * El servicio `featured` es la celda grande (oscura); el resto son celdas suaves.
 * Layout: 1 columna (móvil) → 2 (tablet) → 3 (escritorio, la celda destacada ocupa 2×2).
 */
export function Services() {
  // La celda destacada va primero en el DOM (también para lectores de pantalla).
  const ordered = [...services].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  const hasPlaceholders = services.some((s) => s.price.status !== "confirmed");

  return (
    <section
      id={servicesSection.id}
      aria-labelledby="services-title"
      className="overflow-x-clip bg-canvas py-section"
    >
      <Container className="flex flex-col gap-12">
        <SectionHeading
          headingId="services-title"
          eyebrow={servicesSection.eyebrow}
          title={servicesSection.title}
          description={servicesSection.description}
        />

        <ServiceFilter
          options={servicesSection.filters}
          label={servicesSection.filterLabel}
          status={servicesSection.filterStatus}
        >
        <ul data-service-grid="" className="grid grid-cols-1 gap-bento md:grid-cols-2 lg:grid-cols-3">
          {ordered.map((service) => {
            const featured = !!service.featured;
            // La última celda ocupa dos columnas en escritorio (lg:last:col-span-2).
            const wide = service === ordered[ordered.length - 1];
            const price = describePrice(service.price);
            const priceNote =
              service.price.amount !== null && price.isPlaceholder
                ? uiText.priceStatus[service.price.status]
                : "";

            return (
              <li
                key={service.id}
                data-service={service.id}
                className={cn(
                  "min-w-0",
                  featured && "md:col-span-2 lg:row-span-2",
                  "lg:last:col-span-2",
                )}
              >
                <article
                  className={cn(
                    "flex h-full flex-col gap-5",
                    featured
                      ? "rounded-bento-lg bg-contrast p-7 text-contrast-muted shadow-float sm:p-9 lg:p-10"
                      : "bento-soft p-6 md:p-7",
                  )}
                >
                  {/* Foto a sangre en la parte superior: ningún texto queda encima. */}
                  {service.image && (
                    <div
                      data-service-photo=""
                      className={cn(
                        "relative shrink-0 overflow-hidden",
                        featured
                          ? "-mx-7 -mt-7 aspect-3/2 rounded-t-bento-lg sm:-mx-9 sm:-mt-9 sm:aspect-video lg:-mx-10 lg:-mt-10 lg:aspect-auto lg:min-h-72 lg:flex-1"
                          : "-mx-6 -mt-6 aspect-video rounded-t-[calc(var(--radius-bento)-1px)] md:-mx-7 md:-mt-7",
                      )}
                    >
                      <Image
                        src={service.image.src}
                        alt={service.image.alt}
                        fill
                        sizes={
                          featured
                            ? "(min-width: 1024px) 760px, 100vw"
                            : `(min-width: 1024px) ${wide ? 760 : 380}px, (min-width: 768px) 50vw, 100vw`
                        }
                        className={cn("object-cover", !featured && "object-[50%_25%]")}
                      />
                    </div>
                  )}

                  <span
                    className={cn(
                      "flex size-12 items-center justify-center rounded-card",
                      featured ? "bg-contrast-soft text-contrast-ink" : "bg-action-soft text-action",
                    )}
                  >
                    <Icon name={service.icon} size={featured ? 26 : 24} />
                  </span>

                  <div className="flex flex-col gap-2">
                    <h3 className={cn(featured ? "text-h2 font-display text-contrast-ink" : "text-h3")}>
                      {service.name}
                    </h3>
                    <p className={cn(featured ? "text-lead" : "text-ink-muted")}>
                      {service.summary}
                    </p>
                  </div>

                  {featured && (
                    <ul className="flex flex-col gap-2">
                      {service.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Icon name="check" size={20} className="mt-0.5 shrink-0 text-contrast-ink" />
                          <span className="text-contrast-ink">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Con foto, ella ocupa el alto sobrante; sin foto, lo ocupa la línea de pulso. */}
                  {featured && (
                    <div className={cn("hidden items-center lg:flex", !service.image && "flex-1 py-4")}>
                      <PulseLine className="w-full text-contrast-line" />
                    </div>
                  )}

                  <div className="mt-auto flex flex-col gap-4 pt-2">
                    <div>
                      <p
                        className={cn(
                          "tabular font-display font-bold",
                          featured ? "text-h2 text-contrast-ink" : "text-h3",
                        )}
                      >
                        {price.text}
                        <span
                          className={cn(
                            "ml-2 text-small font-medium tracking-normal",
                            featured ? "text-contrast-muted" : "text-ink-subtle",
                          )}
                        >
                          {price.unit}
                        </span>
                      </p>
                      {priceNote && (
                        <p
                          className={cn(
                            "mt-1 text-caption font-semibold",
                            featured ? "text-contrast-muted" : "text-urgency-ink",
                          )}
                        >
                          {priceNote}
                        </p>
                      )}
                    </div>

                    <BookingCtaBorder tone={featured ? "dark" : "light"} emphasis="secondary" className={cn("self-start", !featured && "-ml-3")}>
                      <Button
                        variant={featured ? "inverse" : "ghost"}
                        href={whatsappUrl(service.whatsappMessage)}
                      >
                        {servicesSection.ctaLabel}
                        <Icon name="arrow-right" size={18} />
                      </Button>
                    </BookingCtaBorder>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
        </ServiceFilter>

        <p className="mx-auto max-w-prose-vet text-center text-small text-ink-subtle">
          {hasPlaceholders && <>{servicesSection.exampleNotice} </>}
          {servicesSection.imageNotice}
        </p>
      </Container>
    </section>
  );
}
