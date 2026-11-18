import { Check, CircleAlert, CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Icon, WhatsAppIcon } from "@/components/ui/icon";
import { bookingConfig, bookingCopy } from "@/data/booking-config";
import { coverage, services } from "@/data/vetscan-data";
import { whatsappUrl } from "@/lib/contact";
import { findZoneById, type CoverageCheck } from "@/lib/coverage";
import { Field, fieldIds, inputClass } from "./field";

interface StepServiceProps {
  serviceId: string | null;
  onServiceChange: (id: string) => void;
  zoneInput: string;
  onZoneChange: (value: string) => void;
  coverageCheck: CoverageCheck;
}

const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");

/** Paso 1: servicio (radio cards accesibles) + zona con validación de cobertura. */
export function StepService({
  serviceId,
  onServiceChange,
  zoneInput,
  onZoneChange,
  coverageCheck,
}: StepServiceProps) {
  const copy = bookingCopy.service;
  const zoneId = "booking-zone";
  const ids = fieldIds(zoneId);
  const quickZones = bookingConfig.quickZoneIds
    .map((id) => findZoneById(id))
    .filter((z): z is NonNullable<typeof z> => Boolean(z));

  return (
    <div className="flex flex-col gap-8">
      <fieldset className="flex min-w-0 flex-col gap-3">
        <legend className="mb-3 font-display text-lead font-bold">{copy.legend}</legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {services.map((service) => (
            <label
              key={service.id}
              className="relative flex cursor-pointer items-start gap-3 sm:last:odd:col-span-2 rounded-card border border-line bg-canvas p-4 transition-colors duration-(--duration-base) ease-vet hover:border-line-strong has-checked:border-action has-checked:bg-action-soft has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-action"
            >
              <input
                type="radio"
                name="booking-service"
                value={service.id}
                checked={serviceId === service.id}
                onChange={() => onServiceChange(service.id)}
                className="peer sr-only"
              />
              <span className="flex size-10 shrink-0 items-center justify-center rounded-card bg-action-soft text-action">
                <Icon name={service.icon} size={20} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display font-bold">{service.name}</span>
                <span className="block text-small text-ink-muted">{service.summary}</span>
              </span>
              <Check
                aria-hidden="true"
                size={20}
                className="hidden shrink-0 text-action peer-checked:block"
              />
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-3">
        <Field id={zoneId} label={copy.zoneLabel} hint={copy.zoneHint}>
          <input
            id={zoneId}
            name="zone"
            type="text"
            list="booking-zones"
            autoComplete="off"
            value={zoneInput}
            onChange={(event) => onZoneChange(event.target.value)}
            placeholder={copy.zonePlaceholder}
            aria-describedby={`${ids.hint} booking-zone-feedback`}
            className={inputClass}
          />
          <datalist id="booking-zones">
            {coverage.zones.map((zone) => (
              <option key={zone.id} value={zone.name} />
            ))}
          </datalist>
        </Field>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label={copy.quickZones}>
          {quickZones.map((zone) => (
            <button
              key={zone.id}
              type="button"
              onClick={() => onZoneChange(zone.name)}
              className="press min-h-10 rounded-full border border-line bg-canvas px-4 text-small font-semibold text-ink-muted hover:border-brand hover:text-brand"
            >
              {zone.name}
            </button>
          ))}
        </div>

        <div id="booking-zone-feedback" aria-live="polite" className="min-h-6">
          {coverageCheck.status === "covered" && (
            <p className="flex items-start gap-2 text-small font-semibold text-trust">
              <CircleCheck aria-hidden="true" size={18} className="mt-0.5 shrink-0" />
              <span>
                {fill(copy.covered, { zone: coverageCheck.zone.name })}
                {coverageCheck.zone.status !== "confirmed" && (
                  <span className="block font-medium text-ink-subtle">{copy.coveredExample}</span>
                )}
              </span>
            </p>
          )}
          {coverageCheck.status === "unconfirmed" && (
            <div className="flex flex-col items-start gap-3">
              <p className="flex items-start gap-2 text-small font-semibold text-urgency-ink">
                <CircleAlert aria-hidden="true" size={18} className="mt-0.5 shrink-0" />
                {fill(copy.unconfirmed, { zone: zoneInput.trim() })}
              </p>
              <Button
                variant="secondary"
                href={whatsappUrl(fill(copy.whatsappMessage, { zone: zoneInput.trim() }))}
              >
                <WhatsAppIcon size={18} className="text-whatsapp" />
                {copy.whatsappLabel}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
