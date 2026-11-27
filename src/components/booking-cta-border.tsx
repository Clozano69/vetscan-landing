"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import ElectricBorder from "@/components/vendor/ElectricBorder";
import { cn } from "@/lib/cn";
import { brandColors } from "@/tokens/brand-colors";

/**
 * Borde eléctrico de marca para los CTA de agendamiento.
 *
 * El efecto es una capa encima del botón (no lo envuelve en el árbol), así el botón no se
 * vuelve a montar ni pierde el foco cuando la capa aparece o desaparece.
 * - WebGL2 solo mientras el botón está en pantalla (hay un máximo de contextos por página).
 * - Con prefers-reduced-motion o sin WebGL2: borde estático.
 * - `active={false}` (p. ej. botón deshabilitado) no dibuja nada.
 */

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

const subscribeReduced = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

let webgl2Support: boolean | undefined;
function supportsWebgl2() {
  if (webgl2Support === undefined) {
    const gl = document.createElement("canvas").getContext("webgl2");
    webgl2Support = Boolean(gl);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return webgl2Support;
}

const noopSubscribe = () => () => {};

const tones = {
  light: { color: brandColors.violet600, glowColor: brandColors.violet400, theme: "light" },
  dark: { color: brandColors.violet300, glowColor: brandColors.navy200, theme: "dark" },
} as const;

const emphases = {
  primary: { thickness: 1.7, speed: 1, glow: 0.9, intensity: 1.1, strands: 3, arcs: 0.35 },
  secondary: { thickness: 1.2, speed: 0.7, glow: 0.5, intensity: 0.9, strands: 2, arcs: 0 },
} as const;

interface BookingCtaBorderProps {
  children: ReactNode;
  tone?: keyof typeof tones;
  emphasis?: keyof typeof emphases;
  active?: boolean;
  className?: string;
}

export function BookingCtaBorder({
  children,
  tone = "light",
  emphasis = "primary",
  active = true,
  className,
}: BookingCtaBorderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [failed, setFailed] = useState(false);
  // En el servidor no se sabe: no se dibuja nada hasta hidratar.
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => null,
  );
  const supported = useSyncExternalStore(noopSubscribe, supportsWebgl2, () => null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "80px" },
    );
    observer.observe(element);
    // Los eventos del canvas no burbujean: se escuchan en fase de captura.
    const onLost = () => setFailed(true);
    element.addEventListener("webglcontextlost", onLost, true);
    return () => {
      observer.disconnect();
      element.removeEventListener("webglcontextlost", onLost, true);
    };
  }, []);

  const ready = reduced !== null && supported !== null;
  const animated = ready && !reduced && supported && !failed;

  return (
    <div ref={ref} className={cn("relative grid", className)} data-booking-cta="">
      {children}
      {active && ready && !animated && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -inset-1 rounded-card border-2",
            tone === "dark" ? "border-contrast-muted" : "border-action",
          )}
        />
      )}
      {active && animated && inView && (
        <ElectricBorder
          {...tones[tone]}
          {...emphases[emphasis]}
          borderRadius={12} // = --radius-control
          offset={3} // separa la corriente del texto
          chaos={0.35}
          spread={0.25}
          flicker={0.2}
          cursorRadius={80}
          interactive
          onUnavailable={() => setFailed(true)}
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        />
      )}
    </div>
  );
}
