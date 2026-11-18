import { clientKey, rateLimit } from "@/server/booking/rate-limit";
import { errorResponse, handleError, json } from "@/server/booking/http";
import { getAvailability } from "@/server/booking/service";
import { parseServiceId } from "@/server/booking/validate";

/**
 * GET /api/calendar/availability?serviceId=...[&ignoreEventId=...]
 * Lee `events.list` del calendario configurado y devuelve días y horas libres
 * (horario laboral base + eventos ocupados + buffer de traslado).
 * Sin credenciales de Google responde en modo demostración (`source: "simulated"`).
 * Al leer `request.url` la ruta se ejecuta en cada solicitud: nunca se prerenderiza en el build.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const serviceId = parseServiceId(url.searchParams.get("serviceId"));
  const ignore = url.searchParams.get("ignoreEventId");
  const ignoreEventId = ignore && /^[a-v0-9]{5,100}$/.test(ignore) ? ignore : undefined;

  if (!serviceId) return errorResponse("invalid");
  if (!rateLimit(`availability:${clientKey(request)}`, 60, 60_000)) return errorResponse("rate_limited");

  try {
    return json(await getAvailability(serviceId, ignoreEventId));
  } catch (error) {
    return handleError(error);
  }
}
