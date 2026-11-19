# Fase 1 — Descubrimiento · Vetscan

## Negocio
- **Nombre comercial:** Vetscan (tal como aparece en el logo: «VETSCAN — Medicina veterinaria a domicilio»).
- **Dominio:** vetscan.com.co
- **Servicio:** medicina veterinaria y ecografía portátil **a domicilio** en Bogotá y la Sabana.
- **Público objetivo:** tutores de perros y gatos en Bogotá y municipios de la Sabana que quieren evitar el estrés/traslado a una clínica.
- **Propuesta de valor (1 frase):** *Ecografía y cuidado veterinario en la comodidad de tu casa.*
- **Conversión principal:** agendar visita por WhatsApp.

## Activos
| Archivo | Estado | Uso |
|---|---|---|
| `assets/logos-originales/Logo Vets Can.jpeg` | Limpio, fondo blanco, círculo completo | **Fuente oficial** del logo |
| `assets/logos-originales/Logo 1.png` | Collage con dos versiones y artefactos de transparencia | Descartado |
| `assets/logos-originales/Logo 2.png` | Render con degradados rotos / manchas | Descartado |

Derivados generados (en `public/brand/` y `src/app/`): `vetscan-logo.png` (1024, recorte circular transparente), `vetscan-logo-512.png`, `icon.png`, `apple-icon.png`, `opengraph-image.png` (provisional).

**Colores medidos del logo:** azul marino ≈ `#032C7C`, violeta ≈ `#6C33B8`, gris del subtítulo ≈ `#918F9A`.

## Observaciones críticas
1. **El logo es violeta + azul marino, no teal.** El brief sugería «azul marino/teal»; como la marca manda, la paleta se deriva del logo. El teal se conserva con función de *confianza/ahorro* (ver `decisiones.md`).
2. **Nombre de archivo inconsistente:** el logo bueno se llama «Logo Vets Can» pero dice VETSCAN. Confirmar que no hay otra marca («Vets Can») involucrada.
3. **El logo solo existe en JPEG/PNG raster.** Se pide un SVG o PNG transparente original; el recorte circular generado es provisional y el borde del anillo se ve ligeramente suave a tamaños grandes.
4. **No hay fotos ni video** del servicio/equipo. El hero de la Fase 3 necesita fotografía real (ecógrafo, mascota en casa, veterinario).
5. **Horarios, correo, dirección y razón social no entregados** (WhatsApp/teléfono e Instagram ya se entregaron en la Fase 3).
6. **Precios y cobertura son de ejemplo.** No publicar hasta confirmar.
7. **Sin prueba social real** (reseñas, casos, años de experiencia, registro profesional). La barra de confianza solo usa hechos derivados del servicio.

## Datos que faltan del cliente (`TODO_CLIENTE`)
- [ ] Razón social, NIT
- [x] WhatsApp/teléfono 318 157 7351, Instagram @vetscan97 y Facebook /vetscan (entregados)
- [ ] Correo de contacto
- [ ] Dirección (¿hay sede o solo domicilio?) y horarios de atención
- [ ] Precios reales de los 5 servicios (+ recargos por desplazamiento)
- [ ] Localidades de Bogotá y municipios de la Sabana realmente cubiertos
- [ ] Duración de cada servicio
- [ ] Medios de pago aceptados
- [ ] Qué incluye exactamente cada servicio (validación clínica de los textos propuestos)
- [ ] Qué incluye el servicio de laboratorio (¿laboratorio aliado? ¿tiempos de resultado?)
- [ ] Tarjeta/registro profesional del médico veterinario (para mostrar como sello de confianza)
- [ ] Reseñas o testimonios reales (con permiso) — hoy hay 3 de ejemplo
- [ ] Validar respuestas del FAQ: preparación de ecografía (ayuno/vejiga), tiempos de visita, política de cancelación
- [ ] Medios de pago aceptados en el domicilio (el FAQ hoy no los menciona)
- [ ] Textos legales: política de tratamiento de datos y términos y condiciones
- [ ] Agenda: horario real de atención, duración por servicio, tiempo de desplazamiento entre visitas, anticipación mínima y política de cancelación/reprogramación
- [x] Sistema de agenda: Google Calendar (cuenta de servicio) — falta cargar credenciales y el calendario del cliente
- [ ] Correo remitente y proveedor para confirmaciones/.ics al cliente (Google no las envía con cuenta de servicio)
- [ ] Dirección y horarios de atención (para completar los datos estructurados de Google)
- [ ] Fotografías y/o video (el hero usa hoy un medallón con el logo; ideal: mascota en casa + ecógrafo)

## Fuera de alcance en esta etapa
- Carrito, checkout y pagos (el servicio se agenda por WhatsApp).
- Intro animada con scroll (Three.js/GSAP): el brief no la pide.
- Backend, base de datos, panel de agenda.
- Mapa interactivo (la cobertura es por zonas, no por sede).

## Plan por fases
1. **Fase 1–2 (esta):** estructura, datos, tokens. ✅
2. **Fase 3:** biblioteca de secciones (topbar, navbar, hero, confianza, servicios en bento, cobertura, cómo funciona, FAQ, footer, botón flotante WhatsApp).
3. **Fase 4:** conversión (formulario/CTA de agenda, eventos de analítica stub, mensajes WhatsApp por servicio).
4. **Fase 5:** control de calidad (Lighthouse, a11y, SEO/schema `VeterinaryCare`, pruebas a 360/768/1280).
5. **Fase 6:** despliegue y dominio.
