import Link from "next/link";
import { Container } from "@/components/ui/container";
import type { LegalPage } from "@/data/types";

/** Página legal provisional: el texto definitivo lo aporta el cliente. */
export function LegalPlaceholder({ page }: { page: LegalPage }) {
  return (
    <main id="contenido" tabIndex={-1} className="flex-1 bg-pearl py-section focus:outline-none">
      <Container className="flex max-w-3xl flex-col gap-6">
        <Link href="/" className="text-small font-semibold text-action hover:underline">
          ← Volver al inicio
        </Link>
        <h1 className="text-h1">{page.title}</h1>
        <p className="text-lead text-ink-muted">{page.description}</p>
      </Container>
    </main>
  );
}
