import "server-only";

import { createSign } from "node:crypto";
import { addMinutes } from "@/lib/dates";
import type { BusyInterval } from "@/lib/availability";
import type { GoogleConfig } from "./config";

/**
 * Cliente mínimo de Google Calendar para una Cuenta de Servicio.
 * Sin SDK: firma el JWT (RS256) con `node:crypto` y llama a la API REST con `fetch`.
 * Alcance usado: `calendar.events` (listar, crear y editar eventos de calendarios compartidos).
 */

const SCOPE = "https://www.googleapis.com/auth/calendar.events";
const REQUEST_TIMEOUT_MS = 8_000;

export class GoogleApiError extends Error {
  readonly status: number;
  readonly reason: string;
  constructor(status: number, reason: string) {
    super(`Google API ${status}: ${reason}`);
    this.name = "GoogleApiError";
    this.status = status;
    this.reason = reason;
  }
}

/* ───────────────────────── Autenticación ───────────────────────── */

const base64url = (input: string | Buffer) => Buffer.from(input).toString("base64url");

/** JWT firmado para el flujo «JWT bearer» de cuentas de servicio. */
export function buildServiceAccountJwt(config: GoogleConfig, nowSeconds: number): string {
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = base64url(
    JSON.stringify({
      iss: config.clientEmail,
      scope: SCOPE,
      aud: config.tokenUrl,
      iat: nowSeconds,
      exp: nowSeconds + 3600,
    }),
  );
  const signature = createSign("RSA-SHA256").update(`${header}.${claims}`).sign(config.privateKey);
  return `${header}.${claims}.${base64url(signature)}`;
}

let cachedToken: { token: string; expiresAtMs: number; key: string } | null = null;

async function getAccessToken(config: GoogleConfig): Promise<string> {
  const cacheKey = `${config.clientEmail}|${config.tokenUrl}`;
  if (cachedToken && cachedToken.key === cacheKey && cachedToken.expiresAtMs - 60_000 > Date.now()) {
    return cachedToken.token;
  }

  const assertion = buildServiceAccountJwt(config, Math.floor(Date.now() / 1000));
  const response = await fetch(config.tokenUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    cache: "no-store",
  });

  const data = (await response.json().catch(() => ({}))) as {
    access_token?: string;
    expires_in?: number;
    error?: string;
  };
  if (!response.ok || !data.access_token) {
    throw new GoogleApiError(response.status, data.error ?? "token_error");
  }

  cachedToken = {
    token: data.access_token,
    expiresAtMs: Date.now() + (data.expires_in ?? 3600) * 1000,
    key: cacheKey,
  };
  return data.access_token;
}

async function googleFetch<T>(config: GoogleConfig, path: string, init: RequestInit = {}): Promise<T> {
  const token = await getAccessToken(config);
  const response = await fetch(`${config.apiBase}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    cache: "no-store",
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as {
      error?: { errors?: Array<{ reason?: string }>; status?: string };
    };
    // Solo el motivo técnico: nunca el cuerpo de la petición (contiene datos personales).
    throw new GoogleApiError(response.status, body.error?.errors?.[0]?.reason ?? body.error?.status ?? "api_error");
  }
  return (await response.json()) as T;
}

/* ───────────────────────── Eventos ───────────────────────── */

export interface GoogleEvent {
  id: string;
  status?: string;
  summary?: string;
  transparency?: "opaque" | "transparent";
  start?: { date?: string; dateTime?: string };
  end?: { date?: string; dateTime?: string };
  extendedProperties?: { private?: Record<string, string> };
}

const calendarPath = (config: GoogleConfig) => `/calendars/${encodeURIComponent(config.calendarId)}`;

/** events.list: todos los eventos (instancias) entre dos instantes. */
export async function listEvents(config: GoogleConfig, timeMinMs: number, timeMaxMs: number): Promise<GoogleEvent[]> {
  const events: GoogleEvent[] = [];
  let pageToken: string | undefined;

  for (let page = 0; page < 5; page++) {
    const params = new URLSearchParams({
      timeMin: new Date(timeMinMs).toISOString(),
      timeMax: new Date(timeMaxMs).toISOString(),
      singleEvents: "true",
      orderBy: "startTime",
      maxResults: "250",
      fields: "nextPageToken,items(id,status,summary,transparency,start,end,extendedProperties/private)",
    });
    if (pageToken) params.set("pageToken", pageToken);

    const data = await googleFetch<{ items?: GoogleEvent[]; nextPageToken?: string }>(
      config,
      `${calendarPath(config)}/events?${params.toString()}`,
    );
    events.push(...(data.items ?? []));
    pageToken = data.nextPageToken;
    if (!pageToken) break;
  }
  return events;
}

export function getEvent(config: GoogleConfig, eventId: string): Promise<GoogleEvent> {
  return googleFetch<GoogleEvent>(
    config,
    `${calendarPath(config)}/events/${encodeURIComponent(eventId)}?fields=id,status,extendedProperties/private`,
  );
}

export interface EventBody {
  summary: string;
  description: string;
  location: string;
  start: { dateTime: string; timeZone: string };
  end: { dateTime: string; timeZone: string };
  extendedProperties?: { private: Record<string, string> };
  reminders?: { useDefault: boolean; overrides?: Array<{ method: "popup" | "email"; minutes: number }> };
}

/** events.insert */
export function insertEvent(config: GoogleConfig, body: EventBody): Promise<{ id: string }> {
  return googleFetch<{ id: string }>(config, `${calendarPath(config)}/events?fields=id`, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

/** events.patch */
export function patchEvent(config: GoogleConfig, eventId: string, body: Partial<EventBody>): Promise<{ id: string }> {
  return googleFetch<{ id: string }>(
    config,
    `${calendarPath(config)}/events/${encodeURIComponent(eventId)}?fields=id`,
    { method: "PATCH", body: JSON.stringify(body) },
  );
}

/* ───────────────────────── Eventos → ocupación ───────────────────────── */

/**
 * Convierte los eventos del calendario en intervalos ocupados y días bloqueados.
 *  - Eventos con hora: ocupan [inicio, fin] (salvo los marcados como «Libre»).
 *  - Eventos de todo el día (calamidad, viaje, personal): bloquean el día completo.
 *  - Cancelados y el evento a ignorar (reprogramación) no cuentan.
 */
export function eventsToBusy(
  events: readonly GoogleEvent[],
  options: { ignoreEventId?: string; allDayBlocks: boolean },
): { busy: BusyInterval[]; blockedDates: Set<string> } {
  const busy: BusyInterval[] = [];
  const blockedDates = new Set<string>();

  for (const event of events) {
    if (event.status === "cancelled") continue;
    if (options.ignoreEventId && event.id === options.ignoreEventId) continue;

    if (event.start?.date) {
      if (!options.allDayBlocks) continue;
      // `end.date` es exclusivo en eventos de todo el día.
      const last = event.end?.date ?? addMinutes(event.start.date, "00:00", 1440).date;
      for (
        let day = event.start.date, guard = 0;
        day < last && guard < 60;
        day = addMinutes(day, "00:00", 1440).date, guard++
      ) {
        blockedDates.add(day);
      }
      continue;
    }

    if (event.start?.dateTime && event.end?.dateTime) {
      if (event.transparency === "transparent") continue;
      const startMs = Date.parse(event.start.dateTime);
      const endMs = Date.parse(event.end.dateTime);
      if (Number.isFinite(startMs) && Number.isFinite(endMs) && endMs > startMs) {
        busy.push({ startMs, endMs });
      }
    }
  }
  return { busy, blockedDates };
}
