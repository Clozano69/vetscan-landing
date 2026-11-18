import "server-only";

import { BookingError, type BookingErrorCode } from "@/lib/booking-types";

const STATUS: Record<BookingErrorCode, number> = {
  invalid: 400,
  slot_taken: 409,
  rate_limited: 429,
  unavailable: 502,
  forbidden: 403,
  unknown: 500,
};

/** Respuestas siempre sin caché: contienen disponibilidad en vivo. */
export function json(data: unknown, status = 200): Response {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

export function errorResponse(code: BookingErrorCode): Response {
  return json({ error: code }, STATUS[code]);
}

/** Convierte cualquier excepción en una respuesta de error segura (sin detalles internos). */
export function handleError(error: unknown): Response {
  return errorResponse(error instanceof BookingError ? error.code : "unknown");
}

/** Lee el cuerpo JSON con un tope de tamaño; null si es inválido o demasiado grande. */
export async function readJson(request: Request, maxBytes = 8_000): Promise<unknown | null> {
  try {
    const raw = await request.text();
    if (raw.length > maxBytes) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
