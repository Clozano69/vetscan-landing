import type { ReactNode } from "react";

/** Clases comunes de inputs: 16 px (evita zoom en iOS) y alto táctil de 48 px. */
export const inputClass =
  "block w-full min-h-12 rounded-control border border-line-strong bg-canvas px-4 py-3 text-body text-ink " +
  "placeholder:text-ink-subtle hover:border-brand aria-[invalid=true]:border-urgency aria-[invalid=true]:bg-urgency-soft";

/** ids derivados para enlazar ayuda y error con `aria-describedby`. */
export function fieldIds(id: string) {
  return { hint: `${id}-hint`, error: `${id}-error` };
}

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}

/** Etiqueta + control + ayuda + error. El control debe llevar `id`, `aria-invalid` y `aria-describedby`. */
export function Field({ id, label, hint, error, children }: FieldProps) {
  const ids = fieldIds(id);
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-display font-bold">
        {label}
      </label>
      {hint && (
        <p id={ids.hint} className="text-small text-ink-subtle">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={ids.error} className="text-small font-semibold text-urgency-ink">
          {error}
        </p>
      )}
    </div>
  );
}
