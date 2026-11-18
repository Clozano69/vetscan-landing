/**
 * Cálculo de disponibilidad (función PURA: sin red, sin leer el reloj).
 * Lo usan el servidor con datos de Google Calendar y el modo demostración con datos simulados.
 *
 * Reglas:
 *  - Solo dentro del horario laboral base y de lunes a sábado (según `bookingConfig`).
 *  - Una hora de inicio es válida si la visita + buffer (traslado) no choca con ningún
 *    evento ocupado, ni con su propio buffer antes y después.
 *  - Anticipación mínima y horizonte máximo configurables.
 *  - Los días bloqueados (eventos de todo el día) no ofrecen horas.
 */

import { bookingConfig } from "@/data/booking-config";
import type { DayAvailability, TimeSlot } from "./booking-types";
import { fromMinutes, parseYmd, toMinutes } from "./dates";

const MINUTE_MS = 60_000;
const DAY_MS = 86_400_000;
const pad = (n: number) => String(n).padStart(2, "0");

/** Intervalo ocupado en milisegundos desde epoch. */
export interface BusyInterval {
  startMs: number;
  endMs: number;
}

export interface AvailabilityInput {
  /** «Ahora» como epoch ms (se pasa desde fuera para que la función sea determinista). */
  nowMs: number;
  durationMinutes: number;
  busy: readonly BusyInterval[];
  /** Fechas "YYYY-MM-DD" bloqueadas por completo. */
  blockedDates: ReadonlySet<string>;
}

/** "YYYY-MM-DD" en hora de Colombia para un instante dado. */
export function colombiaDate(ms: number): string {
  const d = new Date(ms + bookingConfig.utcOffsetMinutes * MINUTE_MS);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

/** Instante (epoch ms) de una fecha y minutos-del-día en hora de Colombia. */
export function colombiaToMs(date: string, minutesOfDay: number): number {
  const { year, month, day } = parseYmd(date);
  return Date.UTC(year, month - 1, day) + (minutesOfDay - bookingConfig.utcOffsetMinutes) * MINUTE_MS;
}

/** Día de la semana (0 = domingo) de una fecha "YYYY-MM-DD". */
function weekdayOf(date: string): number {
  const { year, month, day } = parseYmd(date);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

/** Primer y último instante cubiertos por el horizonte (para consultar el calendario). */
export function horizonRange(nowMs: number): { timeMinMs: number; timeMaxMs: number } {
  const today = colombiaDate(nowMs);
  const timeMinMs = colombiaToMs(today, 0);
  return { timeMinMs, timeMaxMs: timeMinMs + (bookingConfig.horizonDays + 1) * DAY_MS };
}

/** true si una visita que empieza en `startMs` choca (con buffer) con alguna ocupación. */
function collides(startMs: number, durationMinutes: number, busy: readonly BusyInterval[]): boolean {
  const buffer = bookingConfig.bufferMinutes * MINUTE_MS;
  const endMs = startMs + durationMinutes * MINUTE_MS;
  return busy.some((b) => startMs < b.endMs + buffer && endMs + buffer > b.startMs);
}

export function buildAvailability({
  nowMs,
  durationMinutes,
  busy,
  blockedDates,
}: AvailabilityInput): DayAvailability[] {
  const today = colombiaDate(nowMs);
  const tomorrow = colombiaDate(nowMs + DAY_MS);
  const earliestMs = nowMs + bookingConfig.minLeadHours * 60 * MINUTE_MS;
  const dayStart = toMinutes(bookingConfig.workStart);
  const dayEnd = toMinutes(bookingConfig.workEnd);
  const closedWeekdays = bookingConfig.closedWeekdays as readonly number[];
  const days: DayAvailability[] = [];

  for (let i = 0; i < bookingConfig.horizonDays; i++) {
    // Colombia no tiene horario de verano: sumar 24 h por día es exacto.
    const date = colombiaDate(nowMs + i * DAY_MS);
    const closed = closedWeekdays.includes(weekdayOf(date)) || blockedDates.has(date);
    const slots: TimeSlot[] = [];

    if (!closed) {
      for (let start = dayStart; start + durationMinutes <= dayEnd; start += bookingConfig.slotStepMinutes) {
        const startMs = colombiaToMs(date, start);
        if (startMs < earliestMs) continue;
        if (!collides(startMs, durationMinutes, busy)) slots.push({ time: fromMinutes(start) });
      }
    }

    days.push({ date, isToday: date === today, isTomorrow: date === tomorrow, closed, slots });
  }
  return days;
}

/** ¿Sigue libre exactamente esa fecha y hora? (revalidación en el servidor antes de reservar). */
export function isSlotAvailable(date: string, time: string, input: AvailabilityInput): boolean {
  const day = buildAvailability(input).find((d) => d.date === date);
  return Boolean(day?.slots.some((s) => s.time === time));
}
