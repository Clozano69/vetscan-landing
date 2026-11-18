import { Check } from "lucide-react";
import { bookingCopy, type BookingStepId } from "@/data/booking-config";
import { cn } from "@/lib/cn";

/** Indicador de progreso de 4 pasos. En móvil solo círculos; las etiquetas quedan para lectores. */
export function Stepper({ current }: { current: BookingStepId }) {
  const steps = bookingCopy.steps;
  return (
    <nav aria-label={bookingCopy.progressLabel}>
      <ol className="flex items-center gap-2">
        {steps.map((step, index) => {
          const state = step.id < current ? "done" : step.id === current ? "current" : "todo";
          const isLast = index === steps.length - 1;
          return (
            <li
              key={step.id}
              aria-current={state === "current" ? "step" : undefined}
              className={cn("flex items-center gap-2", !isLast && "flex-1")}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full font-display text-small font-bold",
                  state === "done" && "bg-trust text-ink-inverse",
                  state === "current" && "bg-action text-ink-inverse shadow-cta",
                  state === "todo" && "bg-pearl-deep text-ink-muted",
                )}
              >
                {state === "done" ? <Check size={16} strokeWidth={3} /> : step.id}
              </span>
              <span
                className={cn(
                  "sr-only text-small font-semibold sm:not-sr-only",
                  state === "current" ? "text-ink" : "text-ink-muted",
                )}
              >
                {step.short}
                {state === "done" && <span className="sr-only"> (completado)</span>}
              </span>
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={cn("h-0.5 flex-1 rounded-full", state === "done" ? "bg-trust" : "bg-line")}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
