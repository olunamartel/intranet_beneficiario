# Prototipo navegable · Intranet del Beneficiario

Simulador de la nueva intranet en **un solo archivo** (`app.html`). No recarga la página: navega como
una app nativa, con historial, transiciones y estado que se mantiene.

## Cómo verlo

Abre **`prototipo/app.html`** en el navegador (doble clic). Empieza en el login.

## Qué es navegable de verdad

| Flujo | Comportamiento |
|---|---|
| **Login con Keycloak** | Solo **usuario y contraseña** (simulado) → botón «Ingresar» → entra al dashboard |
| **Dashboard** | Accesos rápidos, KPIs, banner de encuesta, noticias deslizables, actividad reciente |
| **Wizards (anexos, solicitudes)** | Avanzan de paso en serio: el paso 1 captura los datos y los pasos siguientes muestran el resumen con lo que escribiste |
| **Firma** | Canvas real (mouse o dedo). Al confirmar, el documento queda **firmado** y el estado persiste |
| **Encuestas** | Una pregunta por pantalla, opciones con emojis/escala/estrellas, progreso, confetti al terminar |
| **Navegación** | Router con hash (`#/modulo/pantalla`), botón atrás real, menú lateral, barra inferior |
| **Modo teléfono** | Botón 📱 en la barra superior: el prototipo se muestra dentro de un celular (ideal para proyectar) |

## Estructura

```
prototipo/
├── app.html            ← SIMULADOR (punto de entrada)
├── css/ds.css          ← design system (Poppins, identidad PRONABEC, mobile-first)
├── js/data.js          ← generado: todas las pantallas y sus datos
├── js/render.js        ← componentes de pantalla
├── js/app.js           ← router, estado en memoria, interacciones
├── docs/
│   ├── menus.md                 ← inventario de menús
│   └── analisis-migracion.md    ← análisis de la migración
└── tools/
    ├── spec.js         ← FUENTE DE VERDAD de las pantallas y menús (editar aquí)
    ├── generate.js     ← genera js/data.js + docs/menus.md
    ├── menus.js        ← genera prototipo/docs/menus.md desde el spec
    └── smoke.js        ← pruebas de humo de los flujos (requiere puppeteer)
```

## Documentación de menús

`prototipo/docs/menus.md` lista **solo las opciones de los menús** del sistema: menú lateral,
barra inferior, barra superior, menú de usuario, columna de perfil (foto, Mi perfil, botones de
encuesta, accesos directos y contactos/redes), accesos rápidos del dashboard, panel de control y
el contenido de los menús índice (Documentos y Trámite). Se regenera desde el spec, así que
siempre coincide con el prototipo.

El **menú lateral replica el menú real del sistema legacy** (`_layout_home_menu.cshtml`):
**Inicio · Mi perfil · Mi crédito · Trámite · Documentos · Encuestas · Recursos · Escríbenos**.
Encuestas se mantiene como opción del menú (en el sistema real es un botón/banner).
Beneficios, Firma digital, Becas internacionales, Notificaciones y Correo institucional no son
ítems del menú: se alcanzan desde Documentos, la campana y los accesos directos de Mi perfil.
Las pantallas de administración (Publicar, Aprende +, visores) quedan en el módulo interno,
fuera del menú del becario.

## Documento de análisis de la migración

`prototipo/docs/analisis-migracion.md` contiene el análisis completo de la migración con
diagramas Mermaid: autenticación con Keycloak y realm `beneficiarios`, diseño de identidad
(design thinking → prototipos y arquitectura de la información), arquitectura Angular 22 +
microfrontends, fases, skills y workflow de migración, trámites (Beneficiario y Colaborador,
`db_sibec_tramites` en PostgreSQL, contextos delimitados, workflow y operación) y el backend de
monolito modular con consistencia eventual.

## Regenerar / probar

```bash
node prototipo/tools/generate.js   # regenera js/data.js + docs/menus.md
node prototipo/tools/smoke.js      # prueba login, wizards, firma, encuestas y todas las pantallas
```

Para cambiar una pantalla o un menú: edita `tools/spec.js` y ejecuta `generate.js`.

## Diseño

**Usuario:** jóvenes de 16 a 25 años, mayoritariamente desde el celular.

- Tipografía **Poppins**, tarjetas redondeadas, gradientes vibrantes
- Navegación inferior tipo app (móvil) y menú lateral + barra superior con buscador, campana y foto (escritorio)
- Formularios largos divididos en pasos con barra de progreso
- Tablas convertidas en tarjetas en pantallas pequeñas
- Estados de éxito, error y vacío visibles

**Colores** (de la identidad actual del portal):

| Uso | Color |
|---|---|
| Azul institucional | `#004A92` |
| Celeste | `#0A8CB3` / `#28AECE` |
| Naranja | `#F59D24` |
| Verde | `#2F9E44` |
| Magenta (encuestas) | `#E71D73` |

## Pantallas por módulo

| Módulo | Pantallas |
|---|---|
| Acceso y cuenta *(sin menú)* | 3 |
| Inicio | 8 |
| Mi perfil | 16 |
| Mi crédito | 15 |
| Documentos | 21 |
| Beneficios y subvenciones *(desde Documentos)* | 16 |
| Firma digital *(desde Documentos)* | 4 |
| Notificaciones *(campana)* | 6 |
| Correo institucional *(acceso directo)* | 1 |
| Becas internacionales *(desde Documentos)* | 12 |
| Encuestas | 10 |
| Trámite | 18 |
| Recursos | 6 |
| Escríbenos | 4 |
| Gestión interna *(roles internos)* | 8 |
| **Total** | **148** |

## Paso a Angular

- `css/ds.css` → variables de tema + `styles.scss`
- `render.js` (cada `case`) → componente Angular (`app-card`, `app-list`, `app-wizard`…)
- `app.js` (router + estado) → `RouterModule` + servicios con signals
- Los datos de ejemplo de cada pantalla indican la forma exacta del DTO que debe devolver la API
