"use client";

import { BookingCtaBorder } from "@/components/booking-cta-border";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { NavLink } from "@/data/types";
import { cn } from "@/lib/cn";

interface MobileMenuProps {
  links: NavLink[];
  cta: NavLink;
  openLabel: string;
  closeLabel: string;
  menuLabel: string;
}

/**
 * Menú móvil como panel desplegable (patrón Disclosure):
 * - Botón con aria-expanded / aria-controls y etiqueta que cambia (abrir/cerrar).
 * - Esc cierra y devuelve el foco al botón; clic fuera y salir con Tab también cierran.
 * - Cerrado, el panel es `inert` e `invisible`: no se enfoca ni lo leen los lectores.
 * - Se oculta por CSS desde lg, donde aparece la navegación de escritorio.
 */
export function MobileMenu({ links, cta, openLabel, closeLabel, menuLabel }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={wrapperRef}
      className="lg:hidden"
      onBlur={(event) => {
        // Cierra solo si el foco pasa a un elemento fuera del menú (Tab hacia afuera).
        const next = event.relatedTarget as Node | null;
        if (next && !event.currentTarget.contains(next)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((value) => !value)}
        className="press flex size-11 items-center justify-center rounded-control text-brand hover:bg-pearl-deep"
      >
        {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
      </button>

      <nav
        id="mobile-menu"
        aria-label={menuLabel}
        inert={!open}
        className={cn(
          "absolute inset-x-0 top-full overflow-x-clip border-b border-line bg-canvas shadow-float",
          "transition-[opacity,transform,visibility] duration-(--duration-base) ease-vet",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
      >
        <Container className="py-4">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center rounded-control px-3 font-display text-lead font-semibold text-ink hover:bg-pearl"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          {/* Wrapper con la visibilidad: el display del botón anularía un «hidden» directo */}
          <div className="mt-4 sm:hidden">
            <BookingCtaBorder emphasis="secondary" active={open}>
              <Button
                href={cta.href}
                onClick={() => setOpen(false)}
                variant="secondary"
                size="lg"
                className="w-full"
              >
                {cta.label}
              </Button>
            </BookingCtaBorder>
          </div>
        </Container>
      </nav>
    </div>
  );
}
