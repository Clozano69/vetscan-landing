"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

const SRC = "/videos/veterinaria.mp4";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/**
 * Video decorativo de fondo del hero. El archivo es vertical (9:16): en escritorio ocupa una
 * columna a la derecha para no ampliarlo; en pantallas menores cubre todo, bajo una capa clara.
 * Con `prefers-reduced-motion` se queda quieto en el primer fotograma.
 * No recibe el puntero: no bloquea clics ni el desplazamiento.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  // En el servidor no se sabe la preferencia: el video se monta al hidratar.
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => null,
  );

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (reduced) {
      video.pause();
      video.currentTime = 0;
      return;
    }
    video.muted = true; // requisito de los navegadores para reproducir solos
    video.play().catch(() => {}); // si el navegador lo impide, queda el primer fotograma
  }, [reduced]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      {/* Columna del video: nunca más ancha que 40rem; su borde izquierdo se funde con el fondo. */}
      <div className="absolute inset-0 lg:left-auto lg:w-[min(46%,40rem)] lg:mask-[linear-gradient(to_right,transparent,black_28%)]">
      {reduced !== null && (
        <video
          ref={ref}
          src={SRC}
          autoPlay={!reduced}
          loop
          muted
          playsInline
          preload="auto"
          tabIndex={-1}
          disablePictureInPicture
          className="absolute inset-0 h-full w-full object-cover object-center lg:object-[50%_30%]"
        />
      )}
      {/* Capa de marca: densa donde el texto va sobre el video; apenas un tinte en escritorio. */}
      <div className="absolute inset-0 bg-pearl/84 lg:bg-violet-200/10" />
      </div>
      {/* Fundido con la sección siguiente. */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-pearl" />
    </div>
  );
}
