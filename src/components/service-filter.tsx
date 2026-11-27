"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import JellyRadio from "@/components/vendor/JellyRadio";
import type { ServiceFilterOption } from "@/data/types";

interface ServiceFilterProps {
  options: ServiceFilterOption[];
  label: string;
  /** Texto para lectores de pantalla; `{count}` se reemplaza. */
  status: string;
  /** La cuadrícula (`[data-service-grid]` con un `[data-service]` por celda). */
  children: ReactNode;
}

/**
 * Filtro de servicios por tipo. Las tarjetas se renderizan en el servidor (todas están en el
 * HTML); aquí solo se ocultan y se marca la cuadrícula para que se reorganice.
 */
export function ServiceFilter({ options, label, status, children }: ServiceFilterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(options[0].value);
  const ids = options.find((option) => option.value === value)?.serviceIds ?? null;

  useEffect(() => {
    const grid = ref.current?.querySelector<HTMLElement>("[data-service-grid]");
    if (!grid) return;
    grid.querySelectorAll<HTMLElement>("[data-service]").forEach((cell) => {
      cell.hidden = ids !== null && !ids.includes(cell.dataset.service ?? "");
    });
    if (ids) grid.dataset.filtered = String(ids.length);
    else delete grid.dataset.filtered;
  }, [ids]);

  return (
    <div ref={ref} className="flex flex-col gap-8">
      <div className="service-filter flex justify-center">
        <JellyRadio
          items={options.map(({ value, label }) => ({ value, label }))}
          value={value}
          onChange={setValue}
          ariaLabel={label}
          size="lg"
          radius={22}
          chipColor="var(--color-pearl-deep)"
          activeColor="var(--color-action)"
          textColor="var(--color-brand)"
          activeTextColor="var(--color-ink-inverse)"
        />
      </div>
      <p role="status" className="sr-only">
        {ids ? status.replace("{count}", String(ids.length)) : ""}
      </p>
      {children}
    </div>
  );
}
