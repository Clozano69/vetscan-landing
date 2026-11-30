"use client";

import { ChevronDown } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { BorderGlow } from "@/components/ui/BorderGlow";
import { cn } from "@/lib/cn";
import { brandColors } from "@/tokens/brand-colors";

interface FaqAccordionProps {
  items: Array<{ id: string; question: string; answer: string }>;
}

/**
 * Acordeón accesible (patrón WAI-ARIA Accordion):
 * - Cada pregunta es un <button> con aria-expanded y aria-controls.
 * - Enter / Espacio abren y cierran (nativo del botón).
 * - Flechas ↑ ↓, Inicio y Fin mueven el foco entre preguntas.
 * - El panel cerrado es `inert`: sale del orden de tabulación y de los lectores.
 * - Una pregunta abierta a la vez.
 */
export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);

  function focusButton(index: number) {
    const total = items.length;
    buttons.current[(index + total) % total]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        focusButton(index + 1);
        break;
      case "ArrowUp":
        event.preventDefault();
        focusButton(index - 1);
        break;
      case "Home":
        event.preventDefault();
        focusButton(0);
        break;
      case "End":
        event.preventDefault();
        focusButton(items.length - 1);
        break;
    }
  }

  return (
    <BorderGlow
      colors={[brandColors.violet600, brandColors.violet400, brandColors.navy500]}
      glowColor={brandColors.violet400}
      backgroundColor="var(--color-canvas)"
      borderRadius="var(--radius-bento)"
      glowRadius={24}
      glowIntensity={0.55}
      fillOpacity={0.1}
    >
      <div className="divide-y divide-line">
        {items.map((item, index) => {
          const open = openId === item.id;
          const buttonId = `faq-button-${item.id}`;
          const panelId = `faq-panel-${item.id}`;

          return (
            <div key={item.id}>
              <h3>
                <button
                  ref={(el) => {
                    buttons.current[index] = el;
                  }}
                  id={buttonId}
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenId(open ? null : item.id)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className="press flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-lead font-bold hover:bg-pearl sm:px-6"
                >
                  <span className="min-w-0">{item.question}</span>
                  <ChevronDown
                    aria-hidden="true"
                    size={22}
                    className={cn(
                      "shrink-0 text-action transition-transform duration-(--duration-base) ease-vet",
                      open && "rotate-180",
                    )}
                  />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                inert={!open}
                className={cn(
                  "grid transition-[grid-template-rows] duration-(--duration-slow) ease-vet",
                  open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-ink-muted sm:px-6">{item.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </BorderGlow>
  );
}
