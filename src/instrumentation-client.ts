import { initBotId } from "botid/client/core";

/**
 * Vercel BotID (modo básico, sin cargo por llamada).
 * Protege SOLO las rutas que escriben en el calendario. La lista debe coincidir con las
 * rutas donde el servidor llama a `checkBotId()` (src/server/booking/botid.ts).
 * NO activar «Deep Analysis» en el panel de Vercel: es el modo de pago.
 */
initBotId({
  protect: [
    { path: "/api/calendar/book", method: "POST" },
    { path: "/api/calendar/reschedule", method: "POST" },
  ],
});
