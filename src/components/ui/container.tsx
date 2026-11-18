import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Contenedor de página: ancho máximo + gutter fluido. */
export function Container({
  as: Tag = "div",
  className,
  children,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={cn("mx-auto w-full max-w-page px-gutter", className)}>
      {children}
    </Tag>
  );
}
