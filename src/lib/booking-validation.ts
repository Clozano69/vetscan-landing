export interface BookingDetails {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
  /** Opcional. */
  petName: string;
  consent: boolean;
  /** Campo trampa anti-bots (oculto): debe quedar vacío. */
  website: string;
}

/** Campos visibles y validables del formulario. */
export type BookingField = Exclude<keyof BookingDetails, "website">;
export type BookingErrors = Partial<Record<BookingField, string>>;

export const emptyDetails: BookingDetails = {
  fullName: "",
  phone: "",
  email: "",
  address: "",
  notes: "",
  petName: "",
  consent: false,
  website: "",
};

/** Celular colombiano → "57XXXXXXXXXX" o null si no es válido. */
export function normalizeColombianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10 && digits.startsWith("3")) return `57${digits}`;
  if (digits.length === 12 && digits.startsWith("573")) return digits;
  return null;
}

/** "573181577351" → "318 157 7351" */
export function formatPhone(normalized: string): string {
  const d = normalized.replace(/^57/, "");
  return `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}`;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Valida los datos; los mensajes vienen del llamador (texto en `booking-config`). */
export function validateDetails(
  details: BookingDetails,
  messages: Record<BookingField, string>,
): BookingErrors {
  const errors: BookingErrors = {};
  const words = details.fullName.trim().split(/\s+/).filter((w) => w.length >= 2);

  if (words.length < 2) errors.fullName = messages.fullName;
  if (!normalizeColombianPhone(details.phone)) errors.phone = messages.phone;
  if (!isValidEmail(details.email)) errors.email = messages.email;
  if (details.address.trim().length < 8) errors.address = messages.address;
  if (details.notes.length > 300) errors.notes = messages.notes;
  if (details.petName.trim().length > 60) errors.petName = messages.petName;
  if (!details.consent) errors.consent = messages.consent;

  return errors;
}

export function isValidEmail(value: string): boolean {
  return EMAIL.test(value.trim());
}
