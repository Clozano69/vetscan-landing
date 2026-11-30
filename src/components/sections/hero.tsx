import { BookingCtaBorder } from "@/components/booking-cta-border";
import { HeroVideo } from "@/components/hero-video";
import { BrandWordmark } from "@/components/ui/brand-wordmark";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { trustItems, valueProposition } from "@/data/vetscan-data";

/**
 * Hero (Atención).
 * El texto ocupa la izquierda; en escritorio el video de fondo se ve a la derecha.
 */
export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate -mt-(--header-height) overflow-hidden bg-pearl pt-[calc(var(--header-height)+var(--spacing-section-sm))] pb-section-sm lg:pt-[calc(var(--header-height)+var(--spacing-section))] lg:pb-section"
    >
      <Container>
        {/* Texto */}
        <div className="flex flex-col items-start gap-6 lg:max-w-[54%]">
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
              <Button size="lg" href={valueProposition.primaryCta.href}>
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
      </Container>

      {/* Va después del contenido: PawTrail mide el margen con el primer hijo de la sección. */}
      <HeroVideo />
    </section>
  );
}
