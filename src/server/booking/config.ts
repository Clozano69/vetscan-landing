import "server-only";

/**
 * Lectura de variables de entorno del agendamiento.
 * `getGoogleConfig()` devuelve null si falta algo: en ese caso TODO el sistema funciona en
 * modo demostración y nunca se rompe el build ni el runtime.
 */

export interface GoogleConfig {
  calendarId: string;
  clientEmail: string;
  privateKey: string;
  /** Sobrescribibles solo para pruebas locales con un servidor falso de Google. */
  apiBase: string;
  tokenUrl: string;
}

let warnedInvalidKey = false;

/** Acepta la llave con saltos reales, con `\n` literales, o envuelta en comillas. */
export function normalizePrivateKey(raw: string | undefined): string | null {
  if (!raw) return null;
  let key = raw.trim();
  if ((key.startsWith('"') && key.endsWith('"')) || (key.startsWith("'") && key.endsWith("'"))) {
    key = key.slice(1, -1);
  }
  key = key.replace(/\\n/g, "\n").trim();
  return /-----BEGIN (RSA )?PRIVATE KEY-----/.test(key) && /-----END (RSA )?PRIVATE KEY-----/.test(key)
    ? key
    : null;
}

export function getGoogleConfig(): GoogleConfig | null {
  if (process.env.BOOKING_FORCE_SIMULATED === "true") return null;

  const calendarId = process.env.GOOGLE_CALENDAR_ID?.trim();
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const rawKey = process.env.GOOGLE_PRIVATE_KEY;
  if (!calendarId || !clientEmail || !rawKey?.trim()) return null;

  const privateKey = normalizePrivateKey(rawKey);
  if (!privateKey) {
    if (!warnedInvalidKey) {
      warnedInvalidKey = true;
      console.warn("[calendar] GOOGLE_PRIVATE_KEY tiene un formato inválido: se usa el modo demostración.");
    }
    return null;
  }

  return {
    calendarId,
    clientEmail,
    privateKey,
    apiBase: process.env.GOOGLE_CALENDAR_API_BASE?.trim() || "https://www.googleapis.com/calendar/v3",
    tokenUrl: process.env.GOOGLE_OAUTH_TOKEN_URL?.trim() || "https://oauth2.googleapis.com/token",
  };
}
