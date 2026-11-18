/**
 * Tipos compartidos entre el cliente (widget), la capa de servicio y las rutas de API.
 * Sin dependencias de servidor: se pueden importar desde cualquier lado.
 */

export interface TimeSlot {
  /** "HH:mm" hora de Colombia. */
  time: string;
}

export interface DayAvailability {
  /** "YYYY-MM-DD" hora de Colombia. */
  date: string;
  isToday: boolean;
  isTomorrow: boolean;
  /** Día no laborable o bloqueado por un evento de todo el día. */
  closed: boolean;
  slots: TimeSlot[];
}

/** De dónde sale la disponibilidad: el calendario real o datos de ejemplo. */
export type BookingSource = "google" | "simulated";

export interface AvailabilityResult {
  source: BookingSource;
  days: DayAvailability[];
}

export interface AvailabilityQuery {
  serviceId: string;
  /** Al reprogramar: el evento propio no debe bloquear sus vecinos. */
  ignoreEventId?: string;
}

export interface BookingCustomer {
  fullName: string;
  /** Formato "57XXXXXXXXXX". */
  phone: string;
  email: string;
  address: string;
  notes: string;
  /** Opcional. */
  petName: string;
}

export interface BookingRequest {
  serviceId: string;
  /** Zona tal como se reconoció (nombre canónico) o lo que escribió el usuario. */
  zoneInput: string;
  zoneId: string | null;
  zoneConfirmed: boolean;
  date: string;
  time: string;
  durationMinutes: number;
  customer: BookingCustomer;
  consentAccepted: true;
  /** Campo trampa anti-bots: debe ir vacío. */
  honeypot?: string;
}

export interface BookingConfirmation {
  /** Código legible, p. ej. "VS-7103F6". */
  id: string;
  /** Id del evento en Google Calendar (solo en modo real). Se usa para reprogramar. */
  eventId?: string;
  /** "simulated" = no se escribió en ningún calendario. */
  status: "simulated" | "confirmed";
  request: BookingRequest;
  createdAt: string;
}

export type BookingErrorCode =
  | "invalid"
  | "slot_taken"
  | "rate_limited"
  | "unavailable"
  | "forbidden"
  | "unknown";

export class BookingError extends Error {
  readonly code: BookingErrorCode;
  constructor(code: BookingErrorCode, message?: string) {
    super(message ?? code);
    this.name = "BookingError";
    this.code = code;
  }
}
