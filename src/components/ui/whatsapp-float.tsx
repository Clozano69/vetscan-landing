import { uiText, whatsappMessages } from "@/data/vetscan-data";
import { whatsappUrl } from "@/lib/contact";
import { WhatsAppIcon } from "./icon";

/**
 * Botón flotante discreto para dudas rápidas, en violeta de marca.
 * El aro blanco lo separa de las zonas azul oscuro (violeta sobre navy no contrasta lo suficiente).
 * Pequeño y solo ícono para no competir con el CTA primario (violeta) de agenda.
 * Va dentro de un <aside> con nombre para que no quede fuera de las zonas (landmarks) de la página.
 */
export function WhatsAppFloat() {
  return (
    <aside aria-label={uiText.quickContactRegion}>
      <a
        href={whatsappUrl(whatsappMessages.quickQuestion)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={uiText.quickWhatsappLabel}
        title={uiText.quickWhatsappLabel}
        className="press fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40 flex size-12 items-center justify-center rounded-full border-2 border-canvas bg-action text-ink-inverse shadow-fab hover:bg-action-hover hover:shadow-fab-hover focus-visible:rounded-full focus-visible:bg-action-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand focus-visible:ring-6 focus-visible:ring-violet-200"
      >
        <WhatsAppIcon size={24} />
      </a>
    </aside>
  );
}
