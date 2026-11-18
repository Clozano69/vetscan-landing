import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  /** id del <h2>, para aria-labelledby de la sección. */
  headingId: string;
  align?: "center" | "start";
  className?: string;
}

/** Encabezado estándar de sección: etiqueta + título + descripción. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  headingId,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex max-w-prose-vet flex-col gap-3",
        align === "center" ? "mx-auto items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <p className="eyebrow text-action">{eyebrow}</p>
      <h2 id={headingId} className="text-h1">
        {title}
      </h2>
      {description && <p className="text-lead text-ink-muted">{description}</p>}
    </div>
  );
}
