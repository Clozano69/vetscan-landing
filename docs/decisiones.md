# Decisiones — Vetscan

Registro de decisiones tomadas. Formato: decisión · motivo · cómo revertir.

## D1 · Paleta derivada del logo (violeta + azul marino), no teal
- **Brief:** «azul marino/teal».
- **Decisión:** `brand` = azul marino `#032C7C`; `action` (CTA) = violeta `#6C33B8`. Ambos medidos del logo.
- **Motivo:** el logo es la identidad real; un CTA teal chocaría con él. Violeta sobre blanco da contraste 7.5:1 y es memorable en un sector dominado por azul/verde.
- **Teal conservado** como `trust` (`#0B7A70`): verificado, ahorro, checks.
- **Revertir:** cambiar `--color-action` en `src/tokens/theme.css`.

## D2 · Roles de color y proporción 60/30/10
- 60 % `canvas` + `pearl` · 30 % `ink` + `brand` · 10 % `action` + `urgency`.
- **Un solo CTA primario** (`action`) por vista. WhatsApp verde solo para el botón flotante y enlaces al canal.
- **Pregunta abierta para el cliente:** en Colombia el canal es WhatsApp; si se prefiere un CTA primario verde, se cambia en Fase 3 (hoy: CTA violeta que abre WhatsApp).
- Todos los textos ≥ AA sobre `canvas` y `pearl` (`ink-subtle` ajustado a `#5F6785` por contraste 5.1:1 sobre perla).

## D3 · Tailwind v4 CSS-first, sin `tailwind.config.ts`
- `create-next-app` (Next 16.4) instala Tailwind 4: los tokens viven en `@theme` dentro de `src/tokens/theme.css`.
- Los componentes usan solo clases semánticas (`bg-canvas`, `text-ink`, `shadow-bento`, `py-section`). Cero hex en componentes. Excepción documentada: `themeColor` en `viewport` (los metadatos no leen CSS).

## D4 · Tipografía
- Display: **Plus Jakarta Sans** (geométrica, cercana al wordmark del logo). Cuerpo: **Figtree** (legibilidad móvil). `display: swap`.
- Escala fluida `clamp()` 360→1280 px, con line-height/tracking/peso por token.

## D5 · Una sola fuente de datos: `src/data/vetscan-data.ts`
- Tipos en `src/data/types.ts`. Datos pendientes = `TODO_CLIENTE`. Datos comerciales llevan `status: confirmed | example | todo`.
- Precios y cobertura son **de ejemplo** (`status: "example"`); `describePrice()` marca `isPlaceholder` para que la UI los señale.
- Textos de servicios = propuesta redactada, sujeta a validación clínica del cliente.
- Íconos por clave (`IconKey`), no por componente: los datos quedan serializables; el mapeo a íconos se hace en Fase 3.

## D6 · WhatsApp sin número inventado
- `whatsappUrl()` usa `wa.me/?text=…` mientras `contact.whatsapp === TODO_CLIENTE`. Al cargar el número real, todos los CTA se actualizan solos.

## D7 · Logo
- Fuente: `Logo Vets Can.jpeg` (única versión limpia). Se generó PNG transparente con recorte circular + favicon/apple-icon + OG provisional con `sharp`.
- Originales movidos a `assets/logos-originales/` (no se borró nada).

## D8 · Cache Components activo (Next 16)
- `create-next-app` activa `cacheComponents` y `partialPrefetching`. Contenido estático se prerenderiza sin problema.
- **Aviso para Fase 3:** el «horario en vivo» (usa la hora actual) es dinámico; debe ir en un componente cliente o envuelto en `<Suspense>`, no en el shell estático.

## D9 · Página `/sistema-de-diseno`
- Ruta interna de verificación de tokens (`noindex`). **Eliminar o proteger antes de publicar.**

## D10 · Sin dependencias extra
- No se instaló librería de íconos ni de animación todavía; se decide en Fase 3. El repositorio se creó después (ver D11).

## D11 · Repositorio y despliegue (sin publicar)
- Repo GitHub **privado** `vetscan-landing`, rama `main`. Despliegue en Vercel (cuenta personal) con integración Git: cada push a `main` genera un despliegue.
- **No se asigna el dominio vetscan.com.co** hasta que el cliente lo indique.
- `robots: noindex` global en `src/app/layout.tsx` (marcado TEMPORAL) para que la URL `*.vercel.app` no se indexe. **Quitarlo al publicar.**
