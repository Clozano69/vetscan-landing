"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

/**
 * Los comentarios giran en una órbita elíptica con profundidad (adaptación del efecto de
 * OrbitImages a tarjetas con texto).
 *
 * - Cada comentario se detiene al frente para poder leerlo y luego gira al siguiente.
 * - Arrastrar, clic en una tarjeta de atrás, flechas y puntos cambian el comentario.
 * - Se detiene al pasar el cursor, fuera de pantalla y con el botón de pausa.
 * - Con prefers-reduced-motion (o sin JavaScript) queda la cuadrícula normal.
 * - Todas las tarjetas siguen en el HTML y las leen los lectores de pantalla.
 */

const HOLD_MS = 6000; // tiempo de lectura de cada comentario
const TURN_MS = 1100; // duración del giro
const BACK_SCALE = 0.72; // tamaño en el punto más lejano
const BACK_FADE = 0.6; // velo en el punto más lejano
const MAX_RADIUS_X = 460;

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

const subscribeReduced = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mod = (value: number, n: number) => ((value % n) + n) % n;

export interface OrbitLabels {
  region: string;
  previous: string;
  next: string;
  pause: string;
  play: string;
  /** `{n}` se reemplaza por la posición. */
  goTo: string;
}

interface Engine {
  /** Gira por el camino más corto hasta dejar `index` al frente. */
  show: (index: number) => void;
  step: (direction: 1 | -1) => void;
  setPlaying: (playing: boolean) => void;
}

const controlClass =
  "press flex size-11 items-center justify-center rounded-full border border-line-strong bg-canvas text-brand hover:border-brand";

export function TestimonialsOrbit({ items, labels }: { items: ReactNode[]; labels: OrbitLabels }) {
  // En el servidor se asume movimiento reducido: sale la cuadrícula y no hay saltos sin JS.
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => true,
  );
  const orbit = !reduced && items.length > 1;

  const stageRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const [front, setFront] = useState(0);
  const [playing, setPlaying] = useState(true);
  const playingRef = useRef(playing);

  useEffect(() => {
    playingRef.current = playing;
    engineRef.current?.setPlaying(playing);
  }, [playing]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!orbit || !stage) return;
    const cards = Array.from(stage.querySelectorAll<HTMLElement>("[data-orbit-card]"));
    const path = stage.querySelector<SVGEllipseElement>("ellipse");
    const count = cards.length;

    let position = 0; // índice (continuo) que está al frente
    let radiusX = 0;
    let radiusY = 0;
    let turn: { from: number; to: number; start: number } | null = null;
    let drag: { id: number; x: number; from: number; moved: boolean } | null = null;
    let suppressClick = false;
    let hovered = false;
    let visible = false;
    let frame = 0;
    let timer = 0;

    const render = () => {
      cards.forEach((card, index) => {
        const angle = ((index - position) / count) * Math.PI * 2;
        const depth = (Math.cos(angle) + 1) / 2; // 1 = al frente
        const x = Math.sin(angle) * radiusX;
        const y = Math.cos(angle) * radiusY;
        const scale = BACK_SCALE + (1 - BACK_SCALE) * depth;
        card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        card.style.zIndex = String(10 + Math.round(depth * 100));
        card.style.setProperty("--orbit-fade", (BACK_FADE * (1 - depth)).toFixed(3));
        card.dataset.front = String(depth > 0.98);
      });
    };

    const measure = () => {
      const width = stage.clientWidth;
      const cardWidth = cards[0].offsetWidth;
      const fit = (width - cardWidth * (BACK_SCALE + 0.07)) / 2 / 0.866;
      radiusX = Math.max(24, Math.min(MAX_RADIUS_X, fit));
      radiusY = width < 640 ? 28 : 48;
      path?.setAttribute("rx", String(Math.min(width / 2 - 2, radiusX * 1.12)));
      path?.setAttribute("ry", String(radiusY * 1.6));
      render();
    };

    const stop = () => {
      window.clearTimeout(timer);
      timer = 0;
    };

    // Programa el siguiente giro solo cuando nada lo está impidiendo.
    const schedule = () => {
      stop();
      if (!playingRef.current || hovered || !visible || drag || turn || document.hidden) return;
      timer = window.setTimeout(() => go(Math.round(position) + 1), HOLD_MS);
    };

    const tick = (now: number) => {
      frame = 0;
      if (!turn) return;
      const t = Math.min(1, (now - turn.start) / TURN_MS);
      position = turn.from + (turn.to - turn.from) * ease(t);
      render();
      if (t < 1) {
        frame = requestAnimationFrame(tick);
        return;
      }
      position = mod(turn.to, count);
      turn = null;
      render();
      schedule();
    };

    const go = (target: number) => {
      stop();
      cancelAnimationFrame(frame);
      turn = { from: position, to: target, start: performance.now() };
      setFront(mod(target, count));
      frame = requestAnimationFrame(tick);
    };

    engineRef.current = {
      show: (index) => {
        const delta = mod(index - position + count / 2, count) - count / 2;
        go(Math.round(position + delta));
      },
      step: (direction) => go(Math.round(turn ? turn.to : position) + direction),
      setPlaying: schedule,
    };

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      hovered = true;
      stop();
    };
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      hovered = false;
      schedule();
    };

    const onDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX, from: position, moved: false };
      suppressClick = false;
    };
    const onMove = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.x;
      if (!drag.moved) {
        if (Math.abs(dx) < 8) return;
        drag.moved = true;
        turn = null;
        cancelAnimationFrame(frame);
        stop();
        stage.setPointerCapture(event.pointerId);
      }
      position = drag.from - dx / Math.max(220, cards[0].offsetWidth * 0.9);
      render();
    };
    const onUp = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      const { from, moved } = drag;
      drag = null;
      if (!moved) {
        schedule();
        return;
      }
      suppressClick = true;
      const delta = position - from;
      const steps = Math.abs(delta) < 0.12 ? 0 : Math.sign(delta) * Math.max(1, Math.round(Math.abs(delta)));
      go(Math.round(from) + steps);
    };

    const onClick = (event: MouseEvent) => {
      if (suppressClick) {
        suppressClick = false;
        return;
      }
      const card = (event.target as Element).closest<HTMLElement>("[data-orbit-card]");
      if (card && card.dataset.front !== "true") engineRef.current?.show(cards.indexOf(card));
    };

    stage.addEventListener("pointerenter", onEnter);
    stage.addEventListener("pointerleave", onLeave);
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    stage.addEventListener("click", onClick);
    document.addEventListener("visibilitychange", schedule);

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(stage);
    const intersection = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        schedule();
      },
      { threshold: 0.4 },
    );
    intersection.observe(stage);
    measure();

    return () => {
      stop();
      cancelAnimationFrame(frame);
      engineRef.current = null;
      resizeObserver.disconnect();
      intersection.disconnect();
      stage.removeEventListener("pointerenter", onEnter);
      stage.removeEventListener("pointerleave", onLeave);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("click", onClick);
      document.removeEventListener("visibilitychange", schedule);
      cards.forEach((card) => card.removeAttribute("style"));
      setFront(0);
    };
  }, [orbit]);

  return (
    <div className="flex flex-col gap-4" role="group" aria-label={labels.region}>
      <div
        ref={stageRef}
        data-orbit-stage={orbit ? "" : undefined}
        className={cn("relative", orbit && "touch-pan-y select-none py-10 sm:py-14")}
      >
        {orbit && (
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
            <ellipse
              cx="50%"
              cy="72%"
              fill="none"
              strokeWidth="1.5"
              strokeDasharray="6 10"
              className="stroke-action-line"
            />
          </svg>
        )}

        {/* En órbita todas las tarjetas ocupan la misma celda: el alto es el de la mayor. */}
        <ul
          className={cn(
            "grid",
            orbit ? "justify-items-center" : "grid-cols-1 gap-bento md:grid-cols-2 lg:grid-cols-3",
          )}
        >
          {items.map((item, index) => (
            <li
              key={index}
              data-orbit-card=""
              className={cn(
                "min-w-0",
                orbit
                  ? "relative w-[86%] cursor-pointer [grid-area:1/1] data-[front=true]:cursor-grab sm:w-80 lg:w-96"
                  : "md:max-lg:last:col-span-2",
              )}
            >
              {item}
              {orbit && (
                // Velo de profundidad: las tarjetas siguen opacas para que no se mezcle el texto.
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-bento bg-pearl opacity-(--orbit-fade)"
                />
              )}
            </li>
          ))}
        </ul>
      </div>

      {orbit && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button type="button" className={controlClass} aria-label={labels.previous} onClick={() => engineRef.current?.step(-1)}>
            <ChevronLeft aria-hidden="true" size={20} />
          </button>
          <div className="flex">
            {items.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={labels.goTo.replace("{n}", String(index + 1))}
                aria-current={front === index}
                onClick={() => engineRef.current?.show(index)}
                className="group flex size-8 items-center justify-center rounded-full"
              >
                <span className="size-2.5 rounded-full bg-line-strong transition-[scale,background-color] duration-(--duration-base) group-aria-[current=true]:scale-125 group-aria-[current=true]:bg-action" />
              </button>
            ))}
          </div>
          <button type="button" className={controlClass} aria-label={labels.next} onClick={() => engineRef.current?.step(1)}>
            <ChevronRight aria-hidden="true" size={20} />
          </button>
          <button
            type="button"
            className={controlClass}
            aria-label={playing ? labels.pause : labels.play}
            onClick={() => setPlaying((value) => !value)}
          >
            {playing ? <Pause aria-hidden="true" size={18} /> : <Play aria-hidden="true" size={18} />}
          </button>
        </div>
      )}
    </div>
  );
}
