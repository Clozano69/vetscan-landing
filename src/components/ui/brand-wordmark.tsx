import { PawEmblem } from "@/components/ui/paw-emblem";
import { brand, wordmark } from "@/data/vetscan-data";
import { cn } from "@/lib/cn";

/**
 * Marca «Vet [huella] Scan». El tamaño lo define `className` (la huella escala con el texto).
 * Los lectores de pantalla oyen solo el nombre de la marca.
 */
export function BrandWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center font-display font-extrabold tracking-tight", className)}>
      <span aria-hidden="true" className="inline-flex items-center gap-[0.12em]">
        <span className="text-brand">{wordmark.start}</span>
        <PawEmblem className="w-[1.35em] shrink-0" />
        <span className="text-action">{wordmark.end}</span>
      </span>
      <span className="sr-only">{brand.name}</span>
    </span>
  );
}
