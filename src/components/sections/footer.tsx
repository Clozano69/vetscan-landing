import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { FacebookIcon, Icon, InstagramIcon, WhatsAppIcon } from "@/components/ui/icon";
import { TODO_CLIENTE } from "@/data/types";
import {
  brand,
  contact,
  coverage,
  footerContent,
  services,
  whatsappMessages,
} from "@/data/vetscan-data";
import { facebookUrl, instagramUrl, telUrl, whatsappUrl } from "@/lib/contact";

const linkTone =
  "py-2 text-contrast-muted transition-colors duration-(--duration-base) hover:text-contrast-ink";
const linkClass = `inline-block ${linkTone}`;
const iconLinkClass = `flex items-center gap-2 ${linkTone}`;

/** Lista de zonas que hace wrap sin dejar separadores sueltos al inicio de línea. */
function ZoneList({ names }: { names: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1 text-small">
      {names.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}

function ColumnTitle({ children }: { children: string }) {
  return <h2 className="eyebrow mb-4 text-contrast-ink">{children}</h2>;
}

/** Cierre: enlaces rápidos, cobertura, contacto, redes y legales. */
export function SiteFooter() {
  const instagram = instagramUrl();
  const facebook = facebookUrl();
  const tel = telUrl();
  const groups = coverage.groups.map((group) => ({
    ...group,
    names: coverage.zones.filter((z) => z.area === group.area).map((z) => z.name),
  }));

  return (
    <footer className="bg-contrast text-contrast-muted">
      <Container className="py-section-sm">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:gap-12">
          {/* Marca */}
          <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
            <Image
              src={brand.logo.src}
              alt={brand.logo.alt}
              width={112}
              height={112}
              sizes="96px"
              className="size-24"
            />
            <p className="max-w-xs text-contrast-muted">{footerContent.description}</p>
          </div>

          {/* Enlaces rápidos + servicios */}
          <nav aria-label={footerContent.quickLinksTitle}>
            <ColumnTitle>{footerContent.quickLinksTitle}</ColumnTitle>
            <ul>
              {footerContent.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="eyebrow mb-3 mt-6 text-contrast-ink">
              {footerContent.servicesTitle}
            </h2>
            <ul className="text-small">
              {services.map((service) => (
                <li key={service.id} className="py-0.5">
                  {service.name}
                </li>
              ))}
            </ul>
          </nav>

          {/* Cobertura */}
          <div>
            <ColumnTitle>{footerContent.coverageTitle}</ColumnTitle>
            {groups.map((group, index) => (
              <div key={group.area} className={index > 0 ? "mt-4" : undefined}>
                <p className="font-display font-bold text-contrast-ink">{group.title}</p>
                <div className="mt-1">
                  <ZoneList names={group.names} />
                </div>
              </div>
            ))}
          </div>

          {/* Contacto y redes */}
          <div>
            <ColumnTitle>{footerContent.contactTitle}</ColumnTitle>
            <ul className="flex flex-col gap-1">
              {contact.phoneDisplay !== TODO_CLIENTE && (
                <li>
                  <a href={whatsappUrl(whatsappMessages.general)} className={iconLinkClass}>
                    <WhatsAppIcon size={18} />
                    WhatsApp {contact.phoneDisplay}
                  </a>
                </li>
              )}
              {tel && contact.phoneDisplay !== TODO_CLIENTE && (
                <li>
                  <a href={tel} className={iconLinkClass}>
                    <Icon name="phone" size={18} />
                    Llamar {contact.phoneDisplay}
                  </a>
                </li>
              )}
              {instagram && (
                <li>
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={iconLinkClass}
                  >
                    <InstagramIcon size={18} />
                    @{contact.instagram}
                  </a>
                </li>
              )}
              {facebook && (
                <li>
                  <a
                    href={facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={iconLinkClass}
                  >
                    <FacebookIcon size={18} />
                    Facebook
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Legales */}
        <div className="mt-12 flex flex-col gap-4 border-t border-contrast-line pb-16 pt-6 text-small sm:flex-row sm:items-center sm:justify-between sm:pb-0">
          <p>
            © {brand.name}. {footerContent.legalNotice}
          </p>
          <ul className="flex flex-col gap-1 sm:flex-row sm:gap-6">
            {footerContent.legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
