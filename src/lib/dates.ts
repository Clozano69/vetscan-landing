/**
 * Utilidades de fecha/hora para el agendamiento.
 * Las fechas viajan como "YYYY-MM-DD" y las horas como "HH:mm" (hora local de Colombia),
 * nunca como `Date`: así no dependen de la zona del navegador ni de «la hora actual».
 */

const pad = (n: number) => String(n).padStart(2, "0");

export function parseYmd(ymd: string): { year: number; month: number; day: number } {
  const [year, month, day] = ymd.split("-").map(Number);
  return { year, month, day };
}

export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function fromMinutes(total: number): string {
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}

/** Suma minutos a una fecha/hora local (puede cruzar de día). */
export function addMinutes(ymd: string, hhmm: string, minutes: number): { date: string; time: string } {
  const { year, month, day } = parseYmd(ymd);
  const base = Date.UTC(year, month - 1, day, 0, 0) + (toMinutes(hhmm) + minutes) * 60_000;
  const d = new Date(base);
  return {
    date: `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`,
    time: `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`,
  };
}

const utcDate = (ymd: string) => {
  const { year, month, day } = parseYmd(ymd);
  return new Date(Date.UTC(year, month - 1, day));
};

const dayFormat = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("es-CO", { ...options, timeZone: "UTC" });

const weekdayShort = dayFormat({ weekday: "short" });
const monthShort = dayFormat({ month: "short" });
const longDate = dayFormat({ weekday: "long", day: "numeric", month: "long" });
const timeFormat = dayFormat({ hour: "numeric", minute: "2-digit", hour12: true });

/** { weekday: "lun", day: "18", month: "nov" } */
export function formatDayParts(ymd: string) {
  const d = utcDate(ymd);
  return {
    weekday: weekdayShort.format(d).replace(".", ""),
    day: String(d.getUTCDate()),
    month: monthShort.format(d).replace(".", ""),
  };
}

/** "miércoles, 18 de noviembre" */
export function formatLongDate(ymd: string): string {
  return longDate.format(utcDate(ymd));
}

/** "9:00 a. m." */
export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  return timeFormat.format(new Date(Date.UTC(2000, 0, 1, h, m)));
}
