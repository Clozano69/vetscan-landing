import { CircleAlert, CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Icon, WhatsAppIcon } from "@/components/ui/icon";
import { bookingConfig, bookingCopy } from "@/data/booking-config";
import { services } from "@/data/vetscan-data";
import { formatPhone } from "@/lib/booking-validation";
import { googleCalendarUrl } from "@/lib/calendar-links";
import { whatsappUrl } from "@/lib/contact";
import { formatLongDate, formatTime } from "@/lib/dates";
import type { BookingConfirmation } from "@/services/calendarService";
import { BookingSummary, type SummaryRow } from "./booking-summary";

interface StepConfirmationProps {
  booking: BookingConfirmation;
  onReschedule: () => void;
  onReset: () => void;
}

const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");

/** Paso 4: éxito, resumen, agregar a calendario, WhatsApp (en modo demo) y reprogramar. */
export function StepConfirmation({ booking, onReschedule, onReset }: StepConfirmationProps) {
  const copy = bookingCopy.confirmation;
  const { request } = booking;
  const serviceName = services.find((s) => s.id === request.serviceId)?.name ?? "";
  const dateText = formatLongDate(request.date);
  const timeText = formatTime(request.time);

  const rows: SummaryRow[] = [
    { key: "service", value: serviceName },
    ...(request.customer.petName ? [{ key: "pet" as const, value: request.customer.petName }] : []),
    { key: "date", value: dateText },
    { key: "time", value: timeText },
    { key: "zone", value: request.zoneInput },
    { key: "address", value: request.customer.address },
    { key: "name", value: request.customer.fullName },
  ];

  const calendarUrl = googleCalendarUrl({
    title: fill(copy.calendarTitle, { service: serviceName }),
    details: fill(copy.calendarDetails, { code: booking.id }),
    location: request.customer.address,
    date: request.date,
    time: request.time,
    durationMinutes: request.durationMinutes,
    timezone: bookingConfig.timezone,
  });

  const whatsappHref = whatsappUrl(
    fill(copy.whatsappMessage, {
      service: serviceName,
      date: dateText,
      time: timeText,
      zone: request.zoneInput,
      name: request.customer.fullName,
    }),
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-trust-soft text-trust">
          <CircleCheck aria-hidden="true" size={28} />
        </span>
        <div className="min-w-0">
          <p className="text-lead font-semibold text-ink">
            {booking.status === "simulated"
              ? copy.demoLead
              : fill(copy.registered, {
                  phone: formatPhone(request.customer.phone),
                  email: request.customer.email,
                })}
          </p>
          <p className="mt-1 text-small text-ink-subtle">
            {copy.codeLabel}: <span className="tabular font-bold text-ink">{booking.id}</span>
          </p>
        </div>
      </div>

      {booking.status === "simulated" && (
        <div role="note" className="flex items-start gap-3 rounded-card border border-urgency bg-urgency-soft p-4">
          <CircleAlert aria-hidden="true" size={22} className="mt-0.5 shrink-0 text-urgency-ink" />
          <div className="text-urgency-ink">
            <p className="font-display font-bold">{copy.demoTitle}</p>
            <p className="text-small">{copy.demoBody}</p>
          </div>
        </div>
      )}

      <BookingSummary rows={rows} />

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {booking.status === "simulated" && (
          <Button variant="whatsapp" href={whatsappHref} className="w-full sm:w-auto">
            <WhatsAppIcon size={20} />
            {copy.whatsapp}
          </Button>
        )}
        <Button variant="secondary" href={calendarUrl} className="w-full sm:w-auto">
          <Icon name="calendar-check" size={20} />
          {copy.addToCalendar}
        </Button>
        <Button variant="ghost" onClick={onReschedule} className="w-full sm:w-auto">
          {copy.reschedule}
        </Button>
      </div>

      <div className="border-t border-line pt-4">
        <Button variant="ghost" onClick={onReset}>
          {copy.newBooking}
        </Button>
      </div>
    </div>
  );
}
