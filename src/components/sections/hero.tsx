import { BookingCtaBorder } from "@/components/booking-cta-border";
import { BrandWordmark } from "@/components/ui/brand-wordmark";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { PulseLine } from "@/components/ui/pulse-line";
import { brand, trustItems, valueProposition } from "@/data/vetscan-data";
import { whatsappUrl } from "@/lib/contact";

/**
 * Hero (Atención).
 * Pieza firma: medallón con el logo y una línea de pulso (ECG) que se dibuja en bucle,
 * tomada del propio logo. Cuando el cliente entregue fotografía real (mascota en casa,
 * ecógrafo), reemplazar el medallón por la foto manteniendo la línea de pulso.
 */
export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="overflow-x-clip bg-pearl py-section-sm lg:py-section">
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16">
        {/* Texto */}
        <div className="flex flex-col items-start gap-6">
          <BrandWordmark className="text-h1" />
          <Badge tone="brand">{valueProposition.eyebrow}</Badge>
          <h1 id="hero-title" className="text-h1">
            {valueProposition.headline}
          </h1>
          <p className="text-lead max-w-prose-vet text-ink-muted">
            {valueProposition.subheadline}
          </p>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <BookingCtaBorder>
              <Button size="lg" href={whatsappUrl(valueProposition.primaryCta.whatsappMessage)}>
                {valueProposition.primaryCta.label}
              </Button>
            </BookingCtaBorder>
            <Button size="lg" variant="secondary" href={valueProposition.secondaryCta.href}>
              {valueProposition.secondaryCta.label}
            </Button>
          </div>

          <ul className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {trustItems.map((item) => (
              <li key={item.id} className="flex items-center gap-2 text-small font-semibold text-ink-muted">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-trust-soft text-trust">
                  <Icon name={item.icon} size={16} />
                </span>
                {item.title}
              </li>
            ))}
          </ul>
        </div>

        {/* Pieza visual */}
        <div className="relative mx-auto aspect-square w-full max-w-xs sm:max-w-sm lg:max-w-md">
          <div className="absolute inset-0 rounded-bento-lg border border-line bg-linear-to-br from-action-soft via-canvas to-pearl shadow-float" />
          <Image
            src={brand.logo.src}
            alt={brand.logo.alt}
            width={brand.logo.width}
            height={brand.logo.height}
            loading="eager"
            sizes="(min-width: 1024px) 340px, (min-width: 640px) 300px, 260px"
            className="absolute left-1/2 top-[44%] size-[72%] -translate-x-1/2 -translate-y-1/2"
          />
          <PulseLine className="absolute inset-x-[8%] bottom-[7%] w-[84%] text-action" />
        </div>
      </Container>
    </section>
  );
}
