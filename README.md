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
| 4 · Motor de agendamiento (BookingWidget) | ✅ Completa en modo simulado (falta conectar backend real) |
| 5 · Control de calidad | ⏳ Pendiente |

## Comandos

```bash
npm run dev     # desarrollo
npm run build   # build de producción
npm run lint    # ESLint
```

## Estructura

```
src/
├─ app/                 rutas (layout, page, icon, opengraph-image, sistema-de-diseno)
├─ components/
│  ├─ ui/               Button, Badge, Container, Icon, PulseLine, SectionHeading, WhatsAppFloat
│  └─ sections/         navbar, mobile-menu, hero, services, process, coverage, testimonials, booking, faq, footer
├─ data/
│  ├─ vetscan-data.ts   ÚNICA fuente de contenido: marca, contacto, servicios, precios, cobertura
│  ├─ booking-config.ts parámetros y textos del agendamiento
│  └─ types.ts          tipos + marcador TODO_CLIENTE
├─ services/            calendarService (interfaz + proveedor simulado)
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
- Conectar el backend de agenda y poner `bookingConfig.simulated = false` (ver D15).
- Quitar el `noindex` global de `src/app/layout.tsx`.
- Reemplazar los testimonios, precios y cobertura de ejemplo (`status: "example"`) por datos reales.
- Reemplazar `src/app/opengraph-image.png` por una imagen final.
