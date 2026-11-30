"use client";

import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import "./BorderGlow.css";

interface BorderGlowProps {
  children: ReactNode;
  className?: string;
  /** Tres colores del degradado del borde. */
  colors: readonly [string, string, string];
  /** Color del halo exterior. */
  glowColor: string;
  backgroundColor?: string;
  borderRadius?: string;
  /** Alcance del halo exterior, en px. */
  glowRadius?: number;
  /** Opacidad del halo exterior (0–1). */
  glowIntensity?: number;
  /** Opacidad del tinte interior junto al borde (0–1). */
  fillOpacity?: number;
  /** Cercanía al borde (0–100) a partir de la cual aparece el resplandor. */
  edgeSensitivity?: number;
  /** Amplitud del arco iluminado, en % de la vuelta. */
  coneSpread?: number;
}

/**
 * Contenedor con un resplandor en el borde que sigue al cursor.
 * Todas las capas son decorativas y no reciben el puntero. En pantallas táctiles no se activa.
 */
export function BorderGlow({
  children,
  className,
  colors,
  glowColor,
  backgroundColor = "var(--color-canvas)",
  borderRadius = "var(--radius-bento)",
  glowRadius = 24,
  glowIntensity = 0.5,
  fillOpacity = 0.08,
  edgeSensitivity = 35,
  coneSpread = 22,
}: BorderGlowProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Se escribe directo en el estilo: seguir el cursor no vuelve a renderizar el contenido.
  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const element = ref.current;
    if (!element || event.pointerType === "touch") return;
    const rect = element.getBoundingClientRect();
    const halfW = rect.width / 2;
    const halfH = rect.height / 2;
    const x = event.clientX - rect.left - halfW;
    const y = event.clientY - rect.top - halfH;
    // 0 en el centro, 100 en el borde.
    const proximity = Math.min(Math.max(Math.abs(x) / halfW, Math.abs(y) / halfH), 1) * 100;
    const strength = Math.max(0, (proximity - edgeSensitivity) / (100 - edgeSensitivity));
    const angle = (Math.atan2(y, x) * 180) / Math.PI + 90;
    element.style.setProperty("--bg-strength", strength.toFixed(3));
    element.style.setProperty("--bg-angle", `${angle.toFixed(1)}deg`);
  }

  function onPointerLeave() {
    ref.current?.style.setProperty("--bg-strength", "0");
  }

  const style = {
    "--bg-color-1": colors[0],
    "--bg-color-2": colors[1],
    "--bg-color-3": colors[2],
    "--bg-glow-color": glowColor,
    "--bg-surface": backgroundColor,
    "--bg-radius": borderRadius,
    "--bg-glow-radius": `${glowRadius}px`,
    "--bg-glow-intensity": glowIntensity,
    "--bg-fill-opacity": fillOpacity,
    "--bg-spread": `${coneSpread}%`,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      className={cn("border-glow", className)}
      style={style}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <span aria-hidden="true" className="border-glow__halo">
        <span />
      </span>
      <span aria-hidden="true" className="border-glow__fill">
        <span />
      </span>
      <span aria-hidden="true" className="border-glow__edge">
        <span />
      </span>
      <div className="border-glow__content">{children}</div>
    </div>
  );
}
