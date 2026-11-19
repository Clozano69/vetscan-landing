"use client";

import { CircleAlert } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { bookingCopy } from "@/data/booking-config";
import { formatDayParts, formatLongDate, formatTime, toMinutes } from "@/lib/dates";
import { cn } from "@/lib/cn";
import { calendarService, type BookingSource, type DayAvailability } from "@/services/calendarService";

interface StepScheduleProps {
  serviceId: string;
  selectedDate: string | null;
  selectedTime: string | null;
  /** Al reprogramar: id del evento propio, que no debe bloquear horas vecinas. */
  ignoreEventId?: string;
  onSelect: (date: string, time: string) => void;
}

type LoadState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; days: DayAvailability[]; source: BookingSource };

/**
 * Paso 2: franja de días + grilla de horas.
 * Las horas ya descuentan el buffer de desplazamiento (ver `calendarService`).
 * La fecha actual se calcula en el servicio dentro de un efecto, nunca en el render.
 */
export function StepSchedule({ serviceId, selectedDate, selectedTime, ignoreEventId, onSelect }: StepScheduleProps) {
  const copy = bookingCopy.schedule;
  const [state, setState] = useState<LoadState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);
  const [viewDate, setViewDate] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    calendarService
      .getAvailability({ serviceId, ignoreEventId })
      .then((result) => {
        if (!cancelled) setState({ status: "ready", days: result.days, source: result.source });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "error" });
      });
    return () => {
      cancelled = true;
    };
  }, [serviceId, ignoreEventId, attempt]);

  function retry() {
    setState({ status: "loading" });
    setAttempt((value) => value + 1);
  }

  if (state.status === "loading") {
    return (
      <div aria-busy="true" className="flex flex-col gap-4">
        <p role="status" className="text-ink-muted">
          {copy.loading}
        </p>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7" aria-hidden="true">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="h-20 animate-pulse rounded-card bg-pearl-deep" />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4" aria-hidden="true">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-12 animate-pulse rounded-control bg-pearl-deep" />
          ))}
        </div>
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div role="alert" className="flex flex-col items-start gap-4 rounded-card bg-urgency-soft p-5">
        <p className="flex items-start gap-2 font-semibold text-urgency-ink">
          <CircleAlert aria-hidden="true" size={20} className="mt-0.5 shrink-0" />
          {copy.error}
        </p>
        <Button variant="secondary" onClick={retry}>
          {copy.retry}
        </Button>
      </div>
    );
  }

  const { days, source } = state;
  const firstWithSlots = days.find((d) => d.slots.length > 0)?.date ?? days[0]?.date ?? null;
  const shownDate = viewDate ?? selectedDate ?? firstWithSlots;
  const shownDay = days.find((d) => d.date === shownDate);
  const slots = shownDay?.slots ?? [];
  const morning = slots.filter((s) => toMinutes(s.time) < 12 * 60);
  const afternoon = slots.filter((s) => toMinutes(s.time) >= 12 * 60);

  return (
    <div className="flex flex-col gap-8">
      <fieldset className="flex min-w-0 flex-col gap-3">
        <legend className="mb-1 font-display text-lead font-bold">{copy.legendDate}</legend>
        <div className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-2 sm:mx-0 sm:grid sm:grid-cols-7 sm:overflow-visible sm:px-0 sm:pb-0">
          {days.map((day) => {
            const parts = formatDayParts(day.date);
            const unavailable = day.slots.length === 0;
            const active = day.date === shownDate;
            const label = day.isToday ? copy.today : day.isTomorrow ? copy.tomorrow : parts.weekday;
            return (
              <button
                key={day.date}
                type="button"
                disabled={unavailable}
                aria-pressed={active}
                onClick={() => setViewDate(day.date)}
                className={cn(
                  "press flex min-h-20 w-18 shrink-0 snap-start flex-col items-center justify-center gap-0.5 rounded-card border px-1 py-2 sm:w-auto",
                  active
                    ? "border-action bg-action text-ink-inverse shadow-cta"
                    : "border-line bg-canvas text-ink hover:border-brand",
                  unavailable && "cursor-not-allowed bg-pearl text-ink-subtle line-through hover:border-line",
                )}
              >
                <span className="text-caption font-bold uppercase tracking-wide">{label}</span>
                <span className="tabular font-display text-h3 font-extrabold leading-none">{parts.day}</span>
                <span className="text-caption">{parts.month}</span>
                {/* Fecha completa solo para lectores: el nombre accesible incluye el texto visible. */}
                <span className="sr-only">
                  , {formatLongDate(day.date)}
                  {unavailable ? `, ${copy.unavailableDay}` : ""}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="flex min-w-0 flex-col gap-4">
        <legend className="mb-1 font-display text-lead font-bold">
          {copy.legendTime}
          {shownDate && (
            <span className="block text-small font-medium text-ink-muted first-letter:uppercase">
              {formatLongDate(shownDate)}
            </span>
          )}
        </legend>

        {slots.length === 0 ? (
          <p className="rounded-card bg-pearl p-4 text-ink-muted">{copy.noSlots}</p>
        ) : (
          [
            { label: copy.morning, items: morning },
            { label: copy.afternoon, items: afternoon },
          ]
            .filter((group) => group.items.length > 0)
            .map((group) => (
              <div key={group.label} role="group" aria-label={group.label} className="flex flex-col gap-2">
                <p className="eyebrow text-ink-subtle">{group.label}</p>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {group.items.map((slot) => {
                    const active = selectedDate === shownDate && selectedTime === slot.time;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        aria-pressed={active}
                        onClick={() => shownDate && onSelect(shownDate, slot.time)}
                        className={cn(
                          "press tabular min-h-12 whitespace-nowrap rounded-control border px-1 font-display text-small font-bold sm:px-2 sm:text-body",
                          active
                            ? "border-action bg-action text-ink-inverse shadow-cta"
                            : "border-line bg-canvas text-ink hover:border-brand hover:text-brand",
                        )}
                      >
                        {formatTime(slot.time)}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
        )}

        <p className="text-small text-ink-subtle">
          {copy.timezoneNote}
          {source === "simulated" && ` ${copy.simulatedNote}`}
        </p>
      </fieldset>
    </div>
  );
}
