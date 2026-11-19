import { clientKey, isSameOrigin, rateLimit } from "@/server/booking/rate-limit";
import { isBlockedBot } from "@/server/booking/botid";
import { errorResponse, handleError, json, readJson } from "@/server/booking/http";
import { rescheduleBooking } from "@/server/booking/service";
import { parseReschedulePayload } from "@/server/booking/validate";

/**
 * POST /api/calendar/reschedule
 * Cambia fecha/hora de una cita creada por esta web (`events.patch`).
 * Solo edita eventos que llevan el código de cita original en sus propiedades privadas.
 */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return errorResponse("forbidden");
  if (await isBlockedBot()) return errorResponse("forbidden");
  if (!rateLimit(`book:${clientKey(request)}`, 5, 10 * 60_000)) return errorResponse("rate_limited");

  const payload = parseReschedulePayload(await readJson(request));
  if (!payload) return errorResponse("invalid");

  try {
    const result = await rescheduleBooking(payload.eventId, payload.code, payload.request);
    return json({ ...result, createdAt: new Date().toISOString() });
  } catch (error) {
    return handleError(error);
  }
}
