import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "neutral" | "brand" | "trust" | "urgency";

const tones: Record<Tone, string> = {
  neutral: "bg-pearl-deep text-ink-muted",
  brand: "bg-action-soft text-action border border-action-line",
  trust: "bg-trust-soft text-trust",
  urgency: "bg-urgency-soft text-urgency-ink",
};

export function Badge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex w-fit max-w-full items-center gap-1 rounded-full px-3 py-1 text-small font-semibold",
        tones[tone],
        className,
      )}
    >
      <span className="min-w-0 truncate">{children}</span>
    </span>
  );
}
