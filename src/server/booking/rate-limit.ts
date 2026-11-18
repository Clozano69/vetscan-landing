import "server-only";

/**
 * Límite de intentos en memoria (por instancia).
 * LIMITACIÓN: en serverless cada instancia tiene su propio contador, así que frena abusos
 * simples pero no es una defensa completa. Para producción añadir Vercel BotID y/o el
 * límite de tasa de Vercel Firewall (ver docs/google-calendar-setup.md).
 */

interface Bucket {
  count: number;
  resetAtMs: number;
}

const buckets = new Map<string, Bucket>();

export function rateLimit(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();

  // Limpieza ocasional para que el mapa no crezca sin control.
  if (buckets.size > 2000) {
    for (const [k, b] of buckets) if (b.resetAtMs <= now) buckets.delete(k);
  }

  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAtMs <= now) {
    buckets.set(key, { count: 1, resetAtMs: now + windowMs });
    return true;
  }
  bucket.count += 1;
  return bucket.count <= max;
}

/** Mejor esfuerzo para identificar al cliente detrás del proxy de Vercel. */
export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "anonymous";
}

/**
 * Defensa CSRF básica: si el navegador envía `Origin`, debe coincidir con el host.
 * (Clientes que no son navegadores pueden omitirlo; para ellos valen el rate limit y la validación.)
 */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
