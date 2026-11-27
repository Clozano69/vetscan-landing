export type PawKind = "dog" | "cat";

/**
 * Pisada individual, apuntando hacia arriba. Decorativa.
 * Perro: almohadilla ancha, dedos alargados y uñas. Gato: redonda, sin uñas.
 * El color sale de `currentColor` y el tamaño de `className`.
 */
export function PawPrint({ kind, className }: { kind: PawKind; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" className={className}>
      {kind === "dog" ? (
        <>
          <ellipse cx="5.5" cy="15" rx="3" ry="4" transform="rotate(-20 5.5 15)" />
          <ellipse cx="12" cy="8.5" rx="3.1" ry="4.4" transform="rotate(-6 12 8.5)" />
          <ellipse cx="20" cy="8.5" rx="3.1" ry="4.4" transform="rotate(6 20 8.5)" />
          <ellipse cx="26.5" cy="15" rx="3" ry="4" transform="rotate(20 26.5 15)" />
          <path d="M11 2.6l1-2.2 1 2.2zM19 2.6l1-2.2 1 2.2zM3 9.8l.2-2.4 1.8 1.7zM27 9.1l1.8-1.7.2 2.4z" />
          <path d="M16 16c4.600 0 9.500 6.200 9.500 10.200 0 3-2.300 4.300-4.700 4.300-1.800 0-3-1-4.800-1s-3 1-4.800 1c-2.400 0-4.700-1.300-4.700-4.300C6.500 22.200 11.400 16 16 16z" />
        </>
      ) : (
        <>
          <circle cx="6" cy="14.500" r="3.200" />
          <circle cx="11.800" cy="8" r="3.400" />
          <circle cx="20.200" cy="8" r="3.400" />
          <circle cx="26" cy="14.500" r="3.200" />
          <path d="M16 15c4.200 0 8.600 5.400 8.600 9.400 0 2.700-1.700 4.100-3.600 4.100-1 0-1.600-.8-2.500-.8s-1.300 1.300-2.500 1.300-1.600-1.3-2.500-1.3-1.500.8-2.500.8c-1.900 0-3.600-1.4-3.600-4.100 0-4 4.4-9.4 8.600-9.4z" />
        </>
      )}
    </svg>
  );
}
