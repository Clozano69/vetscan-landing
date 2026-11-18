/**
 * Capa de servicio de agenda (CLIENTE).
 *
 * El widget solo conoce la interfaz `CalendarService`. La implementación activa
 * (`ApiCalendarService`) llama a las rutas `/api/calendar/*`, que corren en el servidor,
 * leen/escriben en Google Calendar con la Cuenta de Servicio y, si faltan las variables de
 * entorno, responden en modo demostración (`source: "simulated"`).
 *
 * Para cambiar de proveedor (Cal.com, GoHighLevel…) basta con cambiar la lógica de
 * `src/server/booking/*` o añadir otra implementación de esta interfaz. Las pantallas no cambian.
 */

import {
  BookingError,
  type AvailabilityQuery,
  type AvailabilityResult,
  type BookingConfirmation,
  type BookingErrorCode,
  type BookingRequest,
} from "@/lib/booking-types";

export type * from "@/lib/booking-types";
export { BookingError } from "@/lib/booking-types";

export interface CalendarService {
  getAvailability(query: AvailabilityQuery): Promise<AvailabilityResult>;
  createBooking(request: BookingRequest): Promise<BookingConfirmation>;
  rescheduleBooking(previous: BookingConfirmation, request: BookingRequest): Promise<BookingConfirmation>;
}

/* ───────────────────────── Implementación vía API ───────────────────────── */

const KNOWN_CODES: readonly BookingErrorCode[] = [
  "invalid",
  "slot_taken",
  "rate_limited",
  "unavailable",
  "forbidden",
];

async function call<T>(input: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(input, { ...init, cache: "no-store" });
  } catch {
    throw new BookingError("unavailable");
  }

  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as { error?: BookingErrorCode };
    const code = body.error && KNOWN_CODES.includes(body.error) ? body.error : "unknown";
    throw new BookingError(code);
  }
  return (await response.json()) as T;
}

interface BookingApiResponse {
  source: "google" | "simulated";
  id: string;
  eventId?: string;
  createdAt: string;
}

const toConfirmation = (data: BookingApiResponse, request: BookingRequest): BookingConfirmation => ({
  id: data.id,
  eventId: data.eventId,
  status: data.source === "google" ? "confirmed" : "simulated",
  request: { ...request, honeypot: undefined },
  createdAt: data.createdAt,
});

const post = (url: string, body: unknown) =>
  call<BookingApiResponse>(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

export class ApiCalendarService implements CalendarService {
  getAvailability({ serviceId, ignoreEventId }: AvailabilityQuery): Promise<AvailabilityResult> {
    const params = new URLSearchParams({ serviceId });
    if (ignoreEventId) params.set("ignoreEventId", ignoreEventId);
    return call<AvailabilityResult>(`/api/calendar/availability?${params.toString()}`);
  }

  async createBooking(request: BookingRequest): Promise<BookingConfirmation> {
    return toConfirmation(await post("/api/calendar/book", request), request);
  }

  async rescheduleBooking(previous: BookingConfirmation, request: BookingRequest): Promise<BookingConfirmation> {
    // Sin eventId (modo demostración) no hay nada que editar: se registra como nueva cita simulada.
    if (!previous.eventId) return this.createBooking(request);
    const data = await post("/api/calendar/reschedule", {
      eventId: previous.eventId,
      code: previous.id,
      request,
    });
    return toConfirmation(data, request);
  }
}

export const calendarService: CalendarService = new ApiCalendarService();
