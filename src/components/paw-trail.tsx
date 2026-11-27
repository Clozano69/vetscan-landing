"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PawPrint, type PawKind } from "@/components/ui/paw-print";
import { cn } from "@/lib/cn";

/**
 * Rastro de huellas ligado al scroll.
 *
 * Baja por el margen lateral libre de cada sección y cruza de lado únicamente por la
 * franja de padding entre secciones, así nunca pisa textos, botones ni formularios.
 * Termina sobre el elemento `[data-trail-end]` (la huella de la sección de llegada).
 *
 * - Solo en pantallas ≥ 80rem: por debajo no hay margen libre.
 * - Posiciones fijas; al hacer scroll solo cambia `data-on` (anima transform y opacity).
 * - Con prefers-reduced-motion el rastro aparece completo y quieto.
 */

const WIDE_QUERY = "(min-width: 80rem)";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

const STRIDE = 70; // px entre pisadas
const SIDE_STEP = 8; // px a izquierda/derecha del eje (patas alternas)
const MIN_GUTTER = 48; // margen libre mínimo para dibujar el rastro
const REVEAL_LINE = 0.72; // se revela al cruzar el 72 % del alto de la ventana
const CROSS_SPREAD = 220; // px de scroll (antes y después) que dura cada cruce

interface Paw {
  x: number;
  y: number;
  angle: number;
  kind: PawKind;
  /** Posición de scroll (relativa al contenedor) a partir de la cual se muestra. */
  at: number;
}

interface Point {
  x: number;
  y: number;
  at: number;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

/** Tramo muestreado: `ease` curva el eje X (cruces); en vertical no hay diferencia. */
function segment(from: Point, to: Point): Point[] {
  const samples = 60;
  return Array.from({ length: samples + 1 }, (_, i) => {
    const t = i / samples;
    return {
      x: lerp(from.x, to.x, smooth(t)),
      y: lerp(from.y, to.y, t),
      at: lerp(from.at, to.at, t),
    };
  });
}

/** Reparte pisadas a distancia constante a lo largo de una polilínea. */
function placePaws(points: Point[], kind: PawKind, paws: Paw[]) {
  let pending = STRIDE / 2;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const length = Math.hypot(dx, dy);
    if (length === 0) continue;
    let travelled = pending;
    while (travelled <= length) {
      const t = travelled / length;
      const side = paws.length % 2 === 0 ? SIDE_STEP : -SIDE_STEP;
      paws.push({
        x: Math.round(a.x + dx * t - (dy / length) * side),
        y: Math.round(a.y + dy * t + (dx / length) * side),
        angle: Math.round((Math.atan2(dy, dx) * 180) / Math.PI + 90),
        kind,
        at: Math.round(lerp(a.at, b.at, t)),
      });
      travelled += STRIDE;
    }
    pending = travelled - length;
  }
}

function buildTrail(root: HTMLElement): { paws: Paw[]; endAt: number } | null {
  const sections = Array.from(root.querySelectorAll<HTMLElement>(":scope > section"));
  const end = root.querySelector<HTMLElement>("[data-trail-end]");
  const container = sections[0]?.firstElementChild;
  if (!end || !(container instanceof HTMLElement) || sections.length < 2) return null;

  const rootRect = root.getBoundingClientRect();
  const width = root.clientWidth;
  const gutter =
    container.getBoundingClientRect().left -
    rootRect.left +
    parseFloat(getComputedStyle(container).paddingLeft);
  if (gutter < MIN_GUTTER) return null;

  // Centrado en el margen; en pantallas muy anchas se mantiene cerca del contenido.
  const left = gutter <= 112 ? gutter / 2 : gutter - 56;
  const sides = [left, width - left];

  const endRect = end.getBoundingClientRect();
  const target = {
    x: endRect.left - rootRect.left + endRect.width / 2,
    y: endRect.top - rootRect.top - 32,
  };

  const paws: Paw[] = [];
  // El último <section> es la llegada: no tiene tramo propio.
  const legs = sections.length - 1;
  let cursor: Point = { x: sides[0], y: 48, at: 48 };

  for (let i = 0; i < legs; i++) {
    const current = sections[i];
    const next = sections[i + 1];
    const boundary = next.offsetTop;
    const band =
      0.6 *
      Math.min(
        parseFloat(getComputedStyle(current).paddingBottom),
        parseFloat(getComputedStyle(next).paddingTop),
      );
    const isLast = i === legs - 1;
    const x = sides[i % 2];

    const turn: Point = {
      x,
      y: boundary - band,
      at: Math.max(cursor.at, boundary - CROSS_SPREAD),
    };
    const landing: Point = isLast
      ? { x: target.x, y: target.y, at: target.y }
      : { x: sides[(i + 1) % 2], y: boundary + band, at: boundary + CROSS_SPREAD };

    // Perro y gato se turnan por tramos.
    placePaws(
      [...segment(cursor, turn), ...segment(turn, landing)],
      i % 2 === 0 ? "dog" : "cat",
      paws,
    );
    cursor = landing;
  }

  return { paws, endAt: cursor.at };
}

export function PawTrail({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const [trail, setTrail] = useState<{ paws: Paw[]; endAt: number } | null>(null);

  // 1. Medir y (re)calcular el recorrido cuando cambia el tamaño del contenido.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const wide = window.matchMedia(WIDE_QUERY);
    let frame = 0;
    let signature = "";

    const measure = () => {
      frame = 0;
      const next = wide.matches ? buildTrail(root) : null;
      const nextSignature = JSON.stringify(next);
      if (nextSignature === signature) return;
      signature = nextSignature;
      setTrail(next);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(measure);
    };

    // observe() dispara una primera medición.
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    wide.addEventListener("change", schedule);

    return () => {
      observer.disconnect();
      wide.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  // 2. Revelar según el scroll, sin re-renderizar React.
  useEffect(() => {
    const root = rootRef.current;
    const layer = layerRef.current;
    if (!root || !layer || !trail) return;

    const nodes = Array.from(layer.children) as HTMLElement[];
    const end = root.querySelector<HTMLElement>("[data-trail-end]");
    const reduced = window.matchMedia(REDUCED_QUERY);
    let frame = 0;
    let shown = 0;
    let synced = false;

    const update = () => {
      frame = 0;
      const line = reduced.matches
        ? Number.POSITIVE_INFINITY
        : window.innerHeight * REVEAL_LINE - root.getBoundingClientRect().top;

      // Primera pasada: poner cada huella en su estado, sin apagarlas antes.
      if (!synced) {
        synced = true;
        nodes.forEach((node, i) => {
          if (trail.paws[i].at <= line) node.dataset.on = "true";
          else delete node.dataset.on;
        });
        shown = nodes.filter((node) => node.dataset.on).length;
      }
      while (shown < nodes.length && trail.paws[shown].at <= line) {
        nodes[shown++].dataset.on = "true";
      }
      while (shown > 0 && trail.paws[shown - 1].at > line) {
        delete nodes[--shown].dataset.on;
      }
      if (end) end.dataset.arrived = String(line >= trail.endAt);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
      if (end) delete end.dataset.arrived;
    };
  }, [trail]);

  return (
    <div ref={rootRef} className="relative">
      {children}
      {trail && (
        <div
          ref={layerRef}
          aria-hidden="true"
          data-paw-trail=""
          className="pointer-events-none absolute inset-0 overflow-hidden print:hidden"
        >
          {trail.paws.map((paw, index) => (
            <span
              key={index}
              className="group absolute block"
              style={{
                left: paw.x,
                top: paw.y,
                transform: `translate(-50%, -50%) rotate(${paw.angle}deg)`,
              }}
            >
              <span className="block translate-y-2 scale-60 opacity-0 transition-[opacity,translate,scale] duration-500 ease-vet group-data-on:translate-y-0 group-data-on:scale-100 group-data-on:opacity-55">
                <PawPrint
                  kind={paw.kind}
                  className={cn(paw.kind === "dog" ? "size-8 text-action" : "size-7 text-brand")}
                />
              </span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
