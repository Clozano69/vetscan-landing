import { addMinutes } from "./dates";

const compact = (date: string, time: string) => `${date.replaceAll("-", "")}T${time.replace(":", "")}00`;

interface CalendarEvent {
  title: string;
  details: string;
  location: string;
  date: string; // YYYY-MM-DD (hora de Colombia)
  time: string; // HH:mm
  durationMinutes: number;
  timezone: string;
}

/**
 * Enlace «Agregar a Google Calendar» (plantilla pública, no requiere API ni credenciales).
 * Abre Google Calendar con el evento prellenado; no envía nada a Vetscan.
 */
export function googleCalendarUrl(event: CalendarEvent): string {
  const end = addMinutes(event.date, event.time, event.durationMinutes);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${compact(event.date, event.time)}/${compact(end.date, end.time)}`,
    details: event.details,
    location: event.location,
    ctz: event.timezone,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
