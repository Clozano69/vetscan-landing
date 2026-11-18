/**
 * Configuración y textos del motor de agendamiento (Fase 4).
 *
 * TODO_CLIENTE: horarios de atención, duración real de cada servicio, tiempo de
 * desplazamiento (buffer) y anticipación mínima son VALORES DE EJEMPLO.
 * Cuando exista un backend real (Google Calendar, Cal.com, GoHighLevel), la
 * disponibilidad sale de allí y este archivo solo conserva textos y límites.
 */

import type { DataStatus } from "./types";

export type BookingStepId = 1 | 2 | 3 | 4;
export const TOTAL_STEPS = 4;

export const bookingConfig = {
  /**
   * true mientras no haya backend: la cita NO se envía a ningún sistema ni al equipo.
   * La confirmación lo advierte con un aviso visible. Poner en false al conectar el servicio real.
   */
  simulated: true,

  timezone: "America/Bogota",
  /** Colombia no tiene horario de verano: UTC-5 fijo. */
  utcOffsetMinutes: -300,

  /** Días hacia adelante que se pueden agendar (incluye hoy). */
  horizonDays: 14,
  /** 0 = domingo … 6 = sábado. */
  closedWeekdays: [0],
  workStart: "08:00",
  workEnd: "17:00",
  /** Separación entre horas de inicio ofrecidas. */
  slotStepMinutes: 30,
  /** Margen de desplazamiento/preparación antes y después de cada visita (30–45 min). */
  bufferMinutes: 40,
  /** Anticipación mínima para reservar. */
  minLeadHours: 12,

  /** Latencia simulada para que la interfaz muestre sus estados de carga. */
  simulatedLatencyMs: { availability: 450, booking: 1000 },

  /** Duración estimada por servicio (minutos). Claves = `services[].id`. */
  serviceDurations: {
    consulta: 45,
    "ecografia-abdominal": 60,
    vacunacion: 30,
    laboratorio: 30,
    "procedimientos-basicos": 45,
  } as Record<string, number>,
  defaultDurationMinutes: 60,
  durationsStatus: "example" as DataStatus,

  /** Zonas sugeridas como atajo (ids de `coverage.zones`). */
  quickZoneIds: ["bogota-usaquen", "bogota-suba", "sabana-chia", "sabana-cajica", "sabana-mosquera"],

  limits: { notesMaxLength: 300 },
} as const;

export const bookingCopy = {
  progressLabel: "Progreso del agendamiento",
  stepCounter: "Paso {step} de {total}",
  steps: [
    { id: 1, title: "Servicio y zona", short: "Servicio" },
    { id: 2, title: "Fecha y hora", short: "Fecha" },
    { id: 3, title: "Tus datos", short: "Datos" },
    { id: 4, title: "Confirmación", short: "Listo" },
  ] as const,

  service: {
    legend: "¿Qué servicio necesitas?",
    zoneLabel: "¿En qué barrio o municipio estás?",
    zoneHint: "Escribe tu localidad, barrio o municipio. Ej.: Usaquén, Chía, Suba, Mosquera.",
    zonePlaceholder: "Ej. Usaquén",
    quickZones: "Zonas frecuentes",
    covered: "¡Perfecto! Atendemos en {zone}.",
    coveredExample: "Cobertura de ejemplo: la confirmaremos al agendar.",
    unconfirmed:
      "No encontramos «{zone}» en nuestra lista de cobertura. Puedes continuar y verificaremos tu zona, o consultarla por WhatsApp.",
    whatsappLabel: "Consultar mi zona por WhatsApp",
    whatsappMessage: "Hola Vetscan, quiero confirmar si atienden en mi zona: {zone}.",
  },

  schedule: {
    legendDate: "Elige el día",
    legendTime: "Elige la hora",
    timezoneNote: "Horarios en hora de Colombia.",
    today: "Hoy",
    tomorrow: "Mañana",
    unavailableDay: "sin horarios disponibles",
    morning: "Mañana",
    afternoon: "Tarde",
    noSlots: "No hay horarios disponibles este día. Prueba con otra fecha.",
    loading: "Buscando horarios disponibles…",
    error: "No pudimos cargar los horarios. Revisa tu conexión e inténtalo de nuevo.",
    retry: "Reintentar",
    simulatedNote: "Disponibilidad de ejemplo: aún no está conectada a la agenda real.",
    selected: "Seleccionado",
  },

  details: {
    intro: "Con estos datos coordinamos la visita y te enviamos la confirmación.",
    fields: {
      fullName: { label: "Nombre completo", hint: "Nombre y apellido del tutor.", placeholder: "Ej. María Fernández" },
      phone: {
        label: "Teléfono / WhatsApp",
        hint: "Celular colombiano de 10 dígitos.",
        placeholder: "Ej. 318 157 7351",
      },
      email: {
        label: "Correo electrónico",
        hint: "Te enviaremos la invitación de calendario (.ics) a este correo.",
        placeholder: "tucorreo@ejemplo.com",
      },
      address: {
        label: "Dirección exacta",
        hint: "Calle/carrera, número y barrio.",
        placeholder: "Ej. Cra 7 # 116-50, Usaquén",
      },
      notes: {
        label: "Indicaciones de llegada (opcional)",
        hint: "Torre, apto, portería, referencias, datos de tu mascota…",
        placeholder: "Ej. Torre 2, apto 504. Avisar en portería.",
      },
    },
    consentPrefix: "Autorizo el tratamiento de mis datos personales según la ",
    consentLink: "política de tratamiento de datos",
    errors: {
      fullName: "Escribe tu nombre y apellido.",
      phone: "Ingresa un celular colombiano válido de 10 dígitos (empieza por 3).",
      email: "Ingresa un correo válido, por ejemplo nombre@correo.com.",
      address: "Escribe la dirección completa (mínimo 8 caracteres).",
      notes: "Las indicaciones no pueden superar 300 caracteres.",
      consent: "Debes autorizar el tratamiento de datos para continuar.",
    },
    errorSummary: "Revisa los campos marcados para continuar.",
  },

  confirmation: {
    title: "¡Cita registrada!",
    titleReschedule: "¡Cita reprogramada!",
    routed:
      "Tu solicitud fue enrutada a nuestro sistema de agenda. Te enviaremos la confirmación y la invitación de calendario a {email}.",
    demoTitle: "Modo demostración",
    demoBody:
      "Esta solicitud todavía NO se envía a ningún sistema ni a nuestro equipo. Para agendar de verdad, escríbenos por WhatsApp con el resumen de tu cita.",
    codeLabel: "Código de cita",
    summaryTitle: "Resumen",
    addToCalendar: "Agregar a Google Calendar",
    reschedule: "Reprogramar",
    whatsapp: "Enviar resumen por WhatsApp",
    newBooking: "Agendar otra cita",
    whatsappMessage:
      "Hola Vetscan, quiero agendar: {service} el {date} a las {time}. Zona: {zone}. A nombre de {name}.",
    calendarTitle: "Visita Vetscan: {service}",
    calendarDetails: "Visita veterinaria a domicilio. Código {code}.",
  },

  buttons: {
    next: "Continuar",
    back: "Atrás",
    confirm: "Confirmar cita",
    confirmReschedule: "Confirmar nuevo horario",
    confirming: "Confirmando…",
  },

  summaryLabels: {
    service: "Servicio",
    zone: "Zona",
    date: "Fecha",
    time: "Hora",
    address: "Dirección",
    name: "A nombre de",
  },

  selectionTitle: "Tu selección",

  errors: {
    booking:
      "No pudimos registrar tu cita en este momento. Inténtalo de nuevo o escríbenos por WhatsApp.",
    whatsappLabel: "Escribir por WhatsApp",
    whatsappMessage: "Hola Vetscan, tuve un problema al agendar en línea.",
  },
} as const;
