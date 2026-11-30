"use client";

import { BookingCtaBorder } from "@/components/booking-cta-border";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { BookingSummary, type SummaryRow } from "@/components/booking/booking-summary";
import { StepConfirmation } from "@/components/booking/step-confirmation";
import { DETAILS_FORM_ID, StepDetails } from "@/components/booking/step-details";
import { StepSchedule } from "@/components/booking/step-schedule";
import { StepService } from "@/components/booking/step-service";
import { Stepper } from "@/components/booking/stepper";
import { Button } from "@/components/ui/button";
import {
  TOTAL_STEPS,
  bookingConfig,
  bookingCopy,
  type BookingStepId,
} from "@/data/booking-config";
import { services } from "@/data/vetscan-data";
import { track } from "@/lib/analytics";
import { emptyDetails, normalizeColombianPhone, type BookingDetails } from "@/lib/booking-validation";
import { SELECT_SERVICE_EVENT } from "@/lib/booking-events";
import { whatsappUrl } from "@/lib/contact";
import { checkCoverage } from "@/lib/coverage";
import { formatLongDate, formatTime } from "@/lib/dates";
import {
  BookingError,
  calendarService,
  type BookingConfirmation,
  type BookingErrorCode,
  type BookingRequest,
} from "@/services/calendarService";

/**
 * Asistente de agendamiento en 4 pasos (servicio+zona → fecha y hora → datos → confirmación).
 *
 * - Todo el estado vive aquí; los pasos son presentacionales.
 * - La disponibilidad y el registro pasan por `calendarService` (hoy simulado).
 * - No se guardan datos personales en el navegador ni se envían a analítica.
 */
export function BookingWidget() {
  const [step, setStep] = useState<BookingStepId>(1);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [zoneInput, setZoneInput] = useState("");
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [details, setDetails] = useState<BookingDetails>(emptyDetails);
  const [booking, setBooking] = useState<BookingConfirmation | null>(null);
  const [rescheduling, setRescheduling] = useState(false);
  const [rescheduled, setRescheduled] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<BookingErrorCode | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef<BookingStepId>(step);

  const coverageCheck = checkCoverage(zoneInput);
  // Si la zona se reconoce se usa su nombre canónico (con tildes); si no, lo que escribió el usuario.
  const zoneLabel = coverageCheck.status === "covered" ? coverageCheck.zone.name : zoneInput.trim();
  const service = services.find((s) => s.id === serviceId);
  const stepMeta = bookingCopy.steps[step - 1];

  // Al cambiar de paso: foco al título (lectores de pantalla) y vuelta al inicio del widget.
  useEffect(() => {
    if (previousStep.current === step) return;
    previousStep.current = step;
    headingRef.current?.focus();
    rootRef.current?.scrollIntoView({ block: "start" });
    track("booking_step_viewed", { step });
  }, [step]);

  function chooseService(id: string) {
    if (id !== serviceId) {
      setDate(null);
      setTime(null);
    }
    setServiceId(id);
    track("booking_service_selected", { serviceId: id });
  }

  // «Agendar este servicio» (tarjetas) deja el servicio marcado y muestra el paso 1.
  // Con la cita ya registrada, enviándose o reprogramándose, no se toca nada.
  const preselect = useEffectEvent((event: Event) => {
    const id = (event as CustomEvent<string>).detail;
    if (step === 4 || submitting || rescheduling || !services.some((s) => s.id === id)) return;
    if (id === serviceId) return;
    chooseService(id);
    setSubmitError(null);
    setStep(1);
  });

  useEffect(() => {
    const listener = (event: Event) => preselect(event);
    window.addEventListener(SELECT_SERVICE_EVENT, listener);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, listener);
  }, []);

  function goNextFromService() {
    track("booking_zone_checked", { status: coverageCheck.status });
    setStep(2);
  }

  function chooseSlot(nextDate: string, nextTime: string) {
    setDate(nextDate);
    setTime(nextTime);
    track("booking_slot_selected", { date: nextDate, time: nextTime });
  }

  async function submit() {
    if (!serviceId || !date || !time) return;
    const phone = normalizeColombianPhone(details.phone);
    if (!phone) return;

    const request: BookingRequest = {
      serviceId,
      zoneInput: zoneLabel,
      zoneId: coverageCheck.status === "covered" ? coverageCheck.zone.id : null,
      zoneConfirmed: coverageCheck.status === "covered" && coverageCheck.zone.status === "confirmed",
      date,
      time,
      durationMinutes: bookingConfig.serviceDurations[serviceId] ?? bookingConfig.defaultDurationMinutes,
      customer: {
        fullName: details.fullName.trim(),
        phone,
        email: details.email.trim(),
        address: details.address.trim(),
        notes: details.notes.trim(),
        petName: details.petName.trim(),
      },
      consentAccepted: true,
      honeypot: details.website,
    };

    setSubmitting(true);
    setSubmitError(null);
    track("booking_submitted", { serviceId, reschedule: rescheduling });
    try {
      const result =
        rescheduling && booking
          ? await calendarService.rescheduleBooking(booking, request)
          : await calendarService.createBooking(request);
      setBooking(result);
      setRescheduled(rescheduling);
      setRescheduling(false);
      track(rescheduling ? "booking_rescheduled" : "booking_confirmed", { serviceId });
      setStep(4);
    } catch (error) {
      const code = error instanceof BookingError ? error.code : "unknown";
      setSubmitError(code);
      track("booking_error", { serviceId, code });
    } finally {
      setSubmitting(false);
    }
  }

  function startReschedule() {
    setRescheduling(true);
    setDate(null);
    setTime(null);
    setStep(2);
  }

  /** El horario elegido se ocupó mientras llenaba el formulario: volver a elegir. */
  function chooseAnotherSlot() {
    setSubmitError(null);
    setDate(null);
    setTime(null);
    setStep(2);
  }

  function reset() {
    setServiceId(null);
    setZoneInput("");
    setDate(null);
    setTime(null);
    setDetails(emptyDetails);
    setBooking(null);
    setRescheduling(false);
    setRescheduled(false);
    setSubmitError(null);
    setStep(1);
  }

  const canContinue =
    (step === 1 && Boolean(serviceId) && coverageCheck.status !== "empty") ||
    (step === 2 && Boolean(date && time));

  const selectionRows: SummaryRow[] = [
    ...(service ? [{ key: "service" as const, value: service.name }] : []),
    ...(zoneLabel ? [{ key: "zone" as const, value: zoneLabel }] : []),
    ...(date ? [{ key: "date" as const, value: formatLongDate(date) }] : []),
    ...(time ? [{ key: "time" as const, value: formatTime(time) }] : []),
  ];

  const title =
    step === 4
      ? booking?.status === "simulated"
        ? bookingCopy.confirmation.titleDemo
        : rescheduled
        ? bookingCopy.confirmation.titleReschedule
        : bookingCopy.confirmation.title
      : stepMeta.title;

  const failureWhatsapp = whatsappUrl(bookingCopy.errors.whatsappMessage);

  return (
    <div ref={rootRef} data-booking-card="" className="bento mx-auto w-full max-w-3xl scroll-mt-24 p-5 sm:p-8">
      <Stepper current={step} />

      <p className="eyebrow mt-6 text-action">
        {bookingCopy.stepCounter.replace("{step}", String(step)).replace("{total}", String(TOTAL_STEPS))}
      </p>
      <h3 ref={headingRef} tabIndex={-1} className="text-h2 mt-1 focus:outline-none">
        {title}
      </h3>

      <div className="mt-6">
        {step === 1 && (
          <StepService
            serviceId={serviceId}
            onServiceChange={chooseService}
            zoneInput={zoneInput}
            onZoneChange={setZoneInput}
            coverageCheck={coverageCheck}
          />
        )}

        {step === 2 && serviceId && (
          <div className="flex flex-col gap-6">
            <BookingSummary rows={selectionRows.filter((r) => r.key === "service" || r.key === "zone")} title={bookingCopy.selectionTitle} />
            <StepSchedule
              serviceId={serviceId}
              selectedDate={date}
              selectedTime={time}
              ignoreEventId={rescheduling ? booking?.eventId : undefined}
              onSelect={chooseSlot}
            />
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-6">
            <BookingSummary rows={selectionRows} title={bookingCopy.selectionTitle} />
            <StepDetails
              details={details}
              onChange={(patch) => setDetails((prev) => ({ ...prev, ...patch }))}
              onValid={submit}
            />
            {submitError && (
              <div role="alert" className="flex flex-col items-start gap-3 rounded-card bg-urgency-soft p-4">
                <p className="font-semibold text-urgency-ink">
                  {submitError === "slot_taken"
                    ? bookingCopy.errors.slotTaken
                    : submitError === "rate_limited"
                      ? bookingCopy.errors.rateLimited
                      : bookingCopy.errors.booking}
                </p>
                {submitError === "slot_taken" ? (
                  <Button variant="secondary" onClick={chooseAnotherSlot}>
                    {bookingCopy.errors.slotTakenAction}
                  </Button>
                ) : (
                  <Button variant="secondary" href={failureWhatsapp}>
                    {bookingCopy.errors.whatsappLabel}
                  </Button>
                )}
              </div>
            )}
          </div>
        )}

        {step === 4 && booking && (
          <StepConfirmation booking={booking} onReschedule={startReschedule} onReset={reset} />
        )}
      </div>

      {step < 4 && (
        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          {step > 1 ? (
            <Button
              variant="ghost"
              size="lg"
              onClick={() => setStep((step - 1) as BookingStepId)}
              disabled={submitting}
              className="w-full sm:w-auto"
            >
              <ArrowLeft aria-hidden="true" size={18} />
              {bookingCopy.buttons.back}
            </Button>
          ) : (
            <span />
          )}

          {step < 3 ? (
            <BookingCtaBorder active={canContinue} className="w-full sm:w-auto">
              <Button
                size="lg"
                disabled={!canContinue}
                onClick={step === 1 ? goNextFromService : () => setStep(3)}
                className="w-full sm:w-auto"
              >
                {bookingCopy.buttons.next}
              </Button>
            </BookingCtaBorder>
          ) : (
            <BookingCtaBorder active={!submitting} className="w-full sm:w-auto">
              <Button
                size="lg"
                type="submit"
                form={DETAILS_FORM_ID}
                disabled={submitting}
                aria-busy={submitting}
                className="w-full sm:w-auto"
              >
                {submitting && <Loader2 aria-hidden="true" size={18} className="animate-spin" />}
                {submitting
                  ? bookingCopy.buttons.confirming
                  : rescheduling
                    ? bookingCopy.buttons.confirmReschedule
                    : bookingCopy.buttons.confirm}
              </Button>
            </BookingCtaBorder>
          )}
        </div>
      )}
    </div>
  );
}
