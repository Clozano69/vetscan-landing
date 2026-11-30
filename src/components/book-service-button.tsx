"use client";

import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { SELECT_SERVICE_EVENT } from "@/lib/booking-events";

type BookServiceButtonProps = Pick<ComponentProps<typeof Button>, "variant" | "children"> & {
  serviceId: string;
};

/** Enlace al asistente de agendamiento que deja preseleccionado el servicio. */
export function BookServiceButton({ serviceId, variant, children }: BookServiceButtonProps) {
  return (
    <Button
      variant={variant}
      href="/#agendar"
      onClick={() =>
        window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: serviceId }))
      }
    >
      {children}
    </Button>
  );
}
