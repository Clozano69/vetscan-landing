import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { brand, valueProposition } from "@/data/vetscan-data";
import { whatsappUrl } from "@/lib/contact";

/**
 * Portada provisional (Fase 1–2).
 * La biblioteca de secciones real se construye en la Fase 3.
 */
export default function HomePage() {
  return (
    <main className="flex flex-1 items-center bg-pearl py-section-sm">
      <Container className="flex flex-col items-center gap-8 text-center">
        <Image
          src={brand.logo.src}
          alt={brand.logo.alt}
          width={brand.logo.width}
          height={brand.logo.height}
          priority
          className="size-40 sm:size-48"
        />
        <div className="flex max-w-prose-vet flex-col items-center gap-4">
          <Badge tone="brand">{valueProposition.eyebrow}</Badge>
          <h1 className="text-h1">{valueProposition.headline}</h1>
          <p className="text-lead text-ink-muted">{valueProposition.subheadline}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            size="lg"
            href={whatsappUrl(valueProposition.primaryCta.whatsappMessage)}
          >
            {valueProposition.primaryCta.label}
          </Button>
          <Button size="lg" variant="secondary" href={valueProposition.secondaryCta.href}>
            {valueProposition.secondaryCta.label}
          </Button>
        </div>
      </Container>
    </main>
  );
}
