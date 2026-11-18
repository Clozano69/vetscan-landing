/**
 * Capa de servicio de agenda.
 *
 * El widget solo conoce la interfaz `CalendarService`. Hoy la implementa
 * `SimulatedCalendarService` (datos de ejemplo, sin red). Para conectar el sistema real
 * basta con crear otra clase que implemente la misma interfaz (Google Calendar API,
 * Cal.com, GoHighLevel…) y cambiar la exportación `calendarService` al final del archivo.
 * Ninguna pantalla debe cambiar.
 */

import { bookingConfig } from "@/data/booking-config";
import { fromMinutes, toMinutes } from "@/lib/dates";

/* ───────────────────────── Contrato público ───────────────────────── */

export interface TimeSlot {
  /** "HH:mm" hora de Colombia. */
  time: string;
}

export interface DayAvailability {
  /** "YYYY-MM-DD" hora de Colombia. */
  date: string;
  isToday: boolean;
  isTomorrow: boolean;
  /** Día no laborable (p. ej. domingo). */
  closed: boolean;
  slots: TimeSlot[];
}

export interface AvailabilityQuery {
  serviceId: string;
}

export interface BookingCustomer {
  fullName: string;
  /** Formato "57XXXXXXXXXX". */
  phone: string;
  email: string;
  address: string;
  notes: string;
}

export interface BookingRequest {
  serviceId: string;
  /** Lo que escribió el usuario. */
  zoneInput: string;
  /** Id de zona de cobertura si se reconoció, o null. */
  zoneId: string | null;
  zoneConfirmed: boolean;
  date: string;
  time: string;
  durationMinutes: number;
  customer: BookingCustomer;
  consentAccepted: true;
}

export interface BookingConfirmation {
  id: string;
  /** "simulated" = no se envió a ningún sistema. */
  status: "simulated" | "confirmed";
  request: BookingRequest;
  createdAt: string;
}

export interface CalendarService {
  getAvailability(query: AvailabilityQuery): Promise<DayAvailability[]>;
  createBooking(request: BookingRequest): Promise<BookingConfirmation>;
  rescheduleBooking(
    bookingId: string,
    next: { date: string; time: string },
    previous: BookingConfirmation,
  ): Promise<BookingConfirmation>;
}

/* ───────────────────────── Implementación simulada ───────────────────────── */

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
const pad = (n: number) => String(n).padStart(2, "0");

/** Hash estable → mismas «citas ocupadas» para el mismo día en cada carga. */
function hashString(value: string): number {
  let h = 5381;
  for (let i = 0; i < value.length; i++) h = ((h << 5) + h + value.charCodeAt(i)) | 0;
  return h >>> 0;
}

function seededRandom(seed: number) {
  let t = seed;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

interface Interval {
  start: number;
  end: number;
}

/** Citas ya ocupadas (inventadas pero estables) para simular una agenda real. */
function simulatedBusyBlocks(date: string): Interval[] {
  const random = seededRandom(hashString(date));
  const dayStart = toMinutes(bookingConfig.workStart);
  const dayEnd = toMinutes(bookingConfig.workEnd);
  const step = bookingConfig.slotStepMinutes;
  const count = 2 + Math.floor(random() * 3);
  const blocks: Interval[] = [];

  for (let i = 0; i < count; i++) {
    const length = random() < 0.5 ? 60 : 90;
    const room = Math.max(0, dayEnd - dayStart - length);
    const start = dayStart + Math.floor((random() * room) / step) * step;
    blocks.push({ start, end: start + length });
  }
  return blocks;
}

/**
 * Una hora de inicio es válida si la visita + buffer no choca con ninguna cita
 * existente (también con su propio buffer antes y después).
 */
function isSlotFree(start: number, duration: number, busy: Interval[]): boolean {
  const buffer = bookingConfig.bufferMinutes;
  return busy.every((b) => start >= b.end + buffer || start + duration + buffer <= b.start);
}

/** «Ahora» en hora de Colombia, expresado con getters UTC. */
function colombiaNow(): Date {
  return new Date(Date.now() + bookingConfig.utcOffsetMinutes * 60_000);
}

function ymd(d: Date): string {
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

export class SimulatedCalendarService implements CalendarService {
  async getAvailability({ serviceId }: AvailabilityQuery): Promise<DayAvailability[]> {
    await delay(bookingConfig.simulatedLatencyMs.availability);

    const duration = bookingConfig.serviceDurations[serviceId] ?? bookingConfig.defaultDurationMinutes;
    const now = colombiaNow();
    const today = ymd(now);
    const tomorrow = ymd(new Date(now.getTime() + 86_400_000));
    const nowMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
    const earliestToday = nowMinutes + bookingConfig.minLeadHours * 60;

    const dayStart = toMinutes(bookingConfig.workStart);
    const dayEnd = toMinutes(bookingConfig.workEnd);
    const days: DayAvailability[] = [];

    for (let i = 0; i < bookingConfig.horizonDays; i++) {
      const day = new Date(now.getTime() + i * 86_400_000);
      const date = ymd(day);
      const closed = (bookingConfig.closedWeekdays as readonly number[]).includes(day.getUTCDay());
      const slots: TimeSlot[] = [];

      if (!closed) {
        const busy = simulatedBusyBlocks(date);
        for (let start = dayStart; start + duration <= dayEnd; start += bookingConfig.slotStepMinutes) {
          if (date === today && start < earliestToday) continue;
          if (isSlotFree(start, duration, busy)) slots.push({ time: fromMinutes(start) });
        }
      }

      days.push({ date, isToday: date === today, isTomorrow: date === tomorrow, closed, slots });
    }
    return days;
  }

  async createBooking(request: BookingRequest): Promise<BookingConfirmation> {
    await delay(bookingConfig.simulatedLatencyMs.booking);
    return {
      id: `VS-${crypto.randomUUID().slice(0, 6).toUpperCase()}`,
      status: "simulated",
      request,
      createdAt: new Date().toISOString(),
    };
  }

  async rescheduleBooking(
    bookingId: string,
    next: { date: string; time: string },
    previous: BookingConfirmation,
  ): Promise<BookingConfirmation> {
    await delay(bookingConfig.simulatedLatencyMs.booking);
    return {
      ...previous,
      id: bookingId,
      request: { ...previous.request, date: next.date, time: next.time },
    };
  }
}

/* ───────────────────────── Proveedor activo ───────────────────────── */
/* Para conectar el sistema real: reemplazar por `new GoogleCalendarService()`, etc. */
export const calendarService: CalendarService = new SimulatedCalendarService();
