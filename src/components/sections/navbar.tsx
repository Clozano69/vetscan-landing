import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { brand, navCta, navLinks, uiText } from "@/data/vetscan-data";
import { MobileMenu } from "./mobile-menu";

/**
 * Barra de navegación fija.
 * El CTA es secundario (outline): el CTA primario violeta vive en el hero/secciones,
 * así nunca hay dos CTA primarios en la misma vista.
 */
export function Navbar() {
  return (
    <header className="glass sticky top-0 z-50 border-b border-line">
      <Container className="flex h-(--header-height) items-center justify-between gap-4">
        <Link href="/" className="press flex min-w-0 items-center gap-2.5 rounded-control">
          {/* alt vacío: el texto «Vetscan» adjunto ya nombra el enlace */}
          <Image
            src={brand.logo.src}
            alt=""
            width={44}
            height={44}
            sizes="44px"
            loading="eager"
            className="size-11 shrink-0"
          />
          <span className="truncate font-display text-lead font-extrabold tracking-tight text-brand">
            {brand.name}
          </span>
        </Link>

        <nav aria-label={uiText.menuLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="press flex min-h-11 items-center rounded-control px-3 font-display text-small font-semibold text-ink-muted hover:bg-pearl hover:text-brand"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <Button variant="secondary" href={navCta.href}>
              {navCta.label}
            </Button>
          </div>
          <MobileMenu
            links={navLinks}
            cta={navCta}
            openLabel={uiText.openMenu}
            closeLabel={uiText.closeMenu}
            menuLabel={uiText.menuLabel}
          />
        </div>
      </Container>
    </header>
  );
}
