/**
 * Vetscan — Fuente única de verdad del contenido.
 *
 * Ningún componente debe incluir textos de servicios, precios, cobertura ni
 * datos de contacto: todo se importa desde aquí.
 *
 * Estado de los datos (ver `status` y `TODO_CLIENTE`):
 *  - Precios: VALORES DE EJEMPLO para maquetar. El cliente debe confirmarlos.
 *  - Cobertura: zonas de EJEMPLO. El cliente debe confirmar municipios y recargos.
 *  - Contacto: pendiente de entregar (TODO_CLIENTE).
 *  - Textos de servicios: PROPUESTA de redacción sujeta a validación clínica.
 */

import {
  TODO_CLIENTE,
  type Brand,
  type Contact,
  type Coverage,
  type ProcessStep,
  type Seo,
  type Service,
  type TrustItem,
  type ValueProposition,
} from "./types";

/* ───────────────────────── Marca ───────────────────────── */

export const brand: Brand = {
  name: "Vetscan",
  legalName: TODO_CLIENTE,
  nit: TODO_CLIENTE,
  domain: "vetscan.com.co",
  url: "https://vetscan.com.co",
  tagline: "Medicina veterinaria a domicilio",
  descriptor:
    "Medicina veterinaria y ecografía portátil a domicilio en Bogotá y la Sabana.",
  locale: "es-CO",
  currency: "COP",
  logo: {
    src: "/brand/vetscan-logo.png",
    alt: "Logo de Vetscan: medicina veterinaria a domicilio",
    width: 1024,
    height: 1024,
  },
};

/* ───────────────────────── Contacto ───────────────────────── */

export const contact: Contact = {
  whatsapp: TODO_CLIENTE, // formato 57XXXXXXXXXX
  phone: TODO_CLIENTE,
  email: TODO_CLIENTE,
  instagram: TODO_CLIENTE,
  facebook: TODO_CLIENTE,
  address: TODO_CLIENTE, // servicio a domicilio: confirmar si hay sede
  hours: TODO_CLIENTE,
  timezone: "America/Bogota",
};

/* ───────────────────────── Propuesta de valor ───────────────────────── */

export const valueProposition: ValueProposition = {
  eyebrow: "Veterinaria a domicilio · Bogotá y Sabana",
  headline: "Ecografía y cuidado veterinario, en la comodidad de tu casa",
  subheadline:
    "Llevamos el consultorio y el ecógrafo portátil hasta tu hogar para que tu perro o gato reciba atención profesional sin el estrés del traslado.",
  primaryCta: {
    label: "Agendar visita",
    whatsappMessage:
      "Hola Vetscan, quiero agendar una visita veterinaria a domicilio.",
  },
  secondaryCta: { label: "Ver servicios", href: "#servicios" },
  pillars: [
    {
      id: "sin-estres",
      title: "Sin estrés para tu mascota",
      description:
        "Se queda en su entorno conocido: sin transporte, sin salas de espera y sin ruido de clínica.",
      icon: "home",
    },
    {
      id: "diagnostico-en-casa",
      title: "Ecografía portátil en el momento",
      description:
        "Evaluamos a tu mascota con ecografía en tu casa, para orientar el diagnóstico sin desplazamientos.",
      icon: "scan",
    },
    {
      id: "atencion-personalizada",
      title: "Atención personalizada",
      description:
        "Una visita dedicada a tu mascota, con tiempo para resolver tus dudas como tutor.",
      icon: "heart-pulse",
    },
    {
      id: "cobertura",
      title: "Bogotá y municipios de la Sabana",
      description:
        "Agendamos según tu ubicación. Consulta la cobertura y escríbenos para confirmar tu zona.",
      icon: "map-pin",
    },
  ],
};

/* ───────────────────────── Barra de confianza ───────────────────────── */
/* Solo hechos derivados del servicio. Registro profesional, años de experiencia
   y reseñas se añaden cuando el cliente los entregue y verifique. */

export const trustItems: TrustItem[] = [
  {
    id: "domicilio",
    title: "Atención a domicilio",
    description: "Vamos a tu casa en Bogotá y la Sabana.",
    icon: "home",
  },
  {
    id: "ecografia-portatil",
    title: "Ecógrafo portátil",
    description: "Imágenes diagnósticas sin salir del hogar.",
    icon: "scan",
  },
  {
    id: "agenda-whatsapp",
    title: "Agenda por WhatsApp",
    description: "Reserva tu visita en minutos.",
    icon: "message-circle",
  },
];

/* ───────────────────────── Servicios ───────────────────────── */
/* Precios en COP. status "example" = valor de ejemplo, NO publicar como real. */

export const services: Service[] = [
  {
    id: "consulta",
    name: "Consulta veterinaria a domicilio",
    summary: "Examen clínico completo de tu mascota, en tu casa.",
    description:
      "Valoración general de tu mascota por un médico veterinario: revisión física, revisión de su historial y plan de manejo con recomendaciones claras para ti.",
    icon: "stethoscope",
    includes: [
      "Examen clínico completo",
      "Revisión de historial y motivo de consulta",
      "Plan de manejo y recomendaciones",
      "Resolución de dudas del tutor",
    ],
    duration: TODO_CLIENTE,
    price: { amount: 90_000, status: "example", kind: "fixed", unit: "por visita" },
    whatsappMessage:
      "Hola Vetscan, quiero agendar una consulta veterinaria a domicilio.",
  },
  {
    id: "ecografia-abdominal",
    name: "Ecografía abdominal",
    summary: "Ecografía portátil para evaluar los órganos del abdomen.",
    description:
      "Estudio ecográfico del abdomen realizado en tu hogar con equipo portátil, útil para evaluar órganos como hígado, riñones, vejiga y otras estructuras abdominales.",
    icon: "scan",
    includes: [
      "Ecografía abdominal con equipo portátil",
      "Realizada en el entorno de tu mascota",
      "Interpretación de hallazgos",
    ],
    duration: TODO_CLIENTE,
    price: { amount: 180_000, status: "example", kind: "fixed", unit: "por estudio" },
    featured: true,
    whatsappMessage:
      "Hola Vetscan, quiero agendar una ecografía abdominal a domicilio.",
  },
  {
    id: "vacunacion",
    name: "Vacunación",
    summary: "Esquema de vacunación y desparasitación en casa.",
    description:
      "Aplicación de vacunas según el esquema de tu mascota, con revisión previa para confirmar que está lista para vacunarse.",
    icon: "syringe",
    includes: [
      "Revisión previa a la vacunación",
      "Aplicación de la vacuna",
      "Orientación sobre el próximo refuerzo",
    ],
    duration: TODO_CLIENTE,
    price: { amount: 70_000, status: "example", kind: "from", unit: "por dosis" },
    whatsappMessage: "Hola Vetscan, quiero agendar la vacunación de mi mascota.",
  },
  {
    id: "laboratorio",
    name: "Laboratorio",
    summary: "Toma de muestras en casa para exámenes de laboratorio.",
    description:
      "Tomamos las muestras de tu mascota en tu hogar para los exámenes que el médico veterinario considere necesarios.",
    icon: "flask",
    includes: [
      "Toma de muestras a domicilio",
      "Orientación sobre el examen indicado",
      "Entrega de resultados (por confirmar con el cliente)",
    ],
    duration: TODO_CLIENTE,
    price: { amount: null, status: "todo", kind: "variable", unit: "según el examen" },
    whatsappMessage:
      "Hola Vetscan, quiero información sobre exámenes de laboratorio a domicilio.",
  },
  {
    id: "procedimientos-basicos",
    name: "Procedimientos básicos",
    summary: "Curaciones y procedimientos sencillos sin salir de casa.",
    description:
      "Procedimientos de baja complejidad que pueden resolverse en el hogar, como curaciones o aplicación de medicamentos, según la valoración del veterinario.",
    icon: "bandage",
    includes: [
      "Valoración previa del caso",
      "Procedimiento indicado por el veterinario",
      "Indicaciones de cuidado posterior",
    ],
    duration: TODO_CLIENTE,
    price: { amount: 60_000, status: "example", kind: "from", unit: "según el procedimiento" },
    whatsappMessage:
      "Hola Vetscan, quiero consultar por un procedimiento básico a domicilio.",
  },
];

/* ───────────────────────── Cobertura ───────────────────────── */
/* Zonas de EJEMPLO: el cliente debe confirmar municipios, localidades y recargos. */

export const coverage: Coverage = {
  headline: "Cobertura en Bogotá y la Sabana",
  subheadline:
    "Atendemos en tu domicilio. Escríbenos con tu barrio o municipio y confirmamos disponibilidad.",
  groups: [
    {
      area: "bogota",
      title: "Bogotá D.C.",
      description: "Localidades de la ciudad.",
    },
    {
      area: "sabana",
      title: "Sabana de Bogotá",
      description: "Municipios cercanos a la capital.",
    },
  ],
  zones: [
    // Bogotá — localidades (ejemplo)
    ...[
      "Usaquén",
      "Chapinero",
      "Santa Fe",
      "Teusaquillo",
      "Barrios Unidos",
      "Suba",
      "Engativá",
      "Fontibón",
      "Kennedy",
      "Puente Aranda",
      "Los Mártires",
      "Antonio Nariño",
    ].map((name) => ({
      id: `bogota-${slugify(name)}`,
      name,
      area: "bogota" as const,
      status: "example" as const,
      travelFee: null,
    })),
    // Sabana — municipios (ejemplo)
    ...[
      "Chía",
      "Cajicá",
      "Cota",
      "Tenjo",
      "Tabio",
      "Sopó",
      "La Calera",
      "Zipaquirá",
      "Funza",
      "Mosquera",
      "Madrid",
    ].map((name) => ({
      id: `sabana-${slugify(name)}`,
      name,
      area: "sabana" as const,
      status: "example" as const,
      travelFee: null,
    })),
  ],
  note: "Zonas de ejemplo — el cliente debe confirmar cobertura real y recargos por desplazamiento.",
};

/* ───────────────────────── Cómo funciona ───────────────────────── */

export const processSteps: ProcessStep[] = [
  {
    id: "escribenos",
    title: "Escríbenos por WhatsApp",
    description: "Cuéntanos qué necesita tu mascota y en qué zona estás.",
    icon: "message-circle",
  },
  {
    id: "agendamos",
    title: "Agendamos tu visita",
    description: "Confirmamos servicio, fecha y franja horaria contigo.",
    icon: "calendar-check",
  },
  {
    id: "atendemos",
    title: "Atendemos en tu casa",
    description: "Llegamos con el equipo y atendemos a tu mascota en su entorno.",
    icon: "home",
  },
];

/* ───────────────────────── SEO ───────────────────────── */

export const seo: Seo = {
  title: "Vetscan | Veterinario y ecografía a domicilio en Bogotá y la Sabana",
  description:
    "Medicina veterinaria y ecografía portátil a domicilio en Bogotá y la Sabana. Consulta, ecografía abdominal, vacunación, laboratorio y procedimientos básicos en tu casa.",
  keywords: [
    "veterinario a domicilio Bogotá",
    "ecografía veterinaria a domicilio",
    "veterinario Sabana de Bogotá",
    "vacunación mascotas a domicilio",
    "ecografía abdominal perros y gatos",
  ],
};

/* ───────────────────────── Utilidades locales ───────────────────────── */

function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
