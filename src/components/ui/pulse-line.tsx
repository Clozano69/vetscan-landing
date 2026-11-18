import { cn } from "@/lib/cn";

/**
 * Línea de pulso (ECG) animada: pieza visual firma de Vetscan, tomada del logo.
 * Decorativa (aria-hidden). Con prefers-reduced-motion queda dibujada y quieta.
 * `className` debe fijar ancho y color con tokens (p. ej. `w-full text-action`).
 */
export function PulseLine({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 60" fill="none" aria-hidden="true" className={cn("h-auto", className)}>
      <path
        d="M0 30 H96 L110 30 L122 8 L140 52 L154 18 L166 30 H320"
        pathLength={1}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pulse-line stroke-current"
      />
    </svg>
  );
}
