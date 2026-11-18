# Conectar el agendamiento con Google Calendar

El asistente de agendamiento lee la disponibilidad y crea las citas en **un Google Calendar** usando una **Cuenta de Servicio** (no caduca y no requiere iniciar sesión). Todo se configura con **3 variables de entorno**: para pasar del calendario de pruebas al del cliente solo se cambian los valores, **sin tocar código**.

> Si las variables no están cargadas, el sitio funciona en **modo demostración** (no escribe en ningún calendario) y el build nunca se rompe.

---

## Parte A — Google Cloud Console (una sola vez)

1. Entra a <https://console.cloud.google.com> con tu cuenta de Google.
2. Arriba, en el selector de proyectos → **Proyecto nuevo** → nombre `Vetscan Agenda` → **Crear**. Asegúrate de que quede seleccionado.
3. Menú ☰ → **APIs y servicios** → **Biblioteca** → busca **Google Calendar API** → **Habilitar**.
4. Menú ☰ → **IAM y administración** → **Cuentas de servicio** → **Crear cuenta de servicio**.
   - Nombre: `vetscan-agenda` → **Crear y continuar**.
   - **No** asignes roles (el permiso se da desde Google Calendar) → **Continuar** → **Listo**.
5. En la lista, abre la cuenta creada y copia su **correo** (termina en `@vetscan-agenda.iam.gserviceaccount.com` o similar). Ese es `GOOGLE_SERVICE_ACCOUNT_EMAIL`.
6. Pestaña **Claves** → **Agregar clave** → **Crear clave nueva** → tipo **JSON** → **Crear**. Se descarga un archivo `.json`.
   - Si el botón está bloqueado: tu organización tiene la política `iam.disableServiceAccountKeyCreation`; usa una cuenta personal de Gmail o pide al administrador que la permita.
7. Abre el `.json` con el Bloc de notas. Necesitas dos campos:
   - `client_email` → será `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `private_key` → será `GOOGLE_PRIVATE_KEY` (empieza por `-----BEGIN PRIVATE KEY-----`)

> ⚠️ Esa llave es como una contraseña: **no la pegues en chats, issues ni commits**. Guarda el `.json` fuera del proyecto y, cuando termines, bórralo de Descargas.

## Parte B — Google Calendar (dar permiso a la cuenta de servicio)

Hazlo desde un computador (la app móvil no permite compartir).

1. Abre <https://calendar.google.com>.
2. **Recomendado para pruebas:** crea un calendario aparte para no mezclar. Barra izquierda → **Otros calendarios** (+) → **Crear calendario nuevo** → nombre `Vetscan Citas` → **Zona horaria: (GMT-05:00) Bogotá** → **Crear**.
   *(Si prefieres usar tu calendario principal, salta este paso: sus eventos personales bloquearán horas, y las citas aparecerán ahí.)*
3. En **Mis calendarios**, pasa el cursor sobre el calendario elegido → **⋮** → **Configuración y uso compartido**.
4. Sección **Compartir con determinadas personas o grupos** → **Agregar personas y grupos**.
   - Pega el **correo de la cuenta de servicio** (paso A.5).
   - Permisos: **Hacer cambios en eventos**.
   - **Enviar**.
5. Más abajo, sección **Integrar el calendario** → copia el **ID del calendario**:
   - Calendario principal: es tu correo (`tucorreo@gmail.com`).
   - Calendario nuevo: algo como `abc123...@group.calendar.google.com`.
   Ese es `GOOGLE_CALENDAR_ID`.

### Cómo bloquear horas o días
- **Hora ocupada:** crea un evento con hora en ese calendario (viaje, calamidad, cita personal). El sistema ya aplica el *buffer* de 40 min antes y después.
- **Día completo bloqueado:** crea un evento de **todo el día**. Bloquea ese día entero aunque Google lo marque como «Libre».
- Un evento con hora marcado como **Libre** (no «Ocupado») **no** bloquea.
- Domingos cerrados y horario 8:00–17:00 salen de `src/data/booking-config.ts`.

---

## Parte C — Variables en tu computador (`.env.local`)

Abre (o crea) `.env.local` en la raíz del proyecto y agrega:

```env
GOOGLE_CALENDAR_ID=tucorreo@gmail.com
GOOGLE_SERVICE_ACCOUNT_EMAIL=vetscan-agenda@tu-proyecto.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBg...\n-----END PRIVATE KEY-----\n"
```

- La llave va **entre comillas dobles y en una sola línea**, con los saltos de línea escritos como `\n` (tal como viene en el `.json`: copia el valor de `"private_key"` sin las comillas externas del JSON).
- `.env.local` ya está en `.gitignore`: nunca se sube. `.env.example` es la plantilla versionada.
- Reinicia el servidor (`npm run dev`).

**Probar:** abre <http://localhost:3000/api/calendar/availability?serviceId=consulta>.
- `"source":"google"` → conectado ✅
- `"source":"simulated"` → falta una variable o la llave está mal pegada (revisa la terminal: avisa si el formato es inválido).
- `{"error":"unavailable"}` → ver «Problemas frecuentes».

Luego agenda una cita desde la página y revisa que aparezca en tu calendario.

## Parte D — Variables en Vercel

1. <https://vercel.com> → tu proyecto **vetscan-landing** (equipo *Krishet69*) → **Settings** → **Environment Variables**.
2. Agrega las **3 variables** con los mismos nombres y valores. Marca los entornos **Production** y **Preview** (y Development si usarás `vercel dev`).
   - Para `GOOGLE_PRIVATE_KEY` puedes pegar el valor **con `\n`** (una línea) o con saltos de línea reales; ambos funcionan. Activa **Sensitive** para que no vuelva a mostrarse.
3. **Redeploy:** las variables solo aplican a despliegues **nuevos**. Deployments → el último → **⋯ → Redeploy**.
4. Prueba `https://TU-URL.vercel.app/api/calendar/availability?serviceId=consulta` → debe decir `"source":"google"`.

## Cambiar al calendario del cliente (sin tocar código)

1. El cliente crea/elige su calendario y lo **comparte con el mismo correo de la cuenta de servicio** (Parte B, pasos 3–4) con **Hacer cambios en eventos**.
2. Cambia **solo** `GOOGLE_CALENDAR_ID` (local y Vercel) por el ID de su calendario.
3. Redeploy. *(Opcional: crear otra cuenta de servicio para el cliente y cambiar también el correo y la llave.)*

---

## Qué hace el sistema

| Ruta | Método | Función |
|---|---|---|
| `/api/calendar/availability?serviceId=…` | GET | `events.list` → horas libres (horario base − eventos ocupados − buffer 40 min − anticipación 12 h) |
| `/api/calendar/book` | POST | Valida, **revalida que la hora siga libre** y hace `events.insert` |
| `/api/calendar/reschedule` | POST | `events.patch`, solo sobre eventos creados por la web (verifica el código de cita) |

**Evento creado:** título `Vetscan · {Servicio} · {Mascota o cliente}`; descripción con servicio, mascota, nombre, WhatsApp (con enlace `wa.me`), correo, dirección, zona (⚠ si está por verificar), notas de llegada y código `VS-XXXXXX`; ubicación = dirección; recordatorio emergente 60 min antes.

## Seguridad (qué hay y qué falta)

**Ya implementado:** validación estricta en el servidor (no se confía en el navegador), revalidación de la hora antes de escribir, límite de 5 reservas por IP cada 10 min y 60 consultas por minuto, campo trampa anti-bots, verificación de `Origin`, tope de 8 KB por petición, caracteres de control eliminados, errores genéricos (nunca se devuelven detalles de Google), y los logs del servidor no incluyen datos personales ni la llave.

**Pendiente recomendado antes de publicar:**
- **Vercel BotID** o el *rate limit* de Vercel Firewall: el límite actual es **en memoria por instancia** (frena abusos simples, no ataques distribuidos).
- Hay una ventana mínima de carrera entre dos reservas simultáneas de horas **distintas pero solapadas**; el caso de la misma hora sí se bloquea.
- **Correo/.ics al cliente:** una cuenta de servicio **no puede invitar asistentes** sin delegación de dominio (Workspace), así que Google **no** envía correos al cliente. El correo queda en la descripción para que el equipo lo contacte. Para enviar confirmaciones automáticas se necesita un proveedor de correo (p. ej. Resend) — siguiente paso.
- Rotar la llave si alguna vez se expone: IAM → cuenta de servicio → Claves → eliminar y crear otra.

## Problemas frecuentes

| Síntoma | Causa probable |
|---|---|
| `"source":"simulated"` con las variables cargadas | Llave mal pegada (falta `-----BEGIN…`, comillas, o `\n`); `BOOKING_FORCE_SIMULATED=true`; no se hizo redeploy en Vercel |
| `{"error":"unavailable"}` y en logs `Google API 404 notFound` | `GOOGLE_CALENDAR_ID` incorrecto o el calendario **no está compartido** con la cuenta de servicio |
| `Google API 403` | Falta habilitar **Google Calendar API** (A.3) o el permiso es «solo ver» (debe ser «Hacer cambios en eventos») |
| `Google API 400 invalid_grant` | Llave revocada/incorrecta, o correo de cuenta de servicio distinto al de la llave |
| La cita aparece una hora desplazada | La zona horaria del calendario no importa: el sistema envía `America/Bogota` explícita. Revisa que el evento no se haya editado a mano |
| Se ve «Zona por verificar» en el evento | La zona escrita no coincide con la lista de cobertura (que aún es de ejemplo) |

Los logs de Vercel: proyecto → **Logs** → filtra por `[calendar]`.
