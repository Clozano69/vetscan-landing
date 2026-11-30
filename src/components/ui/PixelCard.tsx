"use client";

import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import "./PixelCard.css";

interface PixelCardProps {
  children: ReactNode;
  /** Etiqueta del contenedor. */
  as?: "div" | "article";
  /** Clases de la tarjeta: fondo, borde, radio y disposición. */
  className?: string;
  colors: readonly string[];
  /** Halo interior mientras el efecto está activo. */
  glowColor: string;
  theme?: "light" | "dark";
  /** `hover`: con el cursor. `focus`: cuando algo de dentro recibe el foco. */
  trigger?: "hover" | "focus";
  /** Desde dónde se extienden los píxeles. */
  origin?: "pointer" | "center";
  /** Opacidad máxima de los píxeles (0–1). */
  opacity?: number;
  /** Cuánto se desvanecen al alejarse del origen (0–1). */
  fade?: number;
  gap?: number;
  pixelSize?: number;
}

interface Pixel {
  x: number;
  y: number;
  color: string;
  alpha: number;
  delay: number;
  size: number;
}

/** Duración de la expansión completa y del crecimiento de cada píxel, en ms. */
const SPREAD_MS = 450;
const GROW_MS = 220;

/**
 * Tarjeta con una trama de píxeles que se extiende detrás del contenido.
 * El lienzo no recibe el puntero, solo se anima mientras cambia y no se dibuja
 * con `prefers-reduced-motion` ni en pantallas táctiles.
 */
export function PixelCard({
  children,
  as: Tag = "div",
  className,
  colors,
  glowColor,
  theme = "light",
  trigger = "hover",
  origin = "pointer",
  opacity = theme === "light" ? 0.28 : 0.4,
  fade = 0.6,
  gap = 9,
  pixelSize = 3,
}: PixelCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pixels = useRef<Pixel[]>([]);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function build(originX: number, originY: number) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { clientWidth: width, clientHeight: height } = canvas;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.getContext("2d")?.setTransform(ratio, 0, 0, ratio, 0, 0);

    const reach = Math.hypot(
      Math.max(originX, width - originX),
      Math.max(originY, height - originY),
    );
    const next: Pixel[] = [];
    for (let x = gap / 2; x < width; x += gap) {
      for (let y = gap / 2; y < height; y += gap) {
        const distance = Math.hypot(x - originX, y - originY) / reach;
        next.push({
          x,
          y,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: opacity * (1 - fade * distance),
          delay: distance * SPREAD_MS,
          size: 0,
        });
      }
    }
    pixels.current = next;
  }

  function animate(show: boolean) {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    let previous = start;

    const step = (now: number) => {
      const delta = ((now - previous) / GROW_MS) * pixelSize;
      previous = now;
      let pending = false;
      context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

      for (const pixel of pixels.current) {
        const target = show ? pixelSize : 0;
        if (show && now - start < pixel.delay) pending = true;
        else if (pixel.size !== target) {
          pixel.size = show
            ? Math.min(target, pixel.size + delta)
            : Math.max(target, pixel.size - delta);
          if (pixel.size !== target) pending = true;
        }
        if (pixel.size <= 0) continue;
        context.globalAlpha = pixel.alpha;
        context.fillStyle = pixel.color;
        context.fillRect(
          pixel.x - pixel.size / 2,
          pixel.y - pixel.size / 2,
          pixel.size,
          pixel.size,
        );
      }
      if (pending) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }

  function activate(clientX?: number, clientY?: number) {
    const canvas = canvasRef.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = canvas.getBoundingClientRect();
    const fromPointer = origin === "pointer" && clientX !== undefined && clientY !== undefined;
    build(
      fromPointer ? clientX - rect.left : rect.width / 2,
      fromPointer ? clientY - rect.top : rect.height / 2,
    );
    animate(true);
  }

  const handlers =
    trigger === "hover"
      ? {
          onPointerEnter: (event: PointerEvent) => {
            if (event.pointerType !== "touch") activate(event.clientX, event.clientY);
          },
          onPointerLeave: () => animate(false),
        }
      : { onFocus: () => activate(), onBlur: () => animate(false) };

  return (
    <Tag
      className={cn("pixel-card", className)}
      data-theme={theme}
      data-trigger={trigger}
      style={{ "--pixel-glow": glowColor } as CSSProperties}
      {...handlers}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="pixel-card__canvas" />
      {children}
    </Tag>
  );
}
