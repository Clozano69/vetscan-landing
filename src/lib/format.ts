import { brand } from "@/data/vetscan-data";
import type { PriceInfo } from "@/data/types";

const currencyFormatter = new Intl.NumberFormat(brand.locale, {
  style: "currency",
  currency: brand.currency,
  maximumFractionDigits: 0,
});

/** 90000 → "$ 90.000" (es-CO, COP, sin decimales). */
export function formatCOP(amount: number): string {
  return currencyFormatter.format(amount);
}

export interface PriceLabel {
  /** Texto principal: "$ 90.000", "Desde $ 70.000" o "Cotización". */
  text: string;
  /** Aclaración: "por visita", "según el examen". */
  unit: string;
  /** true si el valor es de ejemplo o está pendiente: la UI debe señalarlo. */
  isPlaceholder: boolean;
}

/** Convierte un PriceInfo en texto listo para mostrar. */
export function describePrice(price: PriceInfo): PriceLabel {
  const isPlaceholder = price.status !== "confirmed";

  if (price.amount === null) {
    return { text: "Cotización", unit: price.unit, isPlaceholder };
  }

  const formatted = formatCOP(price.amount);
  return {
    text: price.kind === "from" ? `Desde ${formatted}` : formatted,
    unit: price.unit,
    isPlaceholder,
  };
}
