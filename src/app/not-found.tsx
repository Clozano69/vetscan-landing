import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PulseLine } from "@/components/ui/pulse-line";
import { whatsappMessages } from "@/data/vetscan-data";
import { whatsappUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Página no encontrada | Vetscan",
  robots: { index: false, follow: false },
};

/** 404 con marca: ofrece volver al inicio o escribir por WhatsApp. */
export default function NotFound() {
  return (
    <main id="contenido" tabIndex={-1} className="flex-1 bg-pearl py-section focus:outline-none">
      <Container className="flex flex-col items-center gap-6 text-center">
        <PulseLine className="w-48 text-action" />
        <p className="eyebrow text-action">Error 404</p>
        <h1 className="text-h1 max-w-prose-vet">Esta página no existe</h1>
        <p className="text-lead max-w-prose-vet text-ink-muted">
          El enlace puede estar roto o la página fue movida. Puedes volver al inicio o escribirnos y te
          ayudamos.
        </p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button size="lg" href="/">
            Volver al inicio
          </Button>
          <Button size="lg" variant="secondary" href={whatsappUrl(whatsappMessages.quickQuestion)}>
            Escribir por WhatsApp
          </Button>
        </div>
      </Container>
    </main>
  );
}
