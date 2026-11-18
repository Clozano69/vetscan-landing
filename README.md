# Vetscan — Landing (vetscan.com.co)

Landing de alta conversión para **Vetscan**: medicina veterinaria y ecografía portátil a domicilio en Bogotá y la Sabana.

Stack: Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · desplegable en Vercel.

## Estado

| Fase | Estado |
|---|---|
| 1 · Descubrimiento y estructura base | ✅ Completa |
| 2 · Sistema de diseño y tokens | ✅ Completa |
| 3 · Biblioteca de secciones | ⏳ Pendiente |
| 4 · Conversión y agenda | ⏳ Pendiente |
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
│  ├─ ui/               Button, Badge, Container
│  └─ sections/         (Fase 3)
├─ data/
│  ├─ vetscan-data.ts   ÚNICA fuente de contenido: marca, contacto, servicios, precios, cobertura
│  └─ types.ts          tipos + marcador TODO_CLIENTE
├─ lib/                 cn, format (COP), contact (WhatsApp)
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
- Reemplazar `src/app/opengraph-image.png` por una imagen final.
