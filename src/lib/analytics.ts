/**
 * Stub de analítica. Se conectará a GA4 / Meta Pixel / GoHighLevel más adelante.
 * REGLA: nunca enviar datos personales (nombre, teléfono, correo, dirección) en `props`.
 */
export type TrackProps = Record<string, string | number | boolean>;

export function track(event: string, props?: TrackProps): void {
  if (process.env.NODE_ENV !== "production") {
    console.debug("[track]", event, props ?? {});
  }
  // TODO(fase conexión): window.gtag?.("event", event, props); window.fbq?.("trackCustom", event, props);
}
