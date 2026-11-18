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
  | "shield-check";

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
  phone: OrTodo<string>;
  email: OrTodo<string>;
  instagram: OrTodo<string>;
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
