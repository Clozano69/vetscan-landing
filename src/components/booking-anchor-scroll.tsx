"use client";

import { useEffect } from "react";

/**
 * Hace que todo enlace a `#agendar` de la página principal desplace siempre hasta el asistente,
 * también cuando la dirección ya termina en `#agendar` (en ese caso el router no se mueve).
 * Desde otras rutas, con teclas modificadoras o sin JavaScript, el enlace funciona normal.
 */
export function BookingAnchorScroll() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.('a[href="/#agendar"], a[href="#agendar"]');
      const target = document.getElementById("agendar");
      if (!link || !target || window.location.pathname !== "/") return;

      event.preventDefault(); // el router de Next respeta esta señal y no navega
      if (window.location.hash !== "#agendar") window.history.pushState(null, "", "#agendar");
      // La suavidad la define `scroll-behavior` en CSS (se anula con «reducir movimiento»).
      target.scrollIntoView({ block: "start" });
    }
    // Fase de captura: antes de que el enlace de Next procese el clic.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
