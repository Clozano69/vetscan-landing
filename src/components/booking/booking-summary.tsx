import { bookingCopy } from "@/data/booking-config";

export interface SummaryRow {
  key: keyof typeof bookingCopy.summaryLabels;
  value: string;
}

/** Lista de pares etiqueta/valor con la selección del usuario. */
export function BookingSummary({ rows, title }: { rows: SummaryRow[]; title?: string }) {
  return (
    <section aria-label={title ?? bookingCopy.confirmation.summaryTitle} className="rounded-card border border-line bg-pearl p-4 sm:p-5">
      <dl className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
        {rows.map((row) => (
          <div key={row.key} className="min-w-0">
            <dt className="eyebrow text-ink-subtle">{bookingCopy.summaryLabels[row.key]}</dt>
            <dd className="break-words font-display font-bold first-letter:uppercase">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
