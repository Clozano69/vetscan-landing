import type { Metadata, Viewport } from "next";
import { Figtree, Plus_Jakarta_Sans } from "next/font/google";
import { SiteFooter } from "@/components/sections/footer";
import { Navbar } from "@/components/sections/navbar";
import { BookingAnchorScroll } from "@/components/booking-anchor-scroll";
import { PawEmblemSprite } from "@/components/ui/paw-emblem";
import { WhatsAppFloat } from "@/components/ui/whatsapp-float";
import { brand, seo, uiText } from "@/data/vetscan-data";
import { isIndexable } from "@/lib/site";
import "./globals.css";

// Display: titulares con carácter (geométrica, cercana a la del logo).
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

// Cuerpo: máxima legibilidad en móvil.
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  applicationName: brand.name,
  alternates: { canonical: "/" },
  // Sin SITE_INDEXABLE=true el sitio no se indexa (ver src/lib/site.ts).
  robots: isIndexable() ? { index: true, follow: true } : { index: false, follow: false },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: brand.url,
    siteName: brand.name,
    title: seo.title,
    description: seo.description,
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff", // = --color-canvas (los metadatos no leen CSS)
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-CO"
      className={`${jakarta.variable} ${figtree.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a href="#contenido" className="skip-link">
          {uiText.skipToContent}
        </a>
        <PawEmblemSprite />
        <Navbar />
        {children}
        <SiteFooter />
        <WhatsAppFloat />
        <BookingAnchorScroll />
      </body>
    </html>
  );
}
