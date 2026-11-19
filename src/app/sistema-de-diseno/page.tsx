import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { coverage, services } from "@/data/vetscan-data";
import { describePrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "Sistema de diseño · Vetscan",
  robots: { index: false, follow: false },
};

// Clases escritas completas para que Tailwind las detecte.
const swatches = [
  { name: "canvas", cls: "bg-canvas", note: "Fondo base" },
  { name: "pearl", cls: "bg-pearl", note: "Fondo alterno" },
  { name: "pearl-deep", cls: "bg-pearl-deep", note: "Chips / hover" },
  { name: "line", cls: "bg-line", note: "Bordes" },
  { name: "ink", cls: "bg-ink", note: "Texto principal" },
  { name: "ink-muted", cls: "bg-ink-muted", note: "Texto secundario" },
  { name: "brand", cls: "bg-brand", note: "Azul marino logo" },
  { name: "action", cls: "bg-action", note: "CTA primario" },
  { name: "action-soft", cls: "bg-action-soft", note: "Acento suave" },
  { name: "trust", cls: "bg-trust", note: "Confianza / ahorro" },
  { name: "urgency", cls: "bg-urgency", note: "Urgencia" },
  { name: "whatsapp", cls: "bg-whatsapp", note: "Canal WhatsApp" },
];

const typeScale = [
  { token: "text-display", cls: "text-display font-display", sample: "Cuidado en casa" },
  { token: "text-h1", cls: "text-h1 font-display", sample: "Ecografía a domicilio" },
  { token: "text-h2", cls: "text-h2 font-display", sample: "Servicios para tu mascota" },
  { token: "text-h3", cls: "text-h3 font-display", sample: "Consulta veterinaria" },
  { token: "text-lead", cls: "text-lead", sample: "Llevamos el consultorio hasta tu hogar." },
  { token: "text-body", cls: "text-body", sample: "Atención profesional sin el estrés del traslado." },
  { token: "text-small", cls: "text-small text-ink-muted", sample: "Texto secundario y metadatos" },
  { token: "eyebrow", cls: "eyebrow text-action", sample: "Etiqueta de sección" },
];

const shadows = [
  { name: "shadow-bento", cls: "shadow-bento" },
  { name: "shadow-bento-hover", cls: "shadow-bento-hover" },
  { name: "shadow-float", cls: "shadow-float" },
];

export default function DesignSystemPage() {
  // Página interna: oculta (404) salvo en desarrollo o con SHOW_DESIGN_SYSTEM=true.
  if (process.env.NODE_ENV === "production" && process.env.SHOW_DESIGN_SYSTEM !== "true") notFound();

  const featured = services.find((s) => s.featured) ?? services[0];
  const featuredPrice = describePrice(featured.price);
  const longest = [...services].sort((a, b) => b.name.length - a.name.length)[0];

  return (
    <main id="contenido" tabIndex={-1} className="bg-canvas py-section-sm focus:outline-none">
      <Container className="flex flex-col gap-16">
        <header className="flex flex-col gap-3">
          <Badge tone="brand">Fase 2 · Verificación interna</Badge>
          <h1 className="text-h1">Sistema de diseño Vetscan</h1>
          <p className="text-lead max-w-prose-vet text-ink-muted">
            Todo lo que ves usa tokens de <code>src/tokens/theme.css</code>. Esta
            página no se indexa y se elimina o protege antes de publicar.
          </p>
        </header>

        <section aria-labelledby="ds-color">
          <h2 id="ds-color" className="text-h3 mb-6">Paleta con función</h2>
          <ul className="grid grid-cols-2 gap-bento sm:grid-cols-3 lg:grid-cols-6">
            {swatches.map((s) => (
              <li key={s.name} className="bento overflow-hidden">
                <div className={`${s.cls} h-16 border-b border-line`} />
                <div className="p-3">
                  <p className="text-small font-bold">{s.name}</p>
                  <p className="text-caption text-ink-subtle">{s.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="ds-type">
          <h2 id="ds-type" className="text-h3 mb-6">Tipografía fluida</h2>
          <div className="bento divide-y divide-line">
            {typeScale.map((t) => (
              <div key={t.token} className="flex flex-col gap-1 p-5 sm:flex-row sm:items-baseline sm:gap-8">
                <code className="text-caption w-32 shrink-0 text-ink-subtle">{t.token}</code>
                <p className={`${t.cls} min-w-0`}>{t.sample}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="ds-actions">
          <h2 id="ds-actions" className="text-h3 mb-6">Acciones y etiquetas</h2>
          <div className="bento flex flex-col gap-6 p-6">
            <div className="flex flex-wrap gap-3">
              <Button size="lg" href="#">CTA primario</Button>
              <Button size="lg" variant="secondary" href="#">Secundario</Button>
              <Button size="lg" variant="ghost" href="#">Terciario</Button>
              <Button size="lg" variant="whatsapp" href="#">WhatsApp</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge>Neutral</Badge>
              <Badge tone="brand">Marca</Badge>
              <Badge tone="trust">Verificado</Badge>
              <Badge tone="urgency">Cupos limitados hoy</Badge>
            </div>
          </div>
        </section>

        <section aria-labelledby="ds-bento">
          <h2 id="ds-bento" className="text-h3 mb-6">Bento grid, sombras y radios</h2>
          <div className="grid gap-bento md:grid-cols-3">
            <article className="press rounded-bento-lg bg-brand shadow-bento hover:shadow-bento-hover flex flex-col gap-4 p-7 text-ink-inverse md:col-span-2 md:row-span-2">
              <Badge tone="brand">Destacado</Badge>
              <h3 className="text-h2 font-display text-ink-inverse">{featured.name}</h3>
              <p className="text-lead text-navy-100">{featured.summary}</p>
              <p className="tabular text-h2 font-display">
                {featuredPrice.text}
                <span className="text-small ml-2 font-medium tracking-normal text-navy-200">{featuredPrice.unit}</span>
              </p>
              {featuredPrice.isPlaceholder && (
                <p className="text-small text-navy-200">Precio de ejemplo — pendiente de confirmar</p>
              )}
            </article>

            <article className="bento-interactive flex flex-col gap-2 p-6">
              <p className="eyebrow text-trust">Cobertura</p>
              <p className="text-h3 font-display">{coverage.headline}</p>
              <p className="text-small text-ink-muted">{coverage.zones.length} zonas de ejemplo</p>
            </article>

            <article className="rounded-bento border border-line bg-pearl shadow-bento flex min-w-0 flex-col gap-2 p-6">
              <p className="eyebrow text-action">Resiliencia</p>
              <p className="text-h3 font-display line-clamp-2">{longest.name}</p>
              <p className="text-small text-ink-muted line-clamp-2">{longest.description}</p>
            </article>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-bento sm:grid-cols-3">
            {shadows.map((s) => (
              <div key={s.name} className={`${s.cls} rounded-card bg-canvas flex h-24 items-center justify-center`}>
                <code className="text-small text-ink-muted">{s.name}</code>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="ds-glass">
          <h2 id="ds-glass" className="text-h3 mb-6">Vidrio con fallback sólido</h2>
          <div className="rounded-bento-lg bg-contrast relative overflow-hidden p-8">
            <div className="bg-action absolute -top-10 right-10 size-40 rounded-full blur-2xl" aria-hidden />
            <div className="glass rounded-card relative max-w-sm p-5 shadow-float">
              <p className="font-display font-bold">Navbar / tarjeta flotante</p>
              <p className="text-small text-ink-muted">backdrop-filter con color sólido si no hay soporte.</p>
            </div>
          </div>
        </section>
      </Container>
    </main>
  );
}
