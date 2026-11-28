/**
 * Tipos de la capa de datos de Vetscan.
 * Todo dato aún no entregado por el cliente se marca con `TODO_CLIENTE`.
 */

/** Marcador de dato pendiente de confirmar por el cliente. */
export const TODO_CLIENTE = "TODO_CLIENTE" as const;
export type Todo = typeof TODO_CLIENTE;

/** Valor real o pendiente del cliente. */
export type OrTodo<T> = T | Todo;

/**
 * Estado de veracidad de un dato comercial.
 * - confirmed: validado por el cliente (puede mostrarse como real).
 * - example:   valor de ejemplo para maquetar (debe mostrarse como ejemplo).
 * - todo:      sin dato; el cliente debe proporcionarlo.
 */
export type DataStatus = "confirmed" | "example" | "todo";

/** Claves de ícono; los componentes las resuelven a un ícono real (Fase 3). */
export type IconKey =
  | "stethoscope"
  | "scan"
  | "syringe"
  | "flask"
  | "bandage"
  | "home"
  | "map-pin"
  | "heart-pulse"
  | "clock"
  | "message-circle"
  | "calendar-check"
  | "shield-check"
  | "check"
  | "paw-print"
  | "quote"
  | "phone"
  | "mail"
  | "arrow-right";

export interface Brand {
  name: string;
  legalName: OrTodo<string>;
  nit: OrTodo<string>;
  domain: string;
  url: string;
  tagline: string;
  descriptor: string;
  locale: string;
  currency: "COP";
  logo: { src: string; alt: string; width: number; height: number };
}

export interface Contact {
  /** Número en formato internacional sin "+" ni espacios (p. ej. 573001234567). */
  whatsapp: OrTodo<string>;
  /** Número tal como se muestra al público (p. ej. "318 157 7351"). */
  phoneDisplay: OrTodo<string>;
  phone: OrTodo<string>;
  email: OrTodo<string>;
  /** Usuario de Instagram sin "@". */
  instagram: OrTodo<string>;
  /** Ruta de la página de Facebook (facebook.com/{valor}). */
  facebook: OrTodo<string>;
  /** Servicio a domicilio: puede no existir sede física. */
  address: OrTodo<string>;
  hours: OrTodo<string>;
  timezone: "America/Bogota";
}

export interface PriceInfo {
  /** Monto en COP; null cuando depende del caso (p. ej. laboratorio). */
  amount: number | null;
  status: DataStatus;
  /** Cómo leer el monto. */
  kind: "fixed" | "from" | "variable";
  /** Unidad o aclaración corta: "por visita", "según examen"… */
  unit: string;
}

export interface Service {
  id: string;
  name: string;
  /** Una línea para tarjetas. */
  summary: string;
  /** Párrafo para detalle. */
  description: string;
  icon: IconKey;
  /** Foto de la tarjeta (ruta dentro de `public/`). */
  image?: { src: string; alt: string };
  includes: string[];
  duration: OrTodo<string>;
  price: PriceInfo;
  featured?: boolean;
  /** Mensaje prellenado para el canal rápido (WhatsApp). */
  whatsappMessage: string;
}

export type CoverageArea = "bogota" | "sabana";

export interface CoverageZone {
  id: string;
  name: string;
  area: CoverageArea;
  status: DataStatus;
  /** Recargo por desplazamiento en COP; null si no aplica o no definido. */
  travelFee: number | null;
}

export interface CoverageGroup {
  area: CoverageArea;
  title: string;
  description: string;
}

export interface Coverage {
  headline: string;
  subheadline: string;
  groups: CoverageGroup[];
  zones: CoverageZone[];
  note: string;
}

export interface ValuePillar {
  id: string;
  title: string;
  description: string;
  icon: IconKey;
}

export interface ValueProposition {
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCta: { label: string; whatsappMessage: string };
  secondaryCta: { label: string; href: string };
  pillars: ValuePillar[];
}

export interface TrustItem {
  id: string;
  title: string;
  description: string;
  icon: IconKey;
}

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
  icon: IconKey;
}

export interface Seo {
  title: string;
  description: string;
  keywords: string[];
}

/* ───────────── Fase 3: secciones de confianza, persuasión y cierre ───────────── */

export interface SectionIntro {
  /** Id del ancla HTML de la sección. */
  id: string;
  eyebrow: string;
  title: string;
  description: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: IconKey;
}

export interface Testimonial {
  id: string;
  quote: string;
  /** Nombre del tutor (formato "Nombre I."). */
  author: string;
  petName: string;
  petType: "perro" | "gato";
  zone: string;
  /** Id del servicio recibido (ver `services`). */
  serviceId: string;
  /** "example" mientras no sea un testimonio real autorizado. */
  status: DataStatus;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  /** "todo" si la respuesta depende de un dato que el cliente aún no entrega. */
  status: DataStatus;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface BookingSection extends SectionIntro {
  /** Alternativa para quien prefiere escribir en vez de usar el asistente. */
  fallbackPrompt: string;
  fallbackCtaLabel: string;
  fallbackWhatsappMessage: string;
}

export interface FooterContent {
  description: string;
  quickLinks: NavLink[];
  legalLinks: NavLink[];
  servicesTitle: string;
  coverageTitle: string;
  contactTitle: string;
  quickLinksTitle: string;
  legalNotice: string;
}

export interface LegalPage {
  slug: string;
  title: string;
  description: string;
}

/* ───────────── Fase 3A: navbar, hero final, servicios y cobertura ───────────── */

export interface ServicesSection extends SectionIntro {
  ctaLabel: string;
  exampleNotice: string;
  /** Aviso de que las fotos no son del equipo ni de pacientes reales. */
  imageNotice: string;
  filterLabel: string;
  filters: ServiceFilterOption[];
  filterStatus: string;
}

export interface CoverageSection extends SectionIntro {
  ctaPrompt: string;
  ctaLabel: string;
  ctaWhatsappMessage: string;
  exampleNotice: string;
}

export interface ServiceFilterOption {
  value: string;
  label: string;
  /** null = todos los servicios. */
  serviceIds: string[] | null;
}

export interface UiText {
  skipToContent: string;
  openMenu: string;
  closeMenu: string;
  menuLabel: string;
  priceStatus: Record<DataStatus, string>;
  quickWhatsappLabel: string;
  quickContactRegion: string;
}
