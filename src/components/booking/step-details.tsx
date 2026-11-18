"use client";

import { useRef, useState, type FormEvent } from "react";
import { bookingConfig, bookingCopy } from "@/data/booking-config";
import { legalPages } from "@/data/vetscan-data";
import {
  validateDetails,
  type BookingDetails,
  type BookingErrors,
  type BookingField,
} from "@/lib/booking-validation";
import { Field, fieldIds, inputClass } from "./field";

export const DETAILS_FORM_ID = "booking-details-form";

interface StepDetailsProps {
  details: BookingDetails;
  onChange: (patch: Partial<BookingDetails>) => void;
  onValid: () => void;
}

const FIELD_ORDER: BookingField[] = ["fullName", "petName", "phone", "email", "address", "notes", "consent"];

/** Paso 3: datos esenciales con validación en el envío (mensajes enlazados con aria-describedby). */
export function StepDetails({ details, onChange, onValid }: StepDetailsProps) {
  const copy = bookingCopy.details;
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<BookingErrors>({});

  function update<K extends BookingField>(field: K, value: BookingDetails[K]) {
    onChange({ [field]: value } as Partial<BookingDetails>);
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateDetails(details, copy.errors);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((field) => found[field]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    onValid();
  }

  const describe = (field: BookingField, hasHint = true) => {
    const ids = fieldIds(`booking-${field}`);
    return [hasHint ? ids.hint : null, errors[field] ? ids.error : null].filter(Boolean).join(" ") || undefined;
  };

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <form id={DETAILS_FORM_ID} ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <p className="text-ink-muted">{copy.intro}</p>

      {hasErrors && (
        <p role="alert" className="rounded-card bg-urgency-soft p-4 font-semibold text-urgency-ink">
          {copy.errorSummary}
        </p>
      )}

      <Field
        id="booking-fullName"
        label={copy.fields.fullName.label}
        hint={copy.fields.fullName.hint}
        error={errors.fullName}
      >
        <input
          id="booking-fullName"
          name="fullName"
          type="text"
          autoComplete="name"
          value={details.fullName}
          onChange={(e) => update("fullName", e.target.value)}
          placeholder={copy.fields.fullName.placeholder}
          aria-required="true"
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={describe("fullName")}
          className={inputClass}
        />
      </Field>

      <Field
        id="booking-petName"
        label={copy.fields.petName.label}
        hint={copy.fields.petName.hint}
        error={errors.petName}
      >
        <input
          id="booking-petName"
          name="petName"
          type="text"
          autoComplete="off"
          value={details.petName}
          onChange={(e) => update("petName", e.target.value)}
          placeholder={copy.fields.petName.placeholder}
          aria-invalid={Boolean(errors.petName)}
          aria-describedby={describe("petName")}
          className={inputClass}
        />
      </Field>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field
          id="booking-phone"
          label={copy.fields.phone.label}
          hint={copy.fields.phone.hint}
          error={errors.phone}
        >
          <input
            id="booking-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={details.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder={copy.fields.phone.placeholder}
            aria-required="true"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describe("phone")}
            className={inputClass}
          />
        </Field>

        <Field
          id="booking-email"
          label={copy.fields.email.label}
          hint={copy.fields.email.hint}
          error={errors.email}
        >
          <input
            id="booking-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={details.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder={copy.fields.email.placeholder}
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describe("email")}
            className={inputClass}
          />
        </Field>
      </div>

      <Field
        id="booking-address"
        label={copy.fields.address.label}
        hint={copy.fields.address.hint}
        error={errors.address}
      >
        <input
          id="booking-address"
          name="address"
          type="text"
          autoComplete="street-address"
          value={details.address}
          onChange={(e) => update("address", e.target.value)}
          placeholder={copy.fields.address.placeholder}
          aria-required="true"
          aria-invalid={Boolean(errors.address)}
          aria-describedby={describe("address")}
          className={inputClass}
        />
      </Field>

      <Field
        id="booking-notes"
        label={copy.fields.notes.label}
        hint={copy.fields.notes.hint}
        error={errors.notes}
      >
        <textarea
          id="booking-notes"
          name="notes"
          rows={3}
          maxLength={bookingConfig.limits.notesMaxLength + 50}
          value={details.notes}
          onChange={(e) => update("notes", e.target.value)}
          placeholder={copy.fields.notes.placeholder}
          aria-invalid={Boolean(errors.notes)}
          aria-describedby={describe("notes")}
          className={inputClass}
        />
        <p className="tabular text-right text-caption text-ink-subtle">
          {details.notes.length}/{bookingConfig.limits.notesMaxLength}
        </p>
      </Field>

      {/* Campo trampa anti-bots: invisible y fuera del orden de tabulación. Un humano nunca lo llena. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Sitio web
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={details.website}
            onChange={(e) => onChange({ website: e.target.value })}
          />
        </label>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="consent"
            checked={details.consent}
            onChange={(e) => update("consent", e.target.checked)}
            aria-required="true"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={describe("consent", false)}
            className="mt-1 size-5 shrink-0 accent-action"
          />
          <span className="text-small text-ink-muted">
            {copy.consentPrefix}
            <a
              href={`/${legalPages.privacidad.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-action underline underline-offset-2"
            >
              {copy.consentLink}
            </a>
            .
          </span>
        </label>
        {errors.consent && (
          <p id={fieldIds("booking-consent").error} className="text-small font-semibold text-urgency-ink">
            {errors.consent}
          </p>
        )}
      </div>
    </form>
  );
}
