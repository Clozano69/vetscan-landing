import "server-only";

import { bookingConfig } from "@/data/booking-config";
import { colombiaDate, colombiaToMs, horizonRange, type BusyInterval } from "@/lib/availability";
import { toMinutes } from "@/lib/dates";

/**
 * Respaldo «modo demostración»: agenda inventada pero estable por fecha.
 * Se usa solo cuando las variables de Google no están cargadas.
 */

/** Hash estable → mismas «citas ocupadas» para la misma fecha. */
function hashString(value: string): number {
  let h = 5381;
  for (let i = 0; i < value.length; i++) h = ((h << 5) + h + value.charCodeAt(i)) | 0;
  return h >>> 0;
}

function seededRandom(seed: number) {
  let t = seed;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function simulatedBusy(nowMs: number): BusyInterval[] {
  const { timeMinMs } = horizonRange(nowMs);
  const dayStart = toMinutes(bookingConfig.workStart);
  const dayEnd = toMinutes(bookingConfig.workEnd);
  const step = bookingConfig.slotStepMinutes;
  const busy: BusyInterval[] = [];

  for (let i = 0; i < bookingConfig.horizonDays; i++) {
    const date = colombiaDate(timeMinMs + i * 86_400_000);
    const random = seededRandom(hashString(date));
    const count = 2 + Math.floor(random() * 3);
    for (let b = 0; b < count; b++) {
      const length = random() < 0.5 ? 60 : 90;
      const room = Math.max(0, dayEnd - dayStart - length);
      const start = dayStart + Math.floor((random() * room) / step) * step;
      busy.push({ startMs: colombiaToMs(date, start), endMs: colombiaToMs(date, start + length) });
    }
  }
  return busy;
}
