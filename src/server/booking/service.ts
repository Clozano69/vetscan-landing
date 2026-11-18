import "server-only";

import { randomBytes } from "node:crypto";
import { bookingConfig } from "@/data/booking-config";
import { services } from "@/data/vetscan-data";
import {
  buildAvailability,
  horizonRange,
  isSlotAvailable,
  type AvailabilityInput,
} from "@/lib/availability";
import {
  BookingError,
  type AvailabilityResult,
  type BookingRequest,
  type BookingSource,
} from "@/lib/booking-types";
import { addMinutes, formatLongDate, formatTime } from "@/lib/dates";
import { formatPhone } from "@/lib/booking-validation";
import { getGoogleConfig, type GoogleConfig } from "./config";
import {
  GoogleApiError,
  eventsToBusy,
  getEvent,
  insertEvent,
  listEvents,
  patchEvent,
  type EventBody,
} from "./google-calendar";
import { simulatedBusy } from "./simulated";

/**
 * Lógica de negocio del agendamiento (solo servidor).
 * Si no hay credenciales de Google → modo demostración automático (nunca falla el build).
 */

const durationFor = (serviceId: string) =>
  bookingConfig.serviceDurations[serviceId] ?? bookingConfig.defaultDurationMinutes;

/** "-05:00" a partir del desfase configurado. */
function offsetString(): string {
  const total = Math.abs(bookingConfig.utcOffsetMinutes);
  const sign = bookingConfig.utcOffsetMinutes < 0 ? "-" : "+";
  return `${sign}${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

async function loadBusy(config: GoogleConfig, nowMs: number, ignoreEventId?: string) {
  const { timeMinMs, timeMaxMs } = horizonRange(nowMs);
  const events = await listEvents(config, timeMinMs, timeMaxMs);
  return eventsToBusy(events, { ignoreEventId, allDayBlocks: bookingConfig.allDayEventsBlock });
}

async function availabilityInput(
  config: GoogleConfig | null,
  nowMs: number,
  serviceId: string,
  ignoreEventId?: string,
): Promise<AvailabilityInput> {
  const durationMinutes = durationFor(serviceId);
  if (!config) {
    return { nowMs, durationMinutes, busy: simulatedBusy(nowMs), blockedDates: new Set() };
  }
  const { busy, blockedDates } = await loadBusy(config, nowMs, ignoreEventId);
  return { nowMs, durationMinutes, busy, blockedDates };
}

/** Traduce los errores de Google a errores de negocio (sin filtrar detalles al cliente). */
function wrapGoogleError(error: unknown): never {
  if (error instanceof BookingError) throw error;
  if (error instanceof GoogleApiError) {
    console.error("[calendar] Google API", error.status, error.reason);
    throw new BookingError("unavailable");
  }
  console.error("[calendar] error inesperado", error instanceof Error ? error.name : "unknown");
  throw new BookingError("unavailable");
}

/* ───────────────────────── Disponibilidad ───────────────────────── */

export async function getAvailability(serviceId: string, ignoreEventId?: string): Promise<AvailabilityResult> {
  const config = getGoogleConfig();
  const nowMs = Date.now();
  try {
    const input = await availabilityInput(config, nowMs, serviceId, ignoreEventId);
    return { source: config ? "google" : "simulated", days: buildAvailability(input) };
  } catch (error) {
    return wrapGoogleError(error);
  }
}

/* ───────────────────────── Evento ───────────────────────── */

const oneLine = (value: string) => value.replace(/[\r\n\t]+/g, " ").trim();

function generateCode(): string {
  return `VS-${randomBytes(3).toString("hex").toUpperCase()}`;
}

/** Título y descripción del evento con TODOS los datos del formulario. */
export function buildEventBody(request: BookingRequest, code: string): EventBody {
  const service = services.find((s) => s.id === request.serviceId);
  const serviceName = service?.name ?? request.serviceId;
  const { customer } = request;
  const who = customer.petName ? customer.petName : customer.fullName;
  const offset = offsetString();
  const end = addMinutes(request.date, request.time, request.durationMinutes);

  const description = [
    `SERVICIO: ${serviceName}`,
    customer.petName ? `MASCOTA: ${oneLine(customer.petName)}` : null,
    `CLIENTE: ${oneLine(customer.fullName)}`,
    `WHATSAPP: +${customer.phone.slice(0, 2)} ${formatPhone(customer.phone)} · https://wa.me/${customer.phone}`,
    `CORREO: ${oneLine(customer.email)}`,
    `DIRECCIÓN: ${oneLine(customer.address)}`,
    `ZONA: ${oneLine(request.zoneInput)}${request.zoneConfirmed ? "" : " (⚠ zona por verificar)"}`,
    `FECHA Y HORA: ${formatLongDate(request.date)}, ${formatTime(request.time)} (hora de Colombia)`,
    customer.notes ? `INDICACIONES DE LLEGADA:\n${customer.notes}` : null,
    "",
    `CÓDIGO: ${code}`,
    "Origen: reserva en línea (vetscan.com.co)",
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  return {
    summary: `Vetscan · ${serviceName} · ${oneLine(who)}`,
    description,
    location: oneLine(customer.address),
    start: { dateTime: `${request.date}T${request.time}:00${offset}`, timeZone: bookingConfig.timezone },
    end: { dateTime: `${end.date}T${end.time}:00${offset}`, timeZone: bookingConfig.timezone },
    extendedProperties: { private: { vetscanCode: code, vetscanSource: "web" } },
    // Aviso al dueño del calendario 60 min antes (para salir con tiempo).
    reminders: { useDefault: false, overrides: [{ method: "popup", minutes: 60 }] },
  };
}

/* ───────────────────────── Reservar ───────────────────────── */

export interface BookingResult {
  source: BookingSource;
  id: string;
  eventId?: string;
}

export async function createBooking(request: BookingRequest): Promise<BookingResult> {
  const config = getGoogleConfig();
  const code = generateCode();
  if (!config) return { source: "simulated", id: code };

  try {
    const nowMs = Date.now();
    // Revalida contra el calendario justo antes de escribir (otro cliente pudo ocupar la hora).
    const input = await availabilityInput(config, nowMs, request.serviceId);
    if (!isSlotAvailable(request.date, request.time, input)) throw new BookingError("slot_taken");

    const created = await insertEvent(config, buildEventBody(request, code));
    return { source: "google", id: code, eventId: created.id };
  } catch (error) {
    return wrapGoogleError(error);
  }
}

/* ───────────────────────── Reprogramar ───────────────────────── */

export async function rescheduleBooking(
  eventId: string,
  code: string,
  request: BookingRequest,
): Promise<BookingResult> {
  const config = getGoogleConfig();
  if (!config) return { source: "simulated", id: code };

  try {
    // Solo se puede editar un evento creado por esta web y con el mismo código.
    let existing;
    try {
      existing = await getEvent(config, eventId);
    } catch (error) {
      if (error instanceof GoogleApiError && (error.status === 404 || error.status === 410)) {
        throw new BookingError("forbidden");
      }
      throw error;
    }
    if (existing.status === "cancelled" || existing.extendedProperties?.private?.vetscanCode !== code) {
      throw new BookingError("forbidden");
    }

    const nowMs = Date.now();
    const input = await availabilityInput(config, nowMs, request.serviceId, eventId);
    if (!isSlotAvailable(request.date, request.time, input)) throw new BookingError("slot_taken");

    const body = buildEventBody(request, code);
    await patchEvent(config, eventId, {
      summary: body.summary,
      description: body.description,
      location: body.location,
      start: body.start,
      end: body.end,
    });
    return { source: "google", id: code, eventId };
  } catch (error) {
    return wrapGoogleError(error);
  }
}
