import "server-only";

import { bookingConfig } from "@/data/booking-config";
import { services } from "@/data/vetscan-data";
import type { BookingRequest } from "@/lib/booking-types";
import { isValidEmail, normalizeColombianPhone } from "@/lib/booking-validation";
import { checkCoverage } from "@/lib/coverage";
import { toMinutes } from "@/lib/dates";

/**
 * Validación ESTRICTA en el servidor: no se confía en nada que venga del navegador.
 * Devuelve null ante cualquier dato inválido (sin detallar el motivo al cliente).
 */

const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

function text(value: unknown, min: number, max: number, multiline = false): string | null {
  if (typeof value !== "string") return null;
  let clean = value.replace(CONTROL_CHARS, "").replace(/\r\n/g, "\n");
  clean = multiline ? clean.trim() : clean.replace(/[\n\t]+/g, " ").trim();
  return clean.length >= min && clean.length <= max ? clean : null;
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export function parseServiceId(value: string | null): string | null {
  return value && services.some((s) => s.id === value) ? value : null;
}

export function parseBookingPayload(body: unknown): BookingRequest | null {
  if (!isObject(body) || !isObject(body.customer)) return null;
  const customer = body.customer;

  const serviceId = parseServiceId(typeof body.serviceId === "string" ? body.serviceId : null);
  const zoneInput = text(body.zoneInput, 2, 80);
  const date = typeof body.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.date) ? body.date : null;
  const time = typeof body.time === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(body.time) ? body.time : null;
  if (!serviceId || !zoneInput || !date || !time) return null;

  // La hora debe caer en la rejilla de franjas dentro del horario laboral.
  const minutes = toMinutes(time);
  const dayStart = toMinutes(bookingConfig.workStart);
  const dayEnd = toMinutes(bookingConfig.workEnd);
  if (minutes < dayStart || minutes >= dayEnd || (minutes - dayStart) % bookingConfig.slotStepMinutes !== 0) {
    return null;
  }

  const fullName = text(customer.fullName, 3, 100);
  const email = text(customer.email, 5, 120);
  const address = text(customer.address, 8, 200);
  const notes = customer.notes === "" || customer.notes === undefined ? "" : text(customer.notes, 0, 300, true);
  const petName = customer.petName === "" || customer.petName === undefined ? "" : text(customer.petName, 0, 60);
  const phone = typeof customer.phone === "string" ? normalizeColombianPhone(customer.phone) : null;

  if (!fullName || fullName.split(/\s+/).filter((w) => w.length >= 2).length < 2) return null;
  if (!email || !isValidEmail(email)) return null;
  if (!address || notes === null || petName === null || !phone) return null;
  if (body.consentAccepted !== true) return null;

  // Cobertura y duración se recalculan aquí; el cliente no decide estos datos.
  const coverage = checkCoverage(zoneInput);
  const zone = coverage.status === "covered" ? coverage.zone : null;

  return {
    serviceId,
    zoneInput: zone?.name ?? zoneInput,
    zoneId: zone?.id ?? null,
    zoneConfirmed: zone?.status === "confirmed",
    date,
    time,
    durationMinutes: bookingConfig.serviceDurations[serviceId] ?? bookingConfig.defaultDurationMinutes,
    customer: { fullName, phone, email, address, notes, petName },
    consentAccepted: true,
    honeypot: typeof body.honeypot === "string" ? body.honeypot : "",
  };
}

/** Los ids que genera Google son minúsculas y dígitos (base32hex), 5–1024 caracteres. */
export function parseReschedulePayload(
  body: unknown,
): { eventId: string; code: string; request: BookingRequest } | null {
  if (!isObject(body)) return null;
  const eventId = typeof body.eventId === "string" && /^[a-v0-9]{5,100}$/.test(body.eventId) ? body.eventId : null;
  const code = typeof body.code === "string" && /^VS-[0-9A-F]{6}$/.test(body.code) ? body.code : null;
  const request = parseBookingPayload(body.request);
  return eventId && code && request ? { eventId, code, request } : null;
}
