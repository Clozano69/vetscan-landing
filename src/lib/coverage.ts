import { coverage } from "@/data/vetscan-data";
import type { CoverageZone } from "@/data/types";

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export type CoverageCheck =
  | { status: "empty" }
  | { status: "covered"; zone: CoverageZone }
  | { status: "unconfirmed" };

/** Busca la zona escrita por el usuario (sin tildes ni mayúsculas) en la cobertura. */
export function checkCoverage(query: string): CoverageCheck {
  const q = normalize(query);
  if (q.length < 2) return { status: "empty" };

  const zone =
    coverage.zones.find((z) => normalize(z.name) === q) ??
    coverage.zones.find((z) => q.includes(normalize(z.name)) || normalize(z.name).startsWith(q));

  return zone ? { status: "covered", zone } : { status: "unconfirmed" };
}

export function findZoneById(id: string): CoverageZone | undefined {
  return coverage.zones.find((z) => z.id === id);
}
