"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { whatsappMessages } from "@/data/vetscan-data";
import { whatsappUrl } from "@/lib/contact";

/** Límite de error con marca: permite reintentar o escribir por WhatsApp (nunca muestra detalles técnicos). */
export default function GlobalRouteError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="contenido" tabIndex={-1} className="flex-1 bg-pearl py-section focus:outline-none">
      <Container className="flex flex-col items-center gap-6 text-center">
        <p className="eyebrow text-urgency-ink">Algo salió mal</p>
        <h1 className="text-h1 max-w-prose-vet">No pudimos cargar esta página</h1>
        <p className="text-lead max-w-prose-vet text-ink-muted">
          Fue un problema de nuestro lado. Inténtalo de nuevo o escríbenos por WhatsApp.
        </p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button size="lg" onClick={reset}>
            Reintentar
          </Button>
          <Button size="lg" variant="secondary" href={whatsappUrl(whatsappMessages.quickQuestion)}>
            Escribir por WhatsApp
          </Button>
        </div>
      </Container>
    </main>
  );
}
