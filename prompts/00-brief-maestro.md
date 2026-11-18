# Brief maestro — Vetscan

> Fuente: instrucción original del cliente/usuario (Fases 1 y 2). Si este brief y `landing-builder-frame` chocan en identidad, contenido o decisiones de producto, gana este brief (anotar en `docs/decisiones.md`).

Actúa como un desarrollador Frontend Senior experto en UI/UX y conversión (CRO), especializado en Next.js (App Router), TypeScript y Tailwind CSS. Estamos construyendo una landing page de alta conversión para **Vetscan** (vetscan.com.co), un servicio de medicina veterinaria y ecografía portátil a domicilio en Bogotá y la Sabana.

El logotipo ya se encuentra en la carpeta de activos del proyecto.

Ejecutar **Fase 1 (Descubrimiento y Estructura Base)** y **Fase 2 (Sistema de Diseño y Tokens)** bajo las siguientes directrices:

1. **Estructura de datos (`src/data/`):**
   - Crear `vetscan-data.ts` con la información de los servicios (Consulta, Ecografía Abdominal, Vacunación, Laboratorio, Procedimientos básicos), precios (o marca de ejemplo/TODO), zonas de cobertura (Bogotá y municipios de Sabana) y textos de propuesta de valor.
   - Ningún dato de servicios o cobertura debe ir hardcodeado en los componentes visuales.

2. **Sistema de diseño (`src/tokens/` o `tailwind.config.ts`):**
   - Diseño **light-mode impecable** (fondos blancos y perlas limpios, tipografía altamente legible, color de acento profesional que genere confianza médica, con detalles de llamada a la acción llamativos).
   - Tokens limpios para espaciados, tipografías y sombras sutiles (bento grid style).

3. **Arquitectura inicial:**
   - Estructura limpia de carpetas en Next.js App Router.
   - Verificar que el entorno compile sin errores antes de pasar a la siguiente fase.

Entregable: presentar la estructura creada y confirmar que el proyecto está listo para construir la biblioteca de secciones (Fase 3).
