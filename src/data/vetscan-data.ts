/**
 * Vetscan — Fuente única de verdad del contenido.
 *
 * Ningún componente debe incluir textos de servicios, precios, cobertura ni
 * datos de contacto: todo se importa desde aquí.
 *
 * Estado de los datos (ver `status` y `TODO_CLIENTE`):
 *  - Precios: VALORES DE EJEMPLO para maquetar. El cliente debe confirmarlos.
 *  - Cobertura: zonas de EJEMPLO. El cliente debe confirmar municipios y recargos.
 *  - Contacto: WhatsApp/teléfono e Instagram reales; correo, dirección y horario siguen TODO_CLIENTE.
 *  - Testimonios: FICTICIOS (status "example"). Reemplazar con reales.
 *  - FAQ: respuestas propuestas; validar con el cliente (preparación, tiempos, pagos, cancelación).
 *  - Textos de servicios: PROPUESTA de redacción sujeta a validación clínica.
 */

import {
  TODO_CLIENTE,
  type Benefit,
  type BookingSection,
  type Brand,
  type Contact,
  type Coverage,
  type CoverageSection,
  type FaqItem,
  type FooterContent,
  type NavLink,
  type LegalPage,
  type ProcessStep,
  type SectionIntro,
  type Seo,
  type Service,
  type ServicesSection,
  type Testimonial,
  type TrustItem,
  type UiText,
  type ValueProposition,
} from "./types";

/* ───────────────────────── Marca ───────────────────────── */

/** Nombre partido para la marca «Vet [huella] Scan». */
export const wordmark = { start: "Vet", end: "Scan" };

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
  whatsapp: "573181577351", // formato 57XXXXXXXXXX (entregado por el cliente)
  phoneDisplay: "318 157 7351",
  phone: "573181577351",
  email: TODO_CLIENTE,
  instagram: "vetscan97", // https://www.instagram.com/vetscan97 (entregado por el cliente)
  facebook: "vetscan", // https://www.facebook.com/vetscan (entregado por el cliente)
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
    image: { src: "/services/consulta.jpg", alt: "Veterinaria auscultando a un golden retriever en una sala" },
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
    image: { src: "/services/ecografia-abdominal.jpg", alt: "Veterinaria haciendo una ecografía abdominal a un golden retriever" },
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
    image: { src: "/services/vacunacion.jpg", alt: "Veterinaria vacunando a un cachorro golden retriever en casa" },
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
    image: { src: "/services/pruebas-laboratorio.jpg", alt: "Mano con guante colocando un tubo de muestra de sangre en una centrífuga" },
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
      "Hola Vetscan, quiero agendar una toma de muestras a domicilio para exámenes de laboratorio.",
  },
  {
    id: "procedimientos-basicos",
    image: { src: "/services/procedimientos-basicos.jpg", alt: "Veterinaria revisando el oído de un golden retriever en la sala de una casa" },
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
      "Hola Vetscan, quiero agendar un procedimiento básico a domicilio.",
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

/* ───────────────────────── ¿Por qué Vetscan? / Cómo funciona ───────────────────────── */

export const processSection: SectionIntro = {
  id: "como-funciona",
  eyebrow: "¿Por qué Vetscan?",
  title: "El veterinario llega a tu casa, con todo lo necesario",
  description:
    "Sin traslados, sin salas de espera y sin estrés. Así es una visita de Vetscan, de principio a fin.",
};

export const processSteps: ProcessStep[] = [
  {
    id: "agendas",
    title: "Agendas en línea",
    description:
      "Eliges el servicio, la fecha y la franja horaria que mejor te quede, y recibes la confirmación por correo.",
    icon: "calendar-check",
  },
  {
    id: "llegamos",
    title: "Llegamos con equipo portátil calibrado",
    description:
      "Vamos hasta tu hogar con el ecógrafo y el instrumental necesarios para atender a tu mascota en su entorno.",
    icon: "scan",
  },
  {
    id: "resultados",
    title: "Diagnóstico y resultados el mismo día",
    description:
      "Evaluamos a tu mascota sin estrés y te entregamos el informe de los estudios realizados en la visita el mismo día.",
    icon: "heart-pulse",
  },
];

export const clinicalBenefitsTitle = "Beneficios clínicos de atender en casa";

export const clinicalBenefits: Benefit[] = [
  {
    id: "sin-jaulas",
    title: "Cero jaulas de transporte",
    description:
      "Tu mascota no tiene que viajar encerrada ni soportar el trancón y el ruido del trayecto.",
    icon: "paw-print",
  },
  {
    id: "sin-contagio",
    title: "Sin salas de espera compartidas",
    description:
      "Sin contacto con otros animales enfermos: menos riesgo de contagio, especialmente en cachorros y mascotas delicadas.",
    icon: "shield-check",
  },
  {
    id: "mascota-tranquila",
    title: "Una mascota más tranquila",
    description:
      "En su territorio conocido, el examen y la ecografía se hacen con menos tensión para ella y para ti.",
    icon: "heart-pulse",
  },
  {
    id: "equipo-portatil",
    title: "Equipo portátil calibrado",
    description:
      "Ecografía y valoración clínica en tu sala, con el mismo rigor de una consulta tradicional.",
    icon: "scan",
  },
];

/* ───────────────────────── Prueba social ───────────────────────── */

export const testimonialsSection: SectionIntro & {
  exampleNotice: string;
  /** Textos de los controles de la órbita de comentarios. */
  orbitLabels: Record<"region" | "previous" | "next" | "pause" | "play" | "goTo", string>;
} = {
  id: "testimonios",
  orbitLabels: {
    region: "Comentarios de tutores",
    previous: "Comentario anterior",
    next: "Comentario siguiente",
    pause: "Pausar el giro",
    play: "Reanudar el giro",
    goTo: "Ver comentario {n}",
  },
  eyebrow: "Lo que dicen los tutores",
  title: "Familias de Bogotá y la Sabana que ya viven la diferencia",
  description:
    "Atención en casa pensada para cada mascota: desde gatos nerviosos hasta perros mayores que ya no disfrutan del carro.",
  exampleNotice:
    "Testimonios de ejemplo para maquetar. Se reemplazan por reseñas reales antes de publicar.",
};

// TODO_CLIENTE: Reemplazar con testimonios reales (autores, mascotas, zonas y textos
// son FICTICIOS). Al reemplazarlos, cambiar `status` a "confirmed" y pedir autorización
// de uso al tutor. No publicar estos textos como reales.
export const testimonials: Testimonial[] = [
  {
    // TODO_CLIENTE: testimonio de ejemplo
    id: "t-gato-nervioso",
    quote:
      "Mi gato Milo se esconde apenas ve el guacal, así que ir a una clínica era imposible. Con Vetscan le hicieron la ecografía en la sala de la casa y estuvo tranquilo todo el tiempo.",
    author: "María F.", // TODO_CLIENTE: nombre ficticio
    petName: "Milo",
    petType: "gato",
    zone: "Chía", // TODO_CLIENTE: zona ficticia
    serviceId: "ecografia-abdominal",
    status: "example",
  },
  {
    // TODO_CLIENTE: testimonio de ejemplo
    id: "t-perro-geriatrico",
    quote:
      "Mi perrita Luna tiene 14 años y le cuesta caminar. Poder hacerle la consulta en casa, sin cargarla al carro ni esperar en una sala llena, nos cambió la vida.",
    author: "Andrés R.", // TODO_CLIENTE: nombre ficticio
    petName: "Luna",
    petType: "perro",
    zone: "Usaquén, Bogotá", // TODO_CLIENTE: zona ficticia
    serviceId: "consulta",
    status: "example",
  },
  {
    // TODO_CLIENTE: testimonio de ejemplo
    id: "t-cachorro-vacunas",
    quote:
      "Nuestro cachorro Simón recibió sus vacunas en casa, sin exponerlo a otros perros antes de tiempo. Fueron puntuales, claros y muy cariñosos con él.",
    author: "Carolina G.", // TODO_CLIENTE: nombre ficticio
    petName: "Simón",
    petType: "perro",
    zone: "Cajicá", // TODO_CLIENTE: zona ficticia
    serviceId: "vacunacion",
    status: "example",
  },
];

/* ───────────────────────── Llegada del recorrido de huellas (antes de agendar) ───────────────────────── */

export const arrivalSection: SectionIntro & { emblemLabel: string } = {
  id: "cuidado-en-casa",
  eyebrow: "Cuidado en casa",
  title: "Perros y gatos, atendidos donde se sienten seguros",
  description: "El camino termina en tu hogar: elige el día y la hora de la visita.",
  emblemLabel: "Huella con las siluetas de un perro y un gato",
};

/* ───────────────────────── Agendamiento (sección; la lógica vive en booking-config.ts) ───────────────────────── */

export const bookingSection: BookingSection = {
  id: "agendar",
  eyebrow: "Agenda tu visita",
  title: "Reserva la visita para tu mascota",
  description:
    "Elige el servicio, el día y la hora que mejor te queden. En cuatro pasos dejas tu visita lista.",
  fallbackPrompt: "¿Prefieres escribirnos?",
  fallbackCtaLabel: "Agendar por WhatsApp",
  fallbackWhatsappMessage:
    "Hola Vetscan, quiero agendar una visita veterinaria a domicilio.",
};

/* ───────────────────────── Preguntas frecuentes ───────────────────────── */
/* Respuestas redactadas como propuesta: el cliente debe validarlas clínica y
   comercialmente. `status: "todo"` = depende de un dato que aún no entrega. */

export const faqSection: SectionIntro & { footerPrompt: string; footerCtaLabel: string; footerWhatsappMessage: string } = {
  id: "preguntas-frecuentes",
  eyebrow: "Preguntas frecuentes",
  title: "Resolvemos tus dudas antes de la visita",
  description:
    "Lo que más nos preguntan los tutores antes de agendar. Si tu duda no está aquí, escríbenos.",
  footerPrompt: "¿Tienes otra pregunta?",
  footerCtaLabel: "Escríbenos por WhatsApp",
  footerWhatsappMessage: "Hola Vetscan, quiero agendar una visita a domicilio y antes tengo una duda.",
};

export const faqs: FaqItem[] = [
  {
    id: "preparacion-ecografia",
    question: "¿Qué preparación necesita mi mascota para una ecografía abdominal?",
    // TODO_CLIENTE: validar preparación con el médico veterinario.
    answer:
      "Por lo general se recomienda un ayuno de unas 8 a 12 horas (con agua disponible) y, según el caso, que la vejiga esté llena, por lo que conviene evitar que orine justo antes de la visita. La indicación exacta puede variar según la edad, el motivo del estudio y si toma medicamentos: al agendar te confirmamos la preparación para tu mascota.",
    status: "example",
  },
  {
    id: "duracion-resultados",
    question: "¿Cuánto tiempo tarda la visita y cuándo entregan los resultados?",
    // TODO_CLIENTE: confirmar duración real por servicio (ver `services[].duration`).
    answer:
      "La duración depende del servicio y del caso de tu mascota; te la confirmamos al agendar. El informe y los resultados de los estudios realizados durante la visita, como la ecografía, te los entregamos el mismo día.",
    status: "example",
  },
  {
    id: "medios-de-pago",
    question: "¿Qué medios de pago aceptan en el domicilio?",
    // TODO_CLIENTE: el cliente debe entregar los medios de pago reales.
    answer:
      "Te confirmamos los medios de pago disponibles en el domicilio al momento de agendar tu visita.",
    status: "todo",
  },
  {
    id: "reprogramar-cancelar",
    question: "¿Qué pasa si necesito reprogramar o cancelar mi cita?",
    // TODO_CLIENTE: confirmar política de cancelación (plazos y recargos, si aplican).
    answer:
      "Puedes reprogramar o cancelar tu cita fácilmente desde el correo de confirmación que recibes al agendar. Si prefieres, también puedes escribirnos por WhatsApp y te ayudamos.",
    status: "example",
  },
];

/* ───────────────────────── Footer y legales ───────────────────────── */

export const footerContent: FooterContent = {
  description:
    "Medicina veterinaria y ecografía portátil a domicilio en Bogotá y la Sabana.",
  quickLinksTitle: "Enlaces rápidos",
  quickLinks: [
    { label: "Servicios", href: "/#servicios" },
    { label: "¿Por qué Vetscan?", href: "/#como-funciona" },
    { label: "Cobertura", href: "/#cobertura" },
    { label: "Testimonios", href: "/#testimonios" },
    { label: "Agendar visita", href: "/#agendar" },
    { label: "Preguntas frecuentes", href: "/#preguntas-frecuentes" },
  ],
  servicesTitle: "Servicios",
  coverageTitle: "Cobertura",
  contactTitle: "Contacto",
  legalLinks: [
    { label: "Política de tratamiento de datos", href: "/politica-de-privacidad" },
    { label: "Términos y condiciones", href: "/terminos-y-condiciones" },
  ],
  legalNotice: "Todos los derechos reservados.",
};

export const whatsappMessages = {
  /** Contacto general (footer). */
  general: "Hola Vetscan, quiero agendar una visita veterinaria a domicilio y recibir información.",
  /** Botón flotante: dudas rápidas. */
  quickQuestion: "Hola Vetscan, quiero agendar una cita veterinaria a domicilio y consultar disponibilidad.",
};

/** Páginas legales (contenido pendiente de redacción/revisión legal por el cliente). */
export const legalPages: Record<"privacidad" | "terminos", LegalPage> = {
  privacidad: {
    slug: "politica-de-privacidad",
    title: "Política de tratamiento de datos personales",
    description:
      "Documento en preparación. El texto definitivo debe ser redactado o validado por el responsable legal de Vetscan (Ley 1581 de 2012).",
  },
  terminos: {
    slug: "terminos-y-condiciones",
    title: "Términos y condiciones",
    description:
      "Documento en preparación. El texto definitivo debe ser redactado o validado por el responsable legal de Vetscan.",
  },
};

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

/* ───────────────────────── Navegación (navbar) ───────────────────────── */
/* Rutas absolutas `/#id`: funcionan también desde las páginas legales. */

export const navLinks: NavLink[] = [
  { label: "Servicios", href: "/#servicios" },
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "Cobertura", href: "/#cobertura" },
  { label: "Testimonios", href: "/#testimonios" },
  { label: "Preguntas", href: "/#preguntas-frecuentes" },
];

export const navCta: NavLink = { label: "Agendar visita", href: "/#agendar" };

/* ───────────────────────── Servicios (sección) ───────────────────────── */

export const servicesSection: ServicesSection = {
  id: "servicios",
  eyebrow: "Servicios",
  title: "Todo lo que tu mascota necesita, sin salir de casa",
  description:
    "Atención veterinaria profesional a domicilio: desde la consulta general hasta la ecografía con equipo portátil.",
  ctaLabel: "Agendar este servicio",
  imageNotice: "Imágenes ilustrativas.",
  filterLabel: "Filtrar servicios por tipo",
  // `serviceIds: null` = todos.
  filters: [
    { value: "todos", label: "Todos", serviceIds: null },
    { value: "diagnostico", label: "Diagnóstico", serviceIds: ["ecografia-abdominal", "laboratorio"] },
    { value: "cuidado", label: "Cuidado", serviceIds: ["consulta", "vacunacion", "procedimientos-basicos"] },
  ],
  filterStatus: "Servicios mostrados: {count}",
  exampleNotice:
    "Precios de ejemplo para maquetar. Se reemplazan por los valores reales antes de publicar.",
};

/* ───────────────────────── Cobertura (sección) ───────────────────────── */

export const coverageSection: CoverageSection = {
  id: "cobertura",
  eyebrow: "Cobertura",
  title: coverage.headline,
  description: coverage.subheadline,
  ctaPrompt: "¿No ves tu barrio o municipio?",
  ctaLabel: "Consultar mi zona",
  ctaWhatsappMessage:
    "Hola Vetscan, quiero agendar una visita a domicilio y confirmar si atienden en mi zona. Mi barrio/municipio es: ",
  exampleNotice:
    "Zonas de ejemplo para maquetar. Se reemplazan por la cobertura real antes de publicar.",
};

/* ───────────────────────── Textos de interfaz ───────────────────────── */

export const uiText: UiText = {
  skipToContent: "Saltar al contenido",
  openMenu: "Abrir menú",
  closeMenu: "Cerrar menú",
  menuLabel: "Menú principal",
  quickWhatsappLabel: "¿Dudas? Escríbenos por WhatsApp",
  quickContactRegion: "Contacto rápido",
  priceStatus: {
    confirmed: "",
    example: "Precio de ejemplo",
    todo: "Precio por confirmar",
  },
};
