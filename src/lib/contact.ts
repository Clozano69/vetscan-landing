import { contact } from "@/data/vetscan-data";
import { TODO_CLIENTE } from "@/data/types";

/**
 * URL de WhatsApp con mensaje prellenado.
 * Mientras el número sea TODO_CLIENTE usa `wa.me/?text=` (abre el selector de
 * contacto), de modo que ningún botón apunte a un número inventado.
 */
export function whatsappUrl(message: string): string {
  const text = encodeURIComponent(message);
  return contact.whatsapp === TODO_CLIENTE
    ? `https://wa.me/?text=${text}`
    : `https://wa.me/${contact.whatsapp}?text=${text}`;
}

/** true cuando el canal aún no tiene un dato real. */
export function isContactPending(): boolean {
  return contact.whatsapp === TODO_CLIENTE;
}

/** Enlace `tel:` o null si el teléfono aún no está definido. */
export function telUrl(): string | null {
  return contact.phone === TODO_CLIENTE ? null : `tel:+${contact.phone}`;
}

/** Página de Facebook o null si aún no está definida. */
export function facebookUrl(): string | null {
  return contact.facebook === TODO_CLIENTE ? null : `https://www.facebook.com/${contact.facebook}`;
}

/** Perfil de Instagram o null si aún no está definido. */
export function instagramUrl(): string | null {
  return contact.instagram === TODO_CLIENTE
    ? null
    : `https://www.instagram.com/${contact.instagram}`;
}
