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
- `noindex` global mientras no se publique. **Desde D17 se controla con la variable `SITE_INDEXABLE`** (ya no hay que editar código).

## D12 · Fase 3 (parte B): confianza, persuasión y cierre
- Orden AIDA en `src/app/page.tsx`: Hero (Atención) → ¿Por qué Vetscan? (Interés) → Testimonios (Deseo) → Agendamiento (Acción) → FAQ (objeciones) → Footer (en `layout.tsx`).
- **Espacio del widget:** `BookingPlaceholder` (`#agendar`, `data-slot="booking-widget"`). Hasta la Fase 4 ofrece WhatsApp como agenda alternativa. Es un bloque visible de trabajo: retirar el texto «Aquí irá el widget» al construirlo.
- **Testimonios:** 3 reseñas **ficticias** marcadas `status: "example"` con comentarios `TODO_CLIENTE` en los datos y badge «Ejemplo» + nota visibles en la página. Sin calificaciones de estrellas (serían cifras inventadas). Al cargar reales, cambiar `status` a `"confirmed"`: el badge y la nota desaparecen solos.
- **FAQ:** acordeón accesible (`aria-expanded`, `aria-controls`, `region`, `inert` en paneles cerrados, ↑ ↓ Inicio Fin, una abierta a la vez) + JSON-LD `FAQPage` generado desde los datos. Las respuestas son propuesta; la de **medios de pago** no inventa medios (`status: "todo"`).
- **Footer y botón flotante** viven en `layout.tsx` (aparecen en todas las rutas). Botón flotante: solo ícono, 48 px, verde WhatsApp, sin texto, para no competir con el CTA violeta.
- **Contacto real cargado:** WhatsApp/teléfono 318 157 7351, Instagram @vetscan97 y Facebook facebook.com/vetscan (el Instagram anterior @vetscan.vet fue reemplazado por indicación del cliente). Correo, dirección y horario siguen `TODO_CLIENTE`.
- **Legales:** `/politica-de-privacidad` y `/terminos-y-condiciones` son páginas provisionales `noindex` que dicen «documento en preparación». No se redactó texto legal (lo debe validar el cliente; Ley 1581 de 2012).
- **Íconos:** `lucide-react`. Como v1 ya no trae íconos de marca, WhatsApp e Instagram son SVG propios en `components/ui/icon.tsx`.
- **Hero y navegación:** el hero sigue siendo el provisional. El CTA secundario apunta a `#como-funciona` (antes `#servicios`, que no existe). Pendiente de la parte A de la Fase 3: navbar, hero final, servicios (bento), cobertura.
- **Footer sin año** en el copyright: con Cache Components, `new Date()` en un componente de servidor rompe el prerender estático.

## D13 · Auditoría de calidad previa a la Fase 4
Alcance: Hero, Diferencial, Testimonios, Agendamiento (placeholder), FAQ, Footer y botón flotante. **Navbar y Servicios aún no existen (parte 3A)**, por lo que no se auditaron.
- **Corregido:** anillo de foco violeta sobre fondos oscuros daba 2.1:1 (mín. 3:1) → `.bg-contrast :focus-visible` usa `contrast-ink` (14.4:1).
- **Corregido:** cuadrículas de proceso y testimonios saltaban de 1 a 3 columnas en 768 px → ahora 1 / 2 / 3, con la 3.ª tarjeta a ancho completo en tablet (`md:max-lg:last:col-span-2`).
- **Corregido:** logo del hero (1024 px) se descargaba sin `sizes` → ahora `sizes` en hero y footer; se entrega a 160/96 px reales.
- **Corregido:** enlaces del footer subieron a ~37 px de alto (antes ~29 px); hero con `aria-labelledby`.
- **Medido y correcto:** 0 hex sueltos; contraste ≥ 4.5:1 en 19 pares texto/fondo; CLS = 0; sin desborde horizontal a 360/768/1280; CTA del hero a 324×56 px en 360; `alt` en todas las imágenes; íconos decorativos con `aria-hidden`; botón flotante con `aria-label`; jerarquía de títulos h1→h2→h3→h4 sin saltos; sin anclas rotas; enlaces externos con `rel="noopener"`.
- **Contenedor:** `max-w-page` = 76 rem (1216 px) + gutter, centrado. Se mantiene en lugar de `max-w-7xl` (80 rem) por legibilidad de líneas; es un token, se cambia en `theme.css`.
- **Pendiente para la parte 3A:** menú hamburguesa (foco atrapado, Esc, `aria-expanded`), enlace «Saltar al contenido» (WCAG 2.4.1) y `<header>`. Aún no hay Lighthouse ni prueba con lector de pantalla real.

## D14 · Fase 3 (parte A): navbar, hero final, servicios y cobertura
- **Orden AIDA final** (`src/app/page.tsx`): Hero → Servicios → ¿Por qué Vetscan? → Cobertura → Testimonios → Agendamiento (placeholder) → FAQ → Footer. Fondos alternados canvas/perla.
- **Navbar** (`sections/navbar.tsx` + `mobile-menu.tsx`): sticky con vidrio. Escritorio desde `lg` (1024 px); debajo, menú tipo *disclosure* con `aria-expanded`/`aria-controls`, etiqueta que alterna Abrir/Cerrar, Esc (devuelve el foco), clic fuera y salida con Tab para cerrar, panel `inert` cuando está cerrado. Enlaces `/#id` para funcionar también desde las páginas legales.
- **Un solo CTA primario por vista:** el CTA de la navbar es *secundario* (outline); el violeta queda para hero y secciones. Si se prefiere un CTA violeta persistente en la navbar, es un cambio de variante en `navbar.tsx` (y habría que quitar el del hero para respetar la regla).
- **Saltar al contenido** como primer enfocable (`skip-link`); cada `<main>` lleva `id="contenido"`.
- **Hero:** pieza visual firma = medallón con el logo + línea de pulso (ECG) animada (`ui/pulse-line.tsx`, respeta `prefers-reduced-motion`). **Cuando haya fotografía real, reemplazar el medallón** (mascota en casa / ecógrafo). Incluye la barra de confianza (de `trustItems`) bajo los CTA.
- **Servicios en bento:** el servicio `featured` es la celda grande oscura (2×2 en escritorio, ancho completo en tablet); el resto, celdas perla. Precio con `describePrice()`; los de ejemplo muestran «Precio de ejemplo» y la sección una nota. CTA por servicio → WhatsApp con mensaje prellenado del servicio.
- **Cobertura:** dos celdas (Bogotá / Sabana) con zonas como chips, CTA «Consultar mi zona» y nota de ejemplo mientras `status !== "confirmed"`.
- **Botón:** se quitó `whitespace-nowrap` y la altura fija (ahora `min-h`) para que las etiquetas largas envuelvan en móvil. **Regla:** para ocultar/mostrar un `Button` por breakpoint, envolverlo en un contenedor (`hidden sm:block`); un `hidden` directo pierde contra el `inline-flex` del botón.
- **Cuadrículas** con `grid-cols-1` explícito en móvil: evita que una columna implícita `auto` se ensanche por contenido sin saltos.
- Verificado a 360/768/1280 (y 1024 para la barra): sin desborde en `/`, `/politica-de-privacidad` y `/sistema-de-diseno`; 1→2→3 columnas; menú móvil operativo.

## D15 · Fase 4: motor de agendamiento (BookingWidget)
- **Archivos:** `src/components/BookingWidget.tsx` (orquestador) + `src/components/booking/*` (stepper, 4 pasos, campos, resumen) · `src/data/booking-config.ts` (parámetros y TODOS los textos) · `src/services/calendarService.ts` (capa de servicio) · `src/lib/{dates,coverage,booking-validation,calendar-links,analytics}.ts`. Integrado en `sections/booking.tsx` (`#agendar`, antes del FAQ).
- **Capa desacoplada:** el widget solo usa la interfaz `CalendarService` (`getAvailability`, `createBooking`, `rescheduleBooking`). Hoy la implementa `SimulatedCalendarService`. **Para conectar el sistema real:** crear una clase que implemente la interfaz (Google Calendar API, Cal.com o GoHighLevel) y cambiar la exportación `calendarService` al final del archivo; las pantallas no cambian. La llamada real debe hacerse desde una Route Handler/Server Action (nunca con credenciales en el cliente).
- **Modo demostración:** reemplazado en D16: ya no hay bandera en el cliente; el servidor decide según las variables de entorno.
- **Disponibilidad simulada:** horario de ejemplo 8:00–17:00, domingos cerrados, pasos de 30 min, **buffer de 40 min** antes y después de cada cita, anticipación mínima de 12 h, 14 días hacia adelante y «citas ocupadas» inventadas pero estables por fecha. Duraciones por servicio en `serviceDurations` (de ejemplo). Todo es `TODO_CLIENTE`.
- **Cobertura:** el texto de zona se compara sin tildes ni mayúsculas con `coverage.zones`. Una zona no reconocida **no bloquea**: se registra con `zoneConfirmed: false` para que el equipo la verifique, y se ofrece consultarla por WhatsApp.
- **Datos personales:** se agregó una casilla obligatoria de autorización de tratamiento de datos (Ley 1581 de 2012) enlazada a la política. Nada se guarda en el navegador (sin localStorage) y la analítica nunca recibe nombre, teléfono, correo ni dirección.
- **Fechas y Cache Components:** `new Date()` solo se usa dentro del servicio (efectos/manejadores), nunca en el render; las fechas viajan como `"YYYY-MM-DD"` / `"HH:mm"` en hora de Colombia (UTC−5 sin horario de verano).
- **Accesibilidad:** servicios como radios nativos (flechas), `aria-pressed` en días y horas, `aria-invalid`/`aria-describedby` en campos, foco al primer campo con error, foco al título al cambiar de paso, `role="alert"`/`status` en errores y carga, `aria-busy` al enviar, inputs de 16 px y alto táctil ≥ 48 px.
- **Calendario:** «Agregar a Google Calendar» usa la plantilla pública de Google (funciona sin API). La invitación `.ics` por correo requiere backend.
- **Reprogramar:** vuelve al paso 2 conservando los datos; conserva el código de cita.
- **Pendiente de la conexión real:** correo transaccional con `.ics`, recordatorios, política de cancelación, bloqueo real de franjas, antispam (BotID/captcha) y límite de intentos en el endpoint.

## D16 · Agendamiento real con Google Calendar (Cuenta de Servicio)
- **Archivos:** rutas `src/app/api/calendar/{availability,book,reschedule}/route.ts` · lógica de servidor `src/server/booking/*` (config, google-calendar, service, validate, rate-limit, simulated, http) · lógica pura `src/lib/availability.ts` (misma para Google y demostración) · cliente `src/services/calendarService.ts` (`ApiCalendarService`, llama a la API).
- **Variables:** `GOOGLE_CALENDAR_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY` (+ opcional `BOOKING_FORCE_SIMULATED`). Plantilla en `.env.example`; guía en `docs/google-calendar-setup.md`. **Cambiar de calendario = cambiar `GOOGLE_CALENDAR_ID`**, sin tocar código.
- **Sin dependencias nuevas de Google:** el JWT RS256 se firma con `node:crypto` y se llama a la API REST con `fetch` (alcance `calendar.events`). Token en caché hasta su expiración. Solo se añadió `server-only`.
- **Respaldo automático:** si falta cualquiera de las 3 variables (o la llave tiene formato inválido) el servidor responde `source: "simulated"`: datos de ejemplo, no llama a Google ni escribe nada, y la interfaz muestra el aviso de demostración. Las rutas son dinámicas (`ƒ`): **el build nunca llama a Google**, con o sin variables.
- **Un fallo real de Google NO cae a demostración en silencio:** responde 502 `unavailable` y la interfaz muestra el error (evita que alguien crea que reservó con datos falsos).
- **Disponibilidad:** horario base − eventos de `events.list` − buffer de 40 min antes y después − anticipación de 12 h. Eventos con hora ocupan su intervalo (los marcados «Libre» no); eventos de **todo el día bloquean el día completo** aunque Google los marque «Libre» (`allDayEventsBlock`); los cancelados no cuentan.
- **Reserva:** revalida la hora contra el calendario justo antes de `events.insert` (409 `slot_taken` → la interfaz pide elegir otra). Duración y cobertura se recalculan en el servidor. Se añadió el campo opcional **nombre de la mascota** (va en el título del evento).
- **Reprogramar:** `events.patch` solo sobre eventos con `extendedProperties.private.vetscanCode` igual al código de la cita (no se pueden editar eventos personales ni ajenos).
- **Seguridad:** validación estricta server-side, honeypot, verificación de `Origin`, límite en memoria (5 reservas/10 min y 60 consultas/min por IP), tope de 8 KB, errores genéricos y logs sin datos personales ni llave. Vercel BotID añadido en D18 (el límite en memoria es por instancia).
- **Limitación conocida:** una cuenta de servicio no puede invitar asistentes (requiere delegación de dominio), así que Google no envía correo/.ics al cliente. El correo queda en la descripción del evento. Enviar confirmaciones requiere un proveedor de correo (siguiente paso).
- **Pruebas:** batería de extremo a extremo contra un Google Calendar falso que verifica la firma RS256 (60 casos: disponibilidad, buffer, todo el día, «Libre», cancelados, insert, patch, 409, 403, validación, honeypot, origen, rate limit, fallo de Google y modo demostración). **No se ha probado contra Google real** (requiere las credenciales del usuario).

## D17 · Fase 5: calidad, SEO y rendimiento
**Interruptor de publicación:** `SITE_INDEXABLE` (variable de entorno, `src/lib/site.ts`). Mientras no valga exactamente `"true"`: meta `noindex, nofollow`, `robots.txt` con `Disallow: /` y `sitemap.xml` vacío. **Para publicar:** `SITE_INDEXABLE=true` en Vercel (Production) y redesplegar; después asignar el dominio. `/sistema-de-diseno` y las páginas legales provisionales siguen `noindex` por su cuenta y `/sistema-de-diseno` debe eliminarse antes de publicar.

**Lighthouse (móvil, build de producción, local):**
| Ruta | Rendimiento | Accesibilidad | Mejores prácticas | SEO |
|---|---|---|---|---|
| `/` (modo publicado) | 96 | 100 | 100 | **100** |
| `/` (modo no publicado) | 93–95 | 100 | 100 | 66 (solo por el `noindex` intencional) |
| `/politica-de-privacidad`, `/terminos-y-condiciones` | 98 | 100 | 100 | — |
| `/sistema-de-diseno` | 97 | 100 | 100 | — |
CLS = 0 en todas. LCP **observado** 353 ms (sin throttling); el LCP de 2.8–3.1 s es la simulación de móvil con 4G lenta y CPU 4× (el elemento es el titular, texto). La cadena crítica es solo el HTML.

**Cambios:**
- **Datos estructurados** `VeterinaryCare` (+ `FAQPage` del FAQ) con SOLO datos reales: nombre, URL, logo, teléfono, redes (`sameAs`) y zona declarada (Bogotá y Sabana de Bogotá). **No** incluye dirección, horarios, calificaciones ni precios (no hay datos reales). Las zonas de cobertura de ejemplo NO se publican en `areaServed`; solo las `confirmed`. Al recibir dirección y horarios, añadirlos en `components/structured-data.tsx`.
- `robots.ts`, `sitemap.ts` (solo la portada), `twitter:card`, `og:image:alt`.
- **Imágenes:** formatos AVIF/WebP y tamaños intermedios (`imageSizes` hasta 512) → el logo se sirve a 512 px (13 KB) en vez de 640 px. `priority` (deprecado en Next 16) reemplazado por `loading="eager"`. Favicon de 256 → 96 px (55 KB → 11 KB).
- **Probado y descartado:** `experimental.inlineCss` (sin mejora medible; es experimental). Fuentes con `display: optional` (la primera visita móvil se vería sin la tipografía de marca).
- **Seguridad de repo:** reglas en `.gitignore` contra JSON de credenciales (`*-credentials.json`, `service-account*.json`, `vetscan-calendar-*.json`). Verificado: ningún `.json` de credenciales en el proyecto ni en el historial de Git.
- **Contacto:** Instagram @vetscan97 (reemplaza a @vetscan.vet) y Facebook facebook.com/vetscan, en el footer y en `sameAs`.

**No realizado / pendiente de decisión:**
- **axe-core completo** (menú móvil y pasos del asistente): el intento de cargarlo desde un CDN en el navegador fue bloqueado por permisos y no se esquivó. Cubierto por Lighthouse (usa reglas de axe) y por las verificaciones manuales previas (teclado, ARIA, foco, contraste). Si se quiere, instalar `@axe-core/playwright` como devDependency y correrlo en local.
- **Vercel BotID** en `/api/calendar/book`: requiere paquete + configuración en Vercel; mal configurado puede bloquear clientes reales, por eso no se activó sin confirmación.
- **Correo de confirmación al cliente** (requiere elegir proveedor), **analítica real** (GA4/Meta Pixel: hoy `lib/analytics.ts` es un stub) y **imagen Open Graph definitiva** (hoy es el logo sobre fondo perla).

## D18 · Cierre de la demo (sin dominio, sin costo)
**Vercel BotID (modo básico) en `/api/calendar/book` y `/api/calendar/reschedule`.**
- Paquete `botid`; `withBotId()` en `next.config.ts`; protección en el cliente en `src/instrumentation-client.ts`; verificación en servidor en `src/server/booking/botid.ts`. Responde 403 si es bot (la interfaz muestra el error genérico con WhatsApp).
- **Costo:** el modo básico es el predeterminado. **NO activar «Deep Analysis»** en Vercel → Firewall → Configure (es la opción de pago); el código no lo usa.
- **Fail-open:** si `checkBotId()` lanza una excepción (configuración), se registra `[botid] verificación no disponible` y se continúa; validación, revalidación de la hora, rate limit, honeypot y origen siguen activos.
- **Interruptor de emergencia:** `BOTID_ENABLED=false` en Vercel (y redesplegar) apaga BotID sin cambiar código, por si bloqueara clientes reales.
- **Qué se verificó:** en local (`next dev` con `BOTID_DEV_BYPASS`): bot → 403, humano/sin simular → 400 de validación, GET de disponibilidad nunca bloqueado. En una *preview* de Vercel la librería llegó al servicio de verificación sin errores de configuración (el aviso «Possible misconfiguration» aparece solo para peticiones sin el token del navegador, como `curl`). Regresión de 60 pruebas del agendamiento: 60/60.
- **Validado en producción (2026-11-18):** (1) bot: `curl` sin token → 403 en `/book` y `/reschedule`, y `GET /availability` sigue abierto (200); (2) humano: una reserva real desde un navegador normal funcionó de punta a punta (BotID no bloqueó y el evento se escribió en Google Calendar). Los navegadores controlados por Playwright (headless o visible, `navigator.webdriver=true`) reciben 403: BotID detecta automatización, es lo esperado; no sirven para probar el camino humano. Si algún día un cliente real viera «No pudimos registrar tu cita», poner `BOTID_ENABLED=false` y redesplegar.

**Imagen Open Graph definitiva** (`src/app/opengraph-image.tsx`): generada en el build con Plus Jakarta Sans y el logo; independiente del dominio. Lee los archivos con `fs` dentro de una función `use cache` y **rutas literales** (con rutas variables Turbopack traza todo el proyecto). `fetch(new URL(..., import.meta.url))` NO funciona con archivos locales en Node. Los hex del archivo duplican los tokens (Satori no lee variables CSS) y están comentados con su token.

**Páginas de error con marca:** `not-found.tsx` (404) y `error.tsx`, ambas con salida por WhatsApp y `noindex`.

**`/sistema-de-diseno`:** responde 404 en producción salvo `SHOW_DESIGN_SYSTEM=true` (siempre visible en desarrollo). Ya no hay que eliminarla antes de publicar.

**Accesibilidad con axe-core 4.14 (Playwright + Chrome, fuera del repo):** 18 estados auditados (portada 375/1280, menú móvil abierto, los 4 pasos del asistente y el paso 3 con errores, páginas legales y 404) con reglas WCAG 2.0/2.1/2.2 A-AA + buenas prácticas. Encontró 2 problemas que Lighthouse no detecta, ya corregidos: (1) **`label-content-name-mismatch`** (WCAG 2.5.3): los botones de día tenían `aria-label` sin el texto visible → ahora el nombre accesible incluye el texto visible y la fecha completa va en un `sr-only`; (2) **`region`**: el botón flotante de WhatsApp quedaba fuera de landmarks → ahora está en un `<aside aria-label="Contacto rápido">`. Resultado final: **0 violaciones**. «Sin decidir» restantes: los números decorativos 1-2-3 (aria-hidden) y textos temporalmente tapados por el menú/botón flotante (axe no calcula el fondo); los colores de esos textos usan tokens ya verificados ≥ 4.5:1.

**Analítica: NO implementada a propósito.**
- GA4 y Meta Pixel necesitan un ID del cliente y, al usar cookies, un aviso/consentimiento (Ley 1581). Hacerlo sin el ID sería código muerto.
- Vercel Web Analytics (sin cookies, plan Hobby) no permite eventos personalizados en Hobby → no serviría para medir el embudo de agendamiento (`track()` actual: servicio → hora → envío → confirmación).
- Cuando el cliente tenga una propiedad GA4: darme el ID (`G-XXXXXXX`), conectar `lib/analytics.ts` y añadir banner de consentimiento.

## D19 · Fase 6 en pausa (demo lista para presentar al cliente)
- **Fecha:** 2026-11-19. Las fases 1–5 están completas y la demo está desplegada en Vercel (sin dominio, `noindex`).
- **Decisión:** la Fase 6 (publicación) se pausa hasta que el cliente apruebe la demo y realice el pago. No hay una Fase 7 planificada.
- **Estado de la demo:** contenido de ejemplo señalado como tal en la página (precios, cobertura, testimonios). Las reservas de la demo se escriben en un calendario de prueba, no en el del cliente. BotID y la escritura en Google Calendar validados en producción (D18).
- **Al retomar, en este orden:**
  1. Recoger los datos del cliente (checklist de `docs/descubrimiento.md`): precios, cobertura, reseñas, duraciones, horarios, medios de pago, correo, dirección, razón social/NIT, textos legales, fotos y logo vectorial.
  2. Reemplazar todo `status: "example"` / `TODO_CLIENTE` en `src/data/vetscan-data.ts` y completar los datos estructurados (dirección y horarios) en `components/structured-data.tsx`.
  3. Correo de confirmación al cliente: elegir proveedor y correo remitente (Google no envía invitaciones con cuenta de servicio, ver D16).
  4. Analítica: ID de GA4 del cliente, conectar `lib/analytics.ts` y añadir banner de consentimiento (ver D18).
  5. Calendario del cliente: cambiar `GOOGLE_CALENDAR_ID` y compartirlo con la cuenta de servicio.
  6. Dominio `vetscan.com.co` en Vercel, `SITE_INDEXABLE=true` en Production y redespliegue; verificar en Search Console y enviar el sitemap.

## D20 · Recorrido de huellas y huella de llegada
- **Fecha:** 2026-11-27. Mejora visual de la demo; no cambia el agendamiento ni la pausa de la Fase 6 (D19).
- **Archivos:** `components/paw-trail.tsx` (recorrido), `components/ui/paw-print.tsx` (pisadas de perro y gato), `components/ui/paw-emblem.tsx` (huella vectorizada) y `components/sections/arrival.tsx` (texto en `arrivalSection`).
- **Orden:** la sección de llegada va entre Testimonios y Agendamiento (puente Deseo → Acción).
- **Recorrido:** solo desde 80rem de ancho; baja por el margen lateral y cruza únicamente por el padding entre secciones. Debajo de ese ancho se muestran tres pisadas fijas sobre la huella. Con `prefers-reduced-motion` aparece completo y quieto. Sin dependencias nuevas.
- **Huella:** trazada a SVG desde `Huella.jpeg` (raíz del proyecto), dedos en `action` y almohadilla en `brand`.
- **Pendiente antes de publicar:** confirmar el origen y la licencia de `Huella.jpeg`; no consta que Vetscan tenga derechos sobre ese arte.
- **Revertir:** quitar `<PawTrail>` y `<Arrival />` de `app/page.tsx`.

## D21 · Marca «Vet [huella] Scan», borde eléctrico en CTA de agenda y filtro de servicios
- **Fecha:** 2026-11-27. Solo interfaz: API de calendario, conexión con Google y envío de reservas sin cambios.
- **Marca:** `ui/brand-wordmark.tsx` en la barra y en el hero. La huella se define una sola vez (`PawEmblemSprite` en el layout).
- **Componentes de terceros:** `ElectricBorder` y `JellyRadio` de React Bits en `components/vendor/` (MIT + Commons Clause: se pueden usar en el sitio, no revender los componentes). Dependencia nueva: `motion`.
- **Borde eléctrico** (`booking-cta-border.tsx`): hero, barra, menú móvil, cada servicio, «Continuar», «Confirmar» y «Agendar por WhatsApp». WebGL2 solo con el botón en pantalla; estático con `prefers-reduced-motion` o sin WebGL2. Colores en `tokens/brand-colors.ts`.
- **Filtro** (`service-filter.tsx`): Todos / Diagnóstico / Cuidado; grupos en `servicesSection.filters`. Las cinco tarjetas siguen en el HTML.
- **Excepción a D12/D14:** el borde en varios botones reparte la atención que antes tenía un solo CTA primario (pedido explícito). La animación es continua y no tiene control de pausa (revisar antes de publicar, WCAG 2.2.2).
- **Revertir:** quitar `<BookingCtaBorder>`, `<ServiceFilter>` y `<BrandWordmark>`.

## D22 · Comentarios en órbita (testimonios)
- **Fecha:** 2026-11-27. Solo interfaz; agendamiento sin cambios.
- **Archivo:** `components/testimonials-orbit.tsx`. Adapta el efecto de OrbitImages (React Bits) a tarjetas con texto: componente propio, sin dependencias.
- **Descartado:** una primera versión con ilustraciones en órbita; se pidió que giraran los comentarios.
- **Comportamiento:** cada comentario se detiene 6 s al frente (`HOLD_MS`); arrastre, clic, flechas, puntos y pausa. Con `prefers-reduced-motion` queda la cuadrícula.
- **Corrección:** el borde eléctrico de la barra desbordaba 36 px en 1024 px; la barra ahora recorta en horizontal.

## D23 · Órbita de ilustraciones en «¿Por qué Vetscan?»
- **Retirada el 2026-11-27 a pedido:** se borraron el componente y sus ilustraciones (siguen en el commit `3949e49`).
- **Fecha:** 2026-11-27. Solo interfaz; agendamiento sin cambios.
- **Archivos:** `components/vendor/OrbitImages.*` (React Bits, componente de Dominik Koch), `components/process-orbit.tsx` y `public/brand/orbit/*.svg`.
- **Ubicación:** franja propia entre los tres pasos y los beneficios clínicos. Los pasos siguen en cuadrícula.
- **Comportamiento:** decorativa (`aria-hidden`), se frena al pasar el cursor y queda quieta con `prefers-reduced-motion`. No tiene botón de pausa.
- **Pendiente:** el proyecto no tiene fotos reales; se cambian en `processSection.orbitImages`.

## D24 · Fondo de hilos detrás de los pasos
- **Fecha:** 2026-11-27. Solo interfaz; agendamiento sin cambios.
- **Archivos:** `components/vendor/WebThreads.{jsx,css}` (React Bits, variante JS) montado en `sections/process.tsx`; las props están en la constante `threads`.
- **Capas:** fondo en `z-0` con `pointer-events: none`; tarjetas y bloque de beneficios en `z-10`. Cubre los pasos y asoma a los lados del bloque; no llega al encabezado.
- El bloque «Beneficios clínicos de atender en casa» se retiró y se restauró el mismo día, antes de publicar.
- Con `prefers-reduced-motion` queda quieto; sin WebGL2 no se dibuja.
- Se probó `Ferrofluid` como reemplazo y se descartó: en modo claro casi no se percibía.

## D25 · Fotos en las tarjetas de servicios
- **Fecha:** 2026-11-27. Solo interfaz; agendamiento sin cambios.
- **Origen:** los tres PNG de la raíz. Copias optimizadas en `public/services/` (ecografía, consulta y vacunación); la ruta y el texto alternativo están en `services[].image`.
- **Ubicación:** a sangre en la parte superior, sin texto encima. Laboratorio y procedimientos no tienen foto.
- Se muestra «Imágenes ilustrativas». **Pendiente:** confirmar origen y derechos (parecen generadas) o reemplazar por fotos reales.

## D26 · Fotos en Laboratorio y Procedimientos básicos
- **Fecha:** 2026-11-30. Solo interfaz; agendamiento sin cambios. Completa D25: las cinco tarjetas tienen foto.
- Copias optimizadas en `public/services/` (1440 px de ancho, proporción original).
- En escritorio, la última tarjeta ocupa dos columnas y su foto usa 32:9 para igualar el alto de la vecina.
- **Pendiente:** confirmar origen y derechos de las imágenes (parecen generadas).

## D27 · Resplandor de borde en Preguntas frecuentes
- **Fecha:** 2026-11-30. Solo interfaz; agendamiento sin cambios.
- **Archivos:** `components/ui/BorderGlow.{tsx,css}`, usado en `sections/faq-accordion.tsx`. Componente propio (inspirado en BorderGlow de React Bits, sin copiar su código ni añadir dependencias).
- Colores de `tokens/brand-colors.ts`. Sigue al cursor cerca del borde; en táctil no se activa.
- **Revertir:** devolver la clase `bento overflow-hidden` al contenedor del acordeón.

## D28 · Borde tipo boceto en los enlaces de navegación
- **Fecha:** 2026-11-30. Solo interfaz; agendamiento sin cambios.
- Clase `.btn-sketch-wobble` en `app/globals.css`, con tokens de marca. Aplicada en `navbar.tsx` y `mobile-menu.tsx`.
- **Revertir:** devolver las clases anteriores de los enlaces y borrar la regla.

## D29 · Sombra en las tarjetas de servicios
- **Fecha:** 2026-11-30. Solo interfaz; agendamiento sin cambios.
- Tokens `--shadow-service` y `--shadow-service-hover` en `tokens/theme.css`; regla en `app/globals.css`. Al pasar el cursor la tarjeta sube 3 px (no con «reducir movimiento»).
- **Revertir:** borrar la regla y los dos tokens.

## D30 · Trama de píxeles en Cobertura
- **Fecha:** 2026-11-30. Solo interfaz; agendamiento sin cambios.
- **Archivos:** `components/ui/PixelCard.{tsx,css}`, usado en `sections/coverage.tsx`. Componente propio (inspirado en PixelCard de React Bits, sin copiar su código ni añadir dependencias).
- Colores de `tokens/brand-colors.ts`. Sin animación con «reducir movimiento» ni en táctil.
- **Revertir:** devolver `<article>` y `<div>` en `coverage.tsx`.

## D31 · Borde eléctrico en los botones de WhatsApp de FAQ y Cobertura
- **Fecha:** 2026-11-30. Solo interfaz; enlaces y agendamiento sin cambios.
- «Escríbenos por WhatsApp» y «Consultar mi zona» usan `BookingCtaBorder emphasis="secondary"`, igual que «Agendar por WhatsApp». Amplía la excepción anotada en D21.
- **Revertir:** quitar `<BookingCtaBorder>` en `faq.tsx` y `coverage.tsx`.

## D32 · Huella con perro y gato sin recorte
- **Fecha:** 2026-11-30. Solo interfaz; agendamiento sin cambios.
- El `<use>` de `ui/paw-emblem.tsx` no indicaba posición ni tamaño: el dibujo se desplazaba arriba y a la izquierda y se cortaba. Afectaba a la sección de llegada, el hero y la barra.

## D33 · Íconos destacados en «¿Por qué Vetscan?»
- **Fecha:** 2026-11-30. Solo interfaz; agendamiento sin cambios.
- Pasos: fondo violeta con ícono blanco. Beneficios: fondo blanco con ícono violeta y anillo. Crecen al pasar el cursor (no con «reducir movimiento»). Tokens `--shadow-icon*` en `tokens/theme.css`.
- **Revertir:** devolver las clases anteriores en `sections/process.tsx`.

## D34 · Sombra en el asistente de agendamiento
- **Fecha:** 2026-11-30. Solo interfaz; pasos, validaciones y envío sin cambios.
- Token `--shadow-booking` en `tokens/theme.css`, aplicado con `[data-booking-card]`.
- **Revertir:** borrar la regla, el token y el atributo en `BookingWidget.tsx`.

## D35 · Botón flotante de WhatsApp en violeta de marca
- **Fecha:** 2026-11-30. Solo color; posición y enlace sin cambios.
- Reemplaza el verde indicado en D5/D9 (pedido explícito). Violeta `action`, aro blanco y foco visible sobre claro y oscuro. Los demás enlaces a WhatsApp no cambian.
- **Revertir:** devolver `bg-whatsapp` y `hover:bg-whatsapp-hover` en `ui/whatsapp-float.tsx`.
- Sombra propia (`--shadow-fab` y `--shadow-fab-hover` en `tokens/theme.css`) para resaltarlo.

## D36 · Mensajes de WhatsApp orientados a agendar
- **Fecha:** 2026-11-30. Solo textos en `data/vetscan-data.ts` y `data/booking-config.ts`; lógica de agendamiento sin cambios.

## D37 · La conversión principal es el asistente (#agendar)
- **Fecha:** 2026-11-30. Reemplaza D36 y el uso de WhatsApp como CTA de agenda.
- Hero y «Agendar este servicio» van a `/#agendar`; las tarjetas preseleccionan el servicio (`lib/booking-events.ts`, `components/book-service-button.tsx`).
- WhatsApp queda para dudas y ayuda. La pantalla de confirmación no cambia.
- Se retiró `services[].whatsappMessage`. Pasos, validaciones, API y Google Calendar sin cambios.
- `components/booking-anchor-scroll.tsx`: los enlaces a `#agendar` desplazan aunque la dirección ya tenga ese ancla.

## D38 · Video de fondo en el hero
- **Fecha:** 2026-11-30. Solo interfaz; agendamiento sin cambios.
- `public/videos/veterinaria.mp4` (720×1280, 13 s, 3,3 MB, sin recomprimir: no había ffmpeg) y `components/hero-video.tsx`.
- Capa clara de marca sobre el video. Quieto con «reducir movimiento».
- **Pendiente:** confirmar derechos del video; versión horizontal para escritorio; control de pausa (WCAG 2.2.2).
- **Revertir:** quitar `<HeroVideo />` y devolver las clases de la sección en `hero.tsx`.
- **Ajuste (2026-11-30):** se retiró el medallón del logo con su línea de pulso (reemplaza la «pieza firma» del hero). En escritorio el video va en una columna a la derecha para no ampliarlo.
