"use client";

import { useSyncExternalStore } from "react";
import { PulseLine } from "@/components/ui/pulse-line";
import OrbitImages from "@/components/vendor/OrbitImages";

/**
 * Franja decorativa entre los pasos y los beneficios clínicos (espacio propio: no tapa nada).
 *
 * La geometría se escala al ancho disponible, así que en móvil se usa una elipse más
 * corta para que las imágenes no queden diminutas.
 * Se frena al pasar el cursor, se pausa fuera de pantalla y queda quieta con
 * prefers-reduced-motion.
 */

const COMPACT_QUERY = "(max-width: 47.999rem)";

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(COMPACT_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

const wide = { radiusX: 560, radiusY: 92, itemSize: 116, height: 250 };
const compact = { radiusX: 280, radiusY: 92, itemSize: 108, height: 170 };

export function ProcessOrbit({ images }: { images: string[] }) {
  const isCompact = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(COMPACT_QUERY).matches,
    () => false,
  );

  return (
    // Alto fijo por CSS: reserva el espacio antes de hidratar.
    <div aria-hidden="true" className="h-42.5 md:h-62.5">
      <OrbitImages
        images={images.map((src) => ({ src, alt: "" }))}
        {...(isCompact ? compact : wide)}
        baseWidth={1400}
        rotation={-3}
        duration={38}
        depth={0.6}
        itemRadius="50%"
        shadow={0.2}
        hoverScale={1.08}
        hoverSpeed={0}
        showPath
        pathColor="var(--color-action-line)"
        pathWidth={1.5}
        pathDash={6}
        draggable
        clickToFront
        centerContent={<PulseLine className="pointer-events-none w-28 text-action md:w-56" />}
      />
    </div>
  );
}
