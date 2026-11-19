import { clientKey, isSameOrigin, rateLimit } from "@/server/booking/rate-limit";
import { isBlockedBot } from "@/server/booking/botid";
import { errorResponse, handleError, json, readJson } from "@/server/booking/http";
import { createBooking } from "@/server/booking/service";
import { parseBookingPayload } from "@/server/booking/validate";

/**
 * POST /api/calendar/book
 * Valida en el servidor, revalida que la hora siga libre y ejecuta `events.insert`.
 * Título: servicio + mascota/cliente. Descripción: todos los datos del formulario.
 * Sin credenciales de Google responde en modo demostración y NO escribe en ningún calendario.
 */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return errorResponse("forbidden");
  if (await isBlockedBot()) return errorResponse("forbidden");
  if (!rateLimit(`book:${clientKey(request)}`, 5, 10 * 60_000)) return errorResponse("rate_limited");

  const request_ = parseBookingPayload(await readJson(request));
  if (!request_) return errorResponse("invalid");

  // Campo trampa: un humano nunca lo llena. Se responde «éxito» sin crear nada.
  if (request_.honeypot) {
    return json({ source: "simulated", id: "VS-000000", createdAt: new Date().toISOString() });
  }

  try {
    const result = await createBooking(request_);
    return json({ ...result, createdAt: new Date().toISOString() });
  } catch (error) {
    return handleError(error);
  }
}
