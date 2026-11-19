import "server-only";

import { checkBotId } from "botid/server";

/**
 * Verificación de bots (Vercel BotID, modo básico).
 *
 * - Devuelve true solo si BotID dice que es un bot.
 * - FAIL-OPEN: si la verificación falla por configuración (p. ej. ruta no listada en el
 *   cliente), se registra el error y se deja pasar; los demás controles (validación,
 *   revalidación de la hora, rate limit, honeypot, origen) siguen activos. Es preferible a
 *   bloquear clientes reales por un fallo de configuración.
 * - INTERRUPTOR DE EMERGENCIA: `BOTID_ENABLED=false` en Vercel desactiva la verificación sin
 *   tocar código (para el caso de que bloqueara clientes reales). Requiere redesplegar.
 * - Solo para pruebas LOCALES: `BOTID_DEV_BYPASS=BAD-BOT` simula un bot. Se ignora en Vercel.
 */
export async function isBlockedBot(): Promise<boolean> {
  if (process.env.BOTID_ENABLED === "false") return false;
  try {
    const bypass = !process.env.VERCEL ? process.env.BOTID_DEV_BYPASS : undefined;
    const verification = await checkBotId(
      bypass === "BAD-BOT" || bypass === "HUMAN" || bypass === "GOOD-BOT"
        ? { developmentOptions: { bypass } }
        : undefined,
    );
    return verification.isBot;
  } catch {
    console.error("[botid] verificación no disponible: se continúa sin ella");
    return false;
  }
}
