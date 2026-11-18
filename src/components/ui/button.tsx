import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "whatsapp" | "inverse";
type Size = "md" | "lg";

const base =
  "press inline-flex items-center justify-center gap-2 text-center font-display font-bold " +
  "rounded-control select-none disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  // Único CTA primario por vista.
  primary:
    "bg-action text-ink-inverse shadow-cta hover:bg-action-hover hover:shadow-cta-hover",
  secondary:
    "bg-canvas text-brand border border-line-strong hover:bg-pearl hover:border-brand",
  ghost: "text-brand hover:bg-pearl-deep",
  // Sobre zonas de contraste (fondo oscuro). No es un segundo CTA primario.
  inverse: "bg-canvas text-brand hover:bg-pearl",
  // Solo para el canal WhatsApp (botón flotante / enlaces al canal).
  whatsapp: "bg-whatsapp text-ink-inverse hover:bg-whatsapp-hover",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 py-2 text-small",
  lg: "min-h-14 px-7 py-3 text-body",
};

type AnchorProps = Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;
type NativeButtonProps = Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

type ButtonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
} & ({ href: string } & AnchorProps | { href?: undefined } & NativeButtonProps);

/** Botón o enlace con el mismo aspecto. Con `href` renderiza un enlace. */
export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  href,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href !== undefined) {
    const anchorProps = rest as AnchorProps;
    const external = /^(https?:)?\/\//.test(href);
    return external ? (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...anchorProps}>
        {children}
      </a>
    ) : (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...(rest as NativeButtonProps)}>
      {children}
    </button>
  );
}
