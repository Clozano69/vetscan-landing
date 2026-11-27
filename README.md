# Vetscan — Landing (vetscan.com.co)

Landing de alta conversión para **Vetscan**: medicina veterinaria y ecografía portátil a domicilio en Bogotá y la Sabana.

Stack: Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · desplegable en Vercel.

## Estado

| Fase | Estado |
|---|---|
| 1 · Descubrimiento y estructura base | ✅ Completa |
| 2 · Sistema de diseño y tokens | ✅ Completa |
| 3A · Navbar, hero final, servicios, cobertura | ✅ Completa (hero con medallón: falta fotografía real) |
| 3B · Proceso, testimonios, FAQ, footer, botón flotante | ✅ Completa (widget de agenda reservado) |
| 4 · Motor de agendamiento (BookingWidget) | ✅ Conectado a Google Calendar (requiere variables; sin ellas funciona en modo demostración) |
| 5 · Control de calidad (Lighthouse, SEO, a11y, rendimiento, BotID, OG) | ✅ Completa (BotID y Google Calendar validados en producción) |
| 6 · Publicación (datos reales, correo, analítica, calendario del cliente, dominio, indexación) | ⏸️ En pausa hasta que el cliente apruebe la demo y realice el pago (ver D19 en `docs/decisiones.md`) |

## Variables de entorno

Copia `.env.example` a `.env.local`. Guía completa de Google Cloud y Calendar: [`docs/google-calendar-setup.md`](docs/google-calendar-setup.md). Sin variables el agendamiento funciona en modo demostración.

## Comandos

```bash
npm run dev     # desarrollo
npm run build   # build de producción
npm run lint    # ESLint
```

## Estructura

```
src/
├─ app/                 rutas (layout, page, icon, opengraph-image, sistema-de-diseno, api/calendar/*)
├─ components/
│  ├─ vendor/           ElectricBorder, JellyRadio y OrbitImages (React Bits)
│  ├─ ui/               Button, Badge, Container, Icon, PulseLine, SectionHeading, WhatsAppFloat, PawPrint, PawEmblem, BrandWordmark
│  └─ sections/         navbar, mobile-menu, hero, services, process, coverage, testimonials, arrival, booking, faq, footer
├─ data/
│  ├─ vetscan-data.ts   ÚNICA fuente de contenido: marca, contacto, servicios, precios, cobertura
│  ├─ booking-config.ts parámetros y textos del agendamiento
│  └─ types.ts          tipos + marcador TODO_CLIENTE
├─ services/            calendarService (cliente que llama a /api/calendar/*)
├─ server/booking/      Google Calendar, disponibilidad, reservas, validación (solo servidor)
├─ lib/                 cn, format, contact, dates, coverage, booking-validation, calendar-links, analytics
└─ tokens/theme.css     tokens de diseño (@theme de Tailwind v4)
public/brand/           logo transparente
assets/logos-originales/ logos fuente
docs/                   descubrimiento.md, decisiones.md
prompts/                brief maestro
```

## Reglas del proyecto

- Ningún texto de servicio, precio, cobertura o contacto va en componentes: se importa de `src/data/vetscan-data.ts`.
- Ningún hex en componentes: solo clases semánticas de `src/tokens/theme.css`.
- Datos aún no entregados por el cliente = `TODO_CLIENTE` o `status: "example"` (visibles como ejemplo en la UI).

## Pendiente del cliente

Ver checklist completo en [`docs/descubrimiento.md`](docs/descubrimiento.md): WhatsApp, precios reales, cobertura real, horarios, razón social/NIT, fotos y reseñas reales.

## Antes de publicar

- Eliminar o proteger `/sistema-de-diseno`.
- Cargar las variables de Google Calendar en Vercel y probar una reserva real (ver `docs/google-calendar-setup.md`).
- Poner `SITE_INDEXABLE=true` en Vercel (Production) y redesplegar (activa indexación, `robots.txt` y `sitemap.xml`).
- Reemplazar los testimonios, precios y cobertura de ejemplo (`status: "example"`) por datos reales.
- Reemplazar `src/app/opengraph-image.png` por una imagen final.
