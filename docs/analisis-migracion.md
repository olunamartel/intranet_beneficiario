# Análisis para la implementación de la migración · Intranet del Beneficiario

> **Sistema:** INTRANET BENEFICIARIO (`INT_BECARIO`) · PRONABEC
> **Documento:** análisis de diseño e implementación de la migración gradual (patrón Strangler) hacia **Angular 22 + .NET 8 + Keycloak**, manteniendo las bases de datos y stored procedures legacy operativos durante la transición.
> **Artefactos relacionados:** prototipo navegable (`prototipo/app.html`), inventario de menús (`prototipo/docs/menus.md`), fuente de verdad del prototipo (`prototipo/tools/spec.js`).

---

## 1. Resumen ejecutivo y alcance

La Intranet del Beneficiario es un portal ASP.NET MVC 5 (.NET Framework 4.8) con más de 40 controladores, sesiones de servidor (`Session[...]`), vistas Razor + jQuery + Bootstrap 3 y acceso a cuatro bases SQL Server (`db_pronabec`, `db_pronabec_siged`, `db_encuesta_pronabec`, `db_siagece`) mediante EF6 y stored procedures. El objetivo es reemplazarlo de forma **incremental** por:

- **Frontend:** Angular 22 con arquitectura de **microfrontends** (shell + microfrontends por dominio).
- **Identidad:** **Keycloak** con un nuevo realm **`beneficiarios`**; el acceso será **solo con usuario y contraseña** (sin proveedores sociales).
- **Backend:** **.NET 8 Web API** estructurado como **monolito modular** por contextos delimitados, con **consistencia eventual** mediante eventos de dominio y patrón outbox.
- **Trámites:** dominio propio con su base **`db_sibec_tramites` (PostgreSQL)**, workflow de estados y doble operación: **Beneficiario** (portal) y **Colaborador** (backoffice OCRI / OAGD / TRABAJADOR).
- **Diseño:** proceso de **design thinking** validado con el prototipo navegable (148 pantallas, mobile-first, usuarios de 16 a 25 años) y una **reorganización de la arquitectura de la información** alineada 1:1 con el menú real del sistema.

### Alcance de la migración

| Dentro del alcance | Fuera del alcance (se mantiene legacy) |
|---|---|
| Portal del beneficiario (todas las pantallas del prototipo) | Procesos administrativos de otros sistemas (SIGEDO, SIAGECE como sistemas externos) |
| Backoffice de trámites para Colaborador | Reescritura de la base `db_pronabec` (se mantiene y se accede por API/SP) |
| Autenticación y autorización (Keycloak) | Reentrenamiento de modelos de datos históricos sin impacto funcional |
| Workflow de trámites y su base PostgreSQL | Integraciones externas RENIEC, SIGEDO, SIAGECE, AWS SES (se consumen vía adaptadores) |
| Integración por capas con SPs legacy durante la transición | Apagado del legacy (se realiza al finalizar todas las fases) |

---

## 2. Contexto y estado actual

### 2.1 Arquitectura legacy

- **N-tier:** `INT_BECARIO` (MVC) → `INT_BECARIO.BUSINESS` (APP) → `INT_BECARIO.DA` (DA) → EF6 / SQL Server.
- **Sin inyección de dependencias real:** controladores instancian `new FirmaAPP()`, `new FirmaDA()`; solo `ISeguridadAPP` usa Unity.
- **Autorización por roles en cookie OWIN:** `[Authorize(Roles = "ACTIVO,EGRESADO,TRABAJADOR")]`, más roles internos OCRI / OAGD.
- **Estado de sesión en servidor:** `Session["Id_Usuario__"]`, `Session["NombreCompleto"]`, tipo de beca, estado, producto, banderas como `MostrarOpcionActividad`, que condicionan el menú y los accesos directos.
- **Menús condicionales en Razor:** `_layout_home_menu.cshtml` (menú lateral) y `_layout_home_perfil_menu.cshtml` (columna de perfil con accesos directos, contactos y redes).
- **Integraciones:** RENIEC (SOAP), SIGEDO, SIAGECE, AWS SES; PDF con iTextSharp/Aspose; SignalR para notificaciones.
- **Tipos de beca:** NACIONAL, CREDITO, INTERNACIONAL. **Productos:** TALENTO, CONTINUIDAD, C18. **Estados:** ACTIVO, EGRESADO, OBSERVADO, INACTIVO, SUSPENDIDO.

### 2.2 Problemas a resolver

1. Acoplamiento fuerte entre vistas, sesión de servidor y reglas de negocio en controladores y SPs.
2. UI obsoleta para usuarios de 16–25 años, no mobile-first, con formularios largos en una sola página.
3. Autenticación y autorización embebidas en la app MVC (sin estándar OIDC, sin federación, sin gestión central de identidades).
4. Procesos de trámites con estado disperso entre tablas, SPs y vistas.
5. Dificultad para desplegar cambios sin afectar todo el portal.

---

## 3. Autenticación

### 3.1 Keycloak como IAM central

Keycloak asume la autenticación y la emisión de tokens (OpenID Connect / OAuth2). La aplicación Angular usa el flujo **Authorization Code + PKCE** (cliente público SPA); el backend .NET 8 valida el access token (JWT) contra las claves públicas del realm y aplica autorización por roles y claims.

```mermaid
flowchart LR
    subgraph Beneficiario
      SPA["Angular 22 SPA"]
    end
    subgraph IAM["Keycloak"]
      R1["Realm colaboradores (existente)"]
      R2["Realm beneficiarios (nuevo)"]
    end
    subgraph Backend[".NET 8 Web API"]
      GW["API Gateway / YARP"]
      AUTH["Validación JWT"]
      MOD["Módulos de dominio"]
    end
    subgraph Legacy["Legacy INT_BECARIO"]
      MVC["ASP.NET MVC 5 (OWIN)"]
      SQL[("SQL Server db_pronabec")]
    end
    SPA -->|"OIDC Authorization Code + PKCE"| R2
    R2 -->|"access token JWT"| SPA
    SPA -->|"Bearer token"| GW --> AUTH --> MOD
    AUTH -.->|"JWKS / userinfo"| R2
    R1 -.->|"colaboradores / backoffice"| SPA
    MOD --> SQL
    GW -.->|"Strangler: rutas no migradas"| MVC
    MVC --> SQL
```

### 3.2 Nuevo realm `beneficiarios`

| Aspecto | Decisión |
|---|---|
| Nombre del realm | `beneficiarios` |
| Clientes | `intranet-beneficiario-spa` (público, PKCE) · `intranet-beneficiario-api` (bearer-only) |
| Método de acceso | **Solo usuario y contraseña** en el formulario de Keycloak (sin Google ni otros IdP sociales) |
| Username | **DNI** del beneficiario (normalizado, 8 dígitos) |
| Atributos de usuario | `dni`, `tipoBeca`, `producto`, `estadoBecario`, `codigoBeca`, `correoInstitucional`, `mostrarOpcionActividad` |
| Roles de realm | `BENEFICIARIO`, `COLABORADOR_OCRI`, `COLABORADOR_OAGD`, `TRABAJADOR` |
| Roles de cliente API | `api.lectura`, `api.tramites`, `api.documentos`, `api.admin` |
| Políticas | Contraseña (longitud mínima, historia), bloqueo por intentos, sesión única, expiración de tokens (access 5 min, refresh 30 min), verificación de correo opcional |
| Tema | Login theme con identidad PRONABEC (azul `#004A92`, naranja `#F59D24`, Poppins) |
| Recuperación | Flujo "¿Olvidaste tu contraseña?" de Keycloak (correo con enlace) → equivalente a `#/account/login-restore` |
| Federación de usuarios | **LDAP/AD solo para colaboradores** (realm existente); beneficiarios gestionados en el realm `beneficiarios` |

### 3.3 Migración de beneficiarios al nuevo realm `beneficiarios`

Estrategia por lotes, con doble escritura temporal y corte controlado:

```mermaid
flowchart TD
    A["Origen: db_pronabec (tablas de usuario y beneficiario)"] --> B["Extracción y perfilado (DNI, correo, estado, tipo de beca)"]
    B --> C["Normalización y reglas de calidad (DNI válido, correo único)"]
    C --> D["Generación de usuarios en realm beneficiarios (Admin REST API / import JSON)"]
    D --> E["Credenciales temporales + correo de activación (AWS SES)"]
    E --> F{"Primer acceso"}
    F -->|"usuario + clave temporal"| G["Keycloak exige cambio de contraseña"]
    G --> H["Usuario habilitado y claims sincronizados"]
    C --> I["Registro de discrepancias (duplicados, sin correo, inactivos)"]
    I --> J["Revisión manual OCRI"]
    H --> K["Sincronización periódica de atributos (estado, tipo de beca, producto) desde db_pronabec"]
```

- **Lotes:** activos primero (ACTIVO), luego EGRESADO, OBSERVADO, SUSPENDIDO e INACTIVO (estos últimos con acceso restringido o deshabilitado según regla).
- **Identificador estable:** el `Id_Usuario` legacy se conserva como atributo `legacyId` para trazabilidad y conciliación.
- **Sincronización de atributos:** job programado (o evento desde el backend) que actualiza claims cuando cambia el estado de beca, tipo de beca, producto o banderas de menú.
- **Rollback:** mientras conviva el legacy, el realm puede deshabilitar el acceso nuevo y el portal legacy sigue operando con OWIN.

### 3.4 Diseño de identidad (claims y autorización)

Los `Session[...]` del legacy se sustituyen por **claims del token** y un endpoint `/api/v1/me` que devuelve el perfil completo y las banderas de navegación.

| Sesión legacy | Claim / endpoint nuevo | Uso |
|---|---|---|
| `Session["Id_Usuario__"]` | `sub` + `legacyId` | Identidad técnica |
| `Session["NombreCompleto"]` | `name` | Saludo, cabecera, columna de perfil |
| Tipo de beca | `tipoBeca` (NACIONAL/CREDITO/INTERNACIONAL) | Menú condicional ("Mis subvenciones" solo si no es CREDITO) |
| Estado del becario | `estadoBecario` | Autorización `BENEFICIARIO` activo / vistas restringidas |
| Producto | `producto` (TALENTO/CONTINUIDAD/C18) | Reglas de negocio y trámites |
| `MostrarOpcionActividad` | `flags.mostrarOpcionActividad` | Acceso directo condicional "Mis actividades" |
| Rol interno | `realm_access.roles` | Backoffice Colaborador (OCRI/OAGD/TRABAJADOR) |

```mermaid
sequenceDiagram
    autonumber
    actor B as Beneficiario
    participant SPA as Angular 22 (shell)
    participant KC as Keycloak realm beneficiarios
    participant API as .NET 8 Web API
    B->>SPA: Abre la intranet
    SPA->>KC: Authorization Code + PKCE
    KC-->>B: Formulario usuario y contraseña
    B->>KC: DNI + contraseña
    KC-->>SPA: Authorization code
    SPA->>KC: Canjea code por tokens
    KC-->>SPA: access_token + refresh_token + id_token
    SPA->>API: GET /api/v1/me (Bearer)
    API->>API: Valida firma, issuer, audience, expiración
    API-->>SPA: Perfil, claims y banderas de menú
    SPA->>SPA: Construye menú condicional (claims)
    SPA->>API: GET /api/v1/tramites (Bearer)
    API-->>SPA: Datos del dominio
    Note over SPA,KC: Refresh silencioso antes de expirar
```

### 3.5 Coexistencia con el legacy (transición)

- **Strangler de autenticación:** durante la transición, el gateway enruta las rutas no migradas al MVC legacy. El usuario autenticado en Keycloak obtiene una sesión legacy mediante un endpoint de intercambio firmado (token de un solo uso) o se mantiene login legacy hasta que la ruta migre.
- **Cierre de sesión:** revoca tokens en Keycloak (logout global) y limpia sesión legacy si existe.
- **Auditoría:** eventos de login, logout, cambio de contraseña y accesos denegados en logs de Keycloak + auditoría de la API.

---

## 4. Diseño de identidad (experiencia)

### 4.1 Design thinking → prototipos

El proceso se estructuró en las cinco etapas del design thinking, con el prototipo navegable como artefacto central de validación:

| Etapa | Actividad | Artefacto / resultado |
|---|---|---|
| **Empatizar** | Entrevistas y observación con beneficiarios de 16 a 25 años; revisión de analítica del portal legacy y tickets de mesa de ayuda | Mapa de empatía, jornadas y puntos de dolor (formularios largos, navegación confusa, uso mayoritario desde celular) |
| **Definir** | Priorización de problemas; definición de principios de diseño | Reto: "que un becario resuelva su trámite desde el celular en pocos pasos y sin perderse" |
| **Idear** | Talleres de ideas de navegación, arquitectura de información y componentes | Bocetos, flujos de tareas, propuesta de menú 1:1 con el sistema real |
| **Prototipar** | Construcción del prototipo navegable en un solo archivo (SPA simulada) | `prototipo/app.html`: **148 pantallas**, 15 módulos, router hash, estado en memoria, wizards, firma canvas, encuestas, modo teléfono |
| **Probar** | Pruebas de usabilidad y validación con usuarios y con el equipo funcional; ajuste de menús y textos | Decisiones registradas: menú real 1:1, login con Keycloak, accesos directos fieles a la imagen del sistema, contactos al pie del menú |

**Principios de diseño resultantes:**

- **Mobile-first** con navegación inferior tipo app y menú lateral en escritorio.
- **Un objetivo por pantalla**, formularios largos en pasos con barra de progreso.
- **Lenguaje cercano** para jóvenes de 16 a 25 años; estados de éxito, error y vacío siempre visibles.
- **Identidad PRONABEC** (azul `#004A92`, celeste `#0A8CB3`, naranja `#F59D24`, Poppins, tarjetas redondeadas).
- **Fidelidad al sistema real:** el menú y los accesos directos replican 1:1 el sistema legacy, sin inventar opciones.

**El prototipo como especificación viva:** `prototipo/tools/spec.js` es la fuente de verdad de pantallas, menús y datos de ejemplo; `generate.js` produce `js/data.js` y `docs/menus.md`; `smoke.js` valida los flujos interactivos. Cada pantalla del prototipo define implícitamente el DTO que debe devolver la API y el componente Angular que la implementa.

### 4.2 Reorganización de la información — arquitectura de la información

Se reorganizó la información del portal legacy en una estructura de navegación coherente con el menú real del sistema:

```mermaid
flowchart TD
    H["Inicio (dashboard)"] --> P["Mi perfil"]
    H --> C["Mi crédito"]
    H --> T["Trámite"]
    H --> D["Documentos"]
    H --> E["Encuestas"]
    H --> R["Recursos"]
    H --> W["Escríbenos"]

    P --> P1["Datos personales y de contacto"]
    P --> P2["Accesos directos (9 opciones reales)"]
    P --> P3["Clave de firma electrónica"]
    C --> C1["Estado de cuenta · Cronograma"]
    C --> C2["Renovación · Suspensión"]
    T --> T1["Anexos y solicitudes"]
    T --> T2["Mis trámites (seguimiento)"]
    D --> D1["Obligatorios · Opcionales"]
    D --> D2["Historial · Becas internacionales"]
    E --> E1["Encuestas activas · Historial"]
    R --> R1["Guías y contenidos"]
    W --> W1["Mensaje al asesor · Consultas"]

    subgraph Fuera["Fuera del menú lateral (accesos contextuales)"]
      F1["Beneficios y subvenciones (desde Documentos)"]
      F2["Firma digital (desde Documentos)"]
      F3["Notificaciones (campana)"]
      F4["Correo institucional (acceso directo)"]
      F5["Gestión interna (roles OCRI/OAGD/TRABAJADOR)"]
    end
```

**Decisiones de arquitectura de la información:**

- Menú lateral con 8 opciones en el orden real: **Inicio · Mi perfil · Mi crédito · Trámite · Documentos · Encuestas · Recursos · Escríbenos**.
- **Columna de perfil** fiel al sistema real: foto + nombre, botón **Mi perfil**, botones condicionales de encuesta, **accesos directos** (Mis subvenciones · Mis actividades *condicional* · Mensaje a tu asesor de bienestar · Datos de mis asesores · Consulta clave de firma electrónica · Recuperar clave de correo · ¿Qué es el Compromiso de Servicio al Perú? · Norma que regula las disposiciones para el beneficiario · Mesa de Partes Digital) y **contactos y redes** (Central telefónica (01) 612-8230 · Línea gratuita 0800-00018 · Facebook, X, Instagram, LinkedIn, YouTube).
- **Menús índice** dentro de Documentos (Obligatorios, Opcionales, Historial, Becas internacionales) y Trámite (5 trámites principales).
- **Inventario completo** en `prototipo/docs/menus.md`, generado desde el spec.

### 4.3 Del prototipo a componentes

| Prototipo | Angular 22 |
|---|---|
| `css/ds.css` (tokens, componentes) | Tema + `styles.scss` + librería de componentes del design system |
| `render.js` (cada `kind`: list, form, wizard, dashboard, firma, encuesta…) | Componentes standalone (`app-list`, `app-form`, `app-wizard`, `app-dashboard`, `app-signature`, `app-survey`) |
| `app.js` (router hash, estado en memoria, interacciones) | `Router` con lazy loading, servicios con signals, guards de autenticación y autorización |
| Datos de ejemplo del spec | Contratos OpenAPI y DTOs reales de la API |
| `spec.js` (fuente de verdad) | Especificación de pantallas y rutas del shell / microfrontends |

---

## 5. Arquitectura de la aplicación

### 5.1 Vista de contexto (C4 · nivel 1)

```mermaid
flowchart TB
    B["Beneficiario (16-25 años, móvil)"]
    C["Colaborador OCRI / OAGD / TRABAJADOR"]
    S["Intranet del Beneficiario (Angular 22 + .NET 8)"]
    KC["Keycloak (realm beneficiarios / colaboradores)"]
    RENIEC["RENIEC (validación de identidad)"]
    SIGEDO["SIGEDO (gestión documental)"]
    SIAGECE["SIAGECE (sistema administrativo)"]
    SES["AWS SES (correo)"]
    LEG["INT_BECARIO legacy (ASP.NET MVC 5)"]

    B -->|"HTTPS / navegador"| S
    C -->|"HTTPS / backoffice"| S
    S -->|"OIDC"| KC
    S -->|"SOAP / HTTPS"| RENIEC
    S -->|"HTTPS"| SIGEDO
    S -->|"HTTPS"| SIAGECE
    S -->|"SMTP / API"| SES
    S -.->|"Strangler durante transición"| LEG
```

### 5.2 Vista de contenedores (C4 · nivel 2)

```mermaid
flowchart LR
    subgraph Cliente["Cliente (navegador)"]
      SHELL["Shell Angular 22"]
      MF1["MF Perfil"]
      MF2["MF Crédito"]
      MF3["MF Trámites"]
      MF4["MF Documentos"]
      MF5["MF Encuestas y Recursos"]
      MF6["MF Backoffice Colaborador"]
      SHELL --> MF1 & MF2 & MF3 & MF4 & MF5 & MF6
    end
    subgraph IAM["Keycloak"]
      KCR["Realm beneficiarios"]
      KCC["Realm colaboradores"]
    end
    subgraph API[".NET 8 · Monolito modular"]
      GW["API Gateway / YARP (Strangler)"]
      M1["Módulo Identidad y Perfil"]
      M2["Módulo Crédito"]
      M3["Módulo Trámites (Workflow)"]
      M4["Módulo Documentos y Firma"]
      M5["Módulo Notificaciones"]
      M6["Módulo Encuestas"]
      M7["Módulo Contenidos y Recursos"]
      BUS["Bus de eventos interno + Outbox"]
      GW --> M1 & M2 & M3 & M4 & M5 & M6 & M7
      M3 --> BUS
      M4 --> BUS
      M2 --> BUS
      M5 --> BUS
    end
    subgraph Datos["Bases de datos"]
      SQL[("SQL Server · db_pronabec, db_pronabec_siged, db_encuesta_pronabec, db_siagece")]
      PG[("PostgreSQL · db_sibec_tramites")]
    end
    subgraph Legacy["Legacy MVC 5"]
      MVC["INT_BECARIO (OWIN, Razor, SPs)"]
    end
    SHELL -->|"OIDC"| KCR
    SHELL -->|"OIDC"| KCC
    SHELL -->|"REST / JSON"| GW
    GW -.->|"rutas no migradas"| MVC
    M1 & M2 & M4 & M5 & M6 & M7 --> SQL
    M3 --> PG
    M3 -->|"consulta datos maestros"| SQL
    MVC --> SQL
```

### 5.3 Angular 22

| Decisión | Detalle |
|---|---|
| Versión | **Angular 22** (última estable) con **standalone components**, **signals**, `@if/@for`, `inject()` |
| Estado | Signals + servicios por dominio; sin NgRx salvo estado complejo del workflow |
| Enrutado | Router con lazy loading por microfrontend; shell como host de rutas |
| Estilos | Design system propio derivado de `ds.css` (tokens CSS, Poppins, mobile-first) |
| Formularios | Reactive Forms con validación tipada; wizards reutilizables |
| HTTP | `HttpClient` con interceptores: bearer token, refresh, errores, correlación |
| Accesibilidad | Contraste AA, foco visible, etiquetas, navegación por teclado |
| Rendimiento | Presupuestos de bundle, `@defer` para secciones pesadas, imágenes optimizadas |
| Pruebas | Unitarias (Vitest/Jest), componentes (Testing Library), E2E (Playwright/Cypress) |

### 5.4 Microfrontends

- **Shell (host):** cabecera, menú lateral, barra inferior móvil, columna de perfil, autenticación (Keycloak), router raíz, notificaciones globales, tema y layout.
- **Microfrontends (remotos):** uno por dominio funcional, cargados de forma diferida y desplegables de forma independiente:
  - `mf-perfil` · `mf-credito` · `mf-tramites` · `mf-documentos` · `mf-firma` · `mf-encuestas` · `mf-recursos` · `mf-escribenos` · `mf-backoffice`.
- **Composición:** Module Federation (o Native Federation) con contratos de rutas y de eventos; el shell expone servicios compartidos (auth, sesión, notificaciones, design system) mediante librerías compartidas.
- **Aislamiento:** cada MF consume su propia API (`/api/v1/<dominio>`); no comparte estado interno con otros MFs, solo eventos de shell.
- **Estrategia de despliegue:** CI/CD independiente por MF; versionado semántico del contrato de shell.

### 5.5 Migración a Angular 22

No existe una app Angular previa que actualizar: el prototipo HTML/CSS/JS define la UI y el comportamiento, y se traduce a Angular 22 por incrementos verticales. Para cualquier código Angular intermedio que se genere en talleres, se aplica la ruta de actualización estándar (`ng update` secuencial, migraciones automáticas de standalone/control flow, retiro de NgModules y de librerías deprecadas).

```mermaid
flowchart LR
    S["spec.js + app.html (prototipo)"] --> D["Design system Angular (tokens + componentes base)"]
    S --> R["Contratos OpenAPI por pantalla"]
    D --> MF["Microfrontend del dominio"]
    R --> API["Módulo .NET 8 del dominio"]
    API --> T["Pruebas de contrato + E2E"]
    MF --> T
    T --> U["Despliegue en producción (detrás de gateway)"]
```

**Regla de oro:** cada pantalla del prototipo se convierte en un componente Angular con su ruta, su DTO y su prueba; no se migra "por capas horizontales" sino **por flujos completos** (pantalla + API + datos + pruebas).

### 5.6 Fases

```mermaid
gantt
    title Fases de migración (estimación indicativa)
    dateFormat  YYYY-MM-DD
    axisFormat  %b %Y
    section Fase 0 · Fundaciones
    Keycloak realm beneficiarios        :f0a, 2027-01-05, 45d
    Shell Angular 22 + design system    :f0b, 2027-01-05, 60d
    Gateway Strangler + CI/CD           :f0c, 2027-02-01, 45d
    section Fase 1 · Identidad y perfil
    Login Keycloak + sesión             :f1a, 2027-03-01, 30d
    Perfil, accesos directos, contactos :f1b, 2027-03-15, 45d
    Migración de beneficiarios (lotes)  :f1c, 2027-03-15, 60d
    section Fase 2 · Trámites
    db_sibec_tramites + workflow        :f2a, 2027-05-01, 60d
    Trámites beneficiario               :f2b, 2027-06-01, 60d
    Backoffice colaborador              :f2c, 2027-07-01, 60d
    section Fase 3 · Documentos y firma
    Documentos, anexos, becas intl.     :f3a, 2027-08-15, 75d
    Firma digital                       :f3b, 2027-09-15, 45d
    section Fase 4 · Crédito y bienestar
    Mi crédito, subvenciones, beneficios:f4a, 2027-11-01, 75d
    section Fase 5 · Resto y apagado
    Encuestas, recursos, escribenos     :f5a, 2028-01-15, 45d
    Notificaciones y correo             :f5b, 2028-02-01, 45d
    Retiro del legacy                   :f5c, 2028-03-15, 45d
```

| Fase | Contenido | Criterio de salida |
|---|---|---|
| **0 · Fundaciones** | Realm `beneficiarios`, shell Angular 22, design system, gateway Strangler, CI/CD, observabilidad | Login técnico contra Keycloak y shell desplegado en staging |
| **1 · Identidad y perfil** | Login usuario+clave, sesión, `/api/v1/me`, perfil, accesos directos, contactos, migración por lotes | 100% de beneficiarios activos migrados; perfil operativo |
| **2 · Trámites** | `db_sibec_tramites`, motor de workflow, portal beneficiario y backoffice colaborador | Trámite de punta a punta en producción para al menos un tipo |
| **3 · Documentos y firma** | Anexos, documentos obligatorios/opcionales, historial, becas internacionales, firma digital | Documentos y firma migrados; SPs de lectura legacy reemplazados o encapsulados |
| **4 · Crédito y bienestar** | Mi crédito (estado de cuenta, cronograma, renovación, suspensión), subvenciones, beneficios | Módulo de crédito operativo y conciliado con `db_pronabec` |
| **5 · Resto y apagado** | Encuestas, recursos, escríbenos, notificaciones, correo; retiro del legacy | Legacy sin tráfico; monitoreo estable 30 días |

### 5.7 Skills y workflow de migración

**Skills requeridas por el equipo:**

| Rol | Skills |
|---|---|
| Arquitecto de software | DDD, contextos delimitados, monolito modular, consistencia eventual, Strangler, seguridad OIDC |
| Desarrollador frontend | Angular 22 (standalone, signals, router), microfrontends (Module/Native Federation), RxJS, testing, accesibilidad |
| Desarrollador backend | .NET 8, Minimal APIs/Controllers, EF Core + Dapper para SPs, PostgreSQL, outbox/eventos, OpenAPI |
| Especialista IAM | Keycloak (realms, clients, roles, themes, migración de usuarios, OIDC/SAML), seguridad de contraseñas |
| Diseñador UX/UI | Design thinking, arquitectura de la información, design system, prototipado, pruebas de usabilidad |
| QA | Pruebas de contrato, E2E (Playwright/Cypress), pruebas de carga, regresión visual, smoke tests |
| DevOps | CI/CD, contenedores, gateway, observabilidad, feature flags, entornos de staging con datos anonimizados |
| Funcional / negocio | Reglas de becas y trámites, validación de flujos, criterios de aceptación |

**Workflow de migración (por incremento vertical):**

1. **Seleccionar flujo** del prototipo (`spec.js`) y priorizarlo en el roadmap de la fase.
2. **Definir contrato** OpenAPI del dominio (DTOs derivados de los datos de ejemplo del prototipo).
3. **Implementar backend** en el módulo .NET 8 correspondiente, con pruebas unitarias e integración contra datos legacy/anonimizados.
4. **Implementar frontend** como componente(s) del microfrontend del dominio, con pruebas de componente.
5. **Pruebas de contrato y E2E** del flujo completo (login → pantalla → acción → persistencia).
6. **Validación funcional** con negocio y revisión de paridad con el legacy (mismos datos, mismas reglas, mismas condiciones de menú).
7. **Despliegue con feature flag** detrás del gateway (Strangler), monitoreo de errores y métricas.
8. **Corte y retiro** de la ruta legacy cuando el flujo migrado es estable.

**Definition of Done del incremento:** pantalla fiel al prototipo, contrato documentado, pruebas verdes (unitarias, contrato, E2E, smoke), accesible, mobile-first, observabilidad (logs + métricas + trazas), feature flag, documentación actualizada y aceptación funcional.

---

## 6. Trámites

### 6.1 Actores y operación

| Actor | Canal | Operación |
|---|---|---|
| **Beneficiario** | Portal Angular 22 (móvil/escritorio) | Inicia trámites, adjunta documentos, firma, responde observaciones, sigue el estado, recibe notificaciones |
| **Colaborador** (OCRI / OAGD / TRABAJADOR) | Backoffice Angular 22 | Recibe la bandeja de trámites, asigna, revisa, formula observaciones, aprueba/rechaza, genera resolución, notifica |
| **Sistema** | Backend .NET 8 + workflow | Aplica reglas por tipo de trámite, plazos, escalamientos y notificaciones automáticas |

```mermaid
flowchart LR
    subgraph Beneficiario["Portal Beneficiario"]
      B1["Mis trámites (bandeja)"]
      B2["Nuevo trámite (wizard)"]
      B3["Detalle / seguimiento"]
      B4["Firma digital"]
      B5["Notificaciones / casilla electrónica"]
    end
    subgraph Workflow["Motor de workflow (Módulo Trámites)"]
      W1["Radicación"]
      W2["Asignación y revisión"]
      W3["Observación / subsanación"]
      W4["Aprobación / rechazo"]
      W5["Resolución y notificación"]
    end
    subgraph Colaborador["Backoffice Colaborador"]
      C1["Bandeja OCRI / OAGD"]
      C2["Revisión y observaciones"]
      C3["Resolución / cierre"]
    end
    B1 --> W1
    B2 --> W1
    W1 --> C1
    C1 --> C2
    C2 --> W2
    W2 -->|"observado"| W3
    W3 -->|"subsanado"| W2
    W2 -->|"conforme"| W4
    W4 --> W5
    W5 --> B3
    W5 --> B5
    C3 --> W5
```

### 6.2 `db_sibec_tramites` (PostgreSQL)

Base de datos nueva y dedicada al dominio de trámites, normalizada y con integridad referencial; se crea desde cero y se alimenta con los datos históricos necesarios desde SQL Server.

```mermaid
erDiagram
    EXPEDIENTE ||--o{ EXPEDIENTE_DOCUMENTO : contiene
    EXPEDIENTE ||--o{ EXPEDIENTE_EVENTO : registra
    EXPEDIENTE ||--o{ EXPEDIENTE_OBSERVACION : tiene
    EXPEDIENTE ||--o{ EXPEDIENTE_FIRMA : requiere
    EXPEDIENTE }o--|| TIPO_TRAMITE : es_de
    EXPEDIENTE }o--|| ESTADO : tiene
    EXPEDIENTE }o--|| BENEFICIARIO_REF : pertenece
    TIPO_TRAMITE ||--o{ TIPO_TRAMITE_REGLA : define
    TIPO_TRAMITE ||--o{ TIPO_TRAMITE_DOCUMENTO : exige
    EXPEDIENTE }o--|| ASIGNACION : asignado_a
    ASIGNACION }o--|| COLABORADOR_REF : realizada_por
    EXPEDIENTE ||--o{ NOTIFICACION_TRAMITE : genera

    EXPEDIENTE {
      uuid id PK
      string codigo
      string tipo_tramite_id FK
      string beneficiario_ref
      string estado_id FK
      datetime creado_en
      datetime actualizado_en
      datetime plazo_en
      jsonb datos_formulario
    }
    EXPEDIENTE_DOCUMENTO {
      uuid id PK
      uuid expediente_id FK
      string tipo_documento
      string archivo_ref
      string hash
      string estado_validacion
    }
    EXPEDIENTE_EVENTO {
      uuid id PK
      uuid expediente_id FK
      string accion
      string actor_id
      string actor_rol
      datetime ocurrido_en
      jsonb payload
    }
    EXPEDIENTE_OBSERVACION {
      uuid id PK
      uuid expediente_id FK
      string texto
      string estado
      datetime creada_en
      datetime respondida_en
    }
    EXPEDIENTE_FIRMA {
      uuid id PK
      uuid expediente_id FK
      string documento_id
      string firmante
      string firma_ref
      datetime firmado_en
    }
    TIPO_TRAMITE {
      string id PK
      string nombre
      string tipo_beca
      jsonb reglas
      int plazo_dias
    }
    ESTADO {
      string id PK
      string nombre
      int orden
      bool es_final
    }
    BENEFICIARIO_REF {
      string id PK
      string legacy_id
      string dni
      string tipo_beca
      string producto
    }
    COLABORADOR_REF {
      string id PK
      string legacy_id
      string rol
      string oficina
    }
    ASIGNACION {
      uuid id PK
      uuid expediente_id FK
      string colaborador_id FK
      datetime asignado_en
      datetime cerrado_en
    }
    NOTIFICACION_TRAMITE {
      uuid id PK
      uuid expediente_id FK
      string canal
      string estado_envio
      datetime enviado_en
    }
```

**Estrategia de datos:**

- **Migración/ETL:** extracción de trámites históricos desde SQL Server (`db_pronabec`) hacia `db_sibec_tramites`, con mapeo de estados legacy a estados del workflow nuevo y conservación del código de expediente legacy.
- **Datos maestros:** beneficiario y colaborador se referencian por identificador (`legacyId`/DNI); los datos maestros permanecen en SQL Server y se consultan vía API/adaptador (no se duplica la verdad).
- **SPs legacy:** se mantienen los SPs de consulta/escritura sobre `db_pronabec` mientras sean necesarios; el módulo .NET 8 los consume a través de su capa de datos (Dapper), encapsulados para poder reemplazarlos gradualmente.
- **Auditoría inmutable:** `EXPEDIENTE_EVENTO` registra cada transición con actor, rol y payload; nunca se actualiza ni elimina.

### 6.3 Dominios (contextos delimitados)

```mermaid
flowchart TB
    subgraph Core["Dominio principal"]
      TR["Trámites y Workflow"]
    end
    subgraph Soporte["Dominios de soporte"]
      ID["Identidad y Perfil"]
      DO["Documentos y Firma"]
      CR["Crédito y Subvenciones"]
      BI["Bienestar y Beneficios"]
      EN["Encuestas"]
      CO["Contenidos y Recursos"]
      NO["Notificaciones y Comunicaciones"]
      BO["Backoffice Colaborador"]
    end
    subgraph Generic["Subdominios genéricos"]
      AU["Auditoría"]
      CA["Catálogos"]
      IN["Integraciones (RENIEC, SIGEDO, SIAGECE, SES)"]
    end
    TR -->|"valida beneficiario y reglas"| ID
    TR -->|"solicita documentos y firma"| DO
    TR -->|"consulta condición de crédito"| CR
    TR -->|"publica eventos"| NO
    TR -->|"asigna a colaboradores"| BO
    CR -->|"eventos de pago/estado"| NO
    DO -->|"eventos de firma"| TR
    BI --> DO
    ID --> AU
    TR --> AU
    DO --> IN
    ID --> IN
```

| Contexto delimitado | Responsabilidad | Módulo .NET 8 | Datos |
|---|---|---|---|
| **Identidad y Perfil** | Sesión, perfil, preferencias, accesos directos, contactos | `Modulo.Identidad` | `db_pronabec` (maestros) + Keycloak |
| **Trámites y Workflow** | Expedientes, estados, reglas, plazos, observaciones, asignaciones | `Modulo.Tramites` | `db_sibec_tramites` (PostgreSQL) |
| **Documentos y Firma** | Anexos, documentos obligatorios/opcionales, historial, firma digital | `Modulo.Documentos` | `db_pronabec`, `db_pronabec_siged`, almacenamiento de archivos |
| **Crédito y Subvenciones** | Estado de cuenta, cronograma, renovación, suspensión, subvenciones | `Modulo.Credito` | `db_pronabec` |
| **Bienestar y Beneficios** | Alojamiento, seguro, idioma, asesor de bienestar | `Modulo.Bienestar` | `db_pronabec` |
| **Encuestas** | Encuestas activas, preguntas, respuestas, resultados | `Modulo.Encuestas` | `db_encuesta_pronabec` |
| **Contenidos y Recursos** | Guías, recursos, noticias, preguntas frecuentes | `Modulo.Contenidos` | `db_pronabec` / CMS |
| **Notificaciones y Comunicaciones** | Bandeja, casilla electrónica, correo, push, plantillas | `Modulo.Notificaciones` | `db_pronabec` + cola de eventos |
| **Backoffice Colaborador** | Bandejas por rol, revisión, resoluciones, administración | `Modulo.Backoffice` | `db_sibec_tramites` + maestros |
| **Integraciones** | Adaptadores RENIEC, SIGEDO, SIAGECE, AWS SES | `Modulo.Integraciones` | — |
| **Auditoría** | Registro inmutable de acciones y accesos | Transversal | `db_sibec_tramites` / log central |

### 6.4 Workflow

El workflow de trámites se modela como una **máquina de estados** configurable por tipo de trámite, con transiciones, guardas y acciones automáticas (notificar, generar documento, asignar).

```mermaid
stateDiagram-v2
    [*] --> BORRADOR: Beneficiario inicia
    BORRADOR --> RADICADO: Envía solicitud
    BORRADOR --> CANCELADO: Beneficiario desiste
    RADICADO --> EN_REVISION: Asignado a colaborador
    EN_REVISION --> OBSERVADO: Requiere subsanación
    EN_REVISION --> APROBADO: Conforme
    EN_REVISION --> RECHAZADO: Improcedente
    OBSERVADO --> SUBSANADO: Beneficiario responde
    SUBSANADO --> EN_REVISION: Reingresa a revisión
    OBSERVADO --> RECHAZADO: Vence el plazo
    APROBADO --> PENDIENTE_FIRMA: Requiere firma
    PENDIENTE_FIRMA --> FIRMADO: Firma completada
    FIRMADO --> NOTIFICADO: Notificación enviada
    APROBADO --> NOTIFICADO: Sin firma requerida
    NOTIFICADO --> [*]
    RECHAZADO --> NOTIFICADO
    CANCELADO --> [*]
```

**Reglas transversales del workflow:**

- **Guardas por tipo de trámite y tipo de beca:** p. ej., Anexo I (apertura/actualización de cuenta), Anexo III (DDJJ de matrícula), solicitud de actualización de condición socioeconómica, actualización de condición de becario, apertura de cuenta banca privada, anexos internacionales.
- **Plazos y escalamiento:** cada estado puede tener `plazo_en`; al vencer se notifica y escala (reasignación o cierre automático).
- **Documentos obligatorios:** el tipo de trámite declara los documentos requeridos; no se puede avanzar sin ellos.
- **Firma:** si el tipo de trámite lo exige, pasa por `PENDIENTE_FIRMA` con integración de firma digital.
- **Auditoría:** cada transición escribe un `EXPEDIENTE_EVENTO` y publica un evento de dominio.
- **Configuración:** los tipos de trámite, estados y reglas viven en base de datos (`TIPO_TRAMITE`, `TIPO_TRAMITE_REGLA`), no en código, para permitir cambios sin despliegue.

### 6.5 Operación · Becario

| Pantalla / flujo | Descripción | Estado del prototipo |
|---|---|---|
| **Trámite (índice)** | Catálogo de trámites disponibles con badge de estado (por firmar, pendiente) | `#/otros/lista` |
| **Nuevo trámite (wizard)** | Pasos con captura de datos, carga de documentos y confirmación | Wizards de `spec.js` |
| **Mis trámites** | Bandeja con filtros por estado, búsqueda y detalle con línea de tiempo | `#/otros/tramites-becario` |
| **Detalle / seguimiento** | Estado actual, observaciones, plazos, documentos, historial de eventos | Pantallas de detalle |
| **Firma digital** | Firma manuscrita (canvas) y firma digital con clave | `#/firma/*` |
| **Documentos** | Obligatorios, opcionales, historial y becas internacionales | `#/anexos/lista` |
| **Notificaciones** | Campana + casilla electrónica + correo institucional | `#/notificaciones/inbox` |
| **Escríbenos** | Mensaje al asesor de bienestar y consultas | `#/escribenos/*` |

**Operación del Becario en el portal:**

1. Ingresa con **usuario (DNI) y contraseña** vía Keycloak.
2. Ve su dashboard con accesos rápidos, KPIs, encuestas pendientes y notificaciones.
3. Inicia o continúa un trámite; el wizard valida datos y documentos por paso.
4. Firma los documentos que lo requieran.
5. Recibe notificaciones de observaciones o resolución y responde dentro del plazo.
6. Consulta el historial completo en "Mis trámites" y su casilla electrónica.

---

## 7. Monolito modular con consistencia eventual

### 7.1 Estructura del backend

Un solo despliegue **.NET 8 Web API** organizado en **módulos por contexto delimitado**, cada uno con su propia capa de dominio, aplicación, infraestructura y contratos públicos internos. Los módulos no acceden a las tablas de otros módulos: se comunican por interfaces internas y por **eventos de dominio**.

```mermaid
flowchart TB
    subgraph Monolito[".NET 8 Web API · Monolito modular"]
      subgraph Modulos["Módulos de dominio"]
        MI["Identidad y Perfil"]
        MT["Trámites y Workflow"]
        MD["Documentos y Firma"]
        MC["Crédito y Subvenciones"]
        MB["Bienestar y Beneficios"]
        ME["Encuestas"]
        MCO["Contenidos"]
        MN["Notificaciones"]
        MBO["Backoffice"]
      end
      BUS["Bus de eventos en proceso (MediatR / eventos de dominio)"]
      OUT["Outbox transaccional"]
      WRK["Worker de procesamiento (background)"]
      MI --> BUS
      MT --> BUS
      MD --> BUS
      MC --> BUS
      MB --> BUS
      ME --> BUS
      MCO --> BUS
      MN --> BUS
      MBO --> BUS
      BUS --> OUT
      OUT --> WRK
      WRK --> MN
      WRK --> MBO
      WRK --> MD
    end
    PG[("PostgreSQL db_sibec_tramites")]
    SQL[("SQL Server db_pronabec*")]
    MT --> PG
    MI --> SQL
    MD --> SQL
    MC --> SQL
    MB --> SQL
    ME --> SQL
    MCO --> SQL
    MN --> SQL
    MBO --> PG
    MBO --> SQL
```

### 7.2 Consistencia eventual con outbox

Las operaciones que afectan a más de un contexto no se ejecutan en una transacción distribuida. El módulo productor escribe su cambio y el **evento en la tabla outbox** dentro de la misma transacción local; un worker publica el evento y los consumidores actualizan sus proyecciones (notificaciones, bandejas, KPIs, auditoría).

```mermaid
sequenceDiagram
    autonumber
    actor B as Beneficiario
    participant API as Módulo Trámites
    participant DB as db_sibec_tramites
    participant OUT as Outbox
    participant W as Worker de eventos
    participant N as Módulo Notificaciones
    participant D as Módulo Documentos
    B->>API: Radica solicitud
    API->>DB: BEGIN TX
    API->>DB: INSERT expediente (estado RADICADO)
    API->>OUT: INSERT evento TramiteRadicado (misma TX)
    API->>DB: COMMIT
    API-->>B: 201 Created (respuesta inmediata)
    W->>OUT: Lee eventos pendientes
    W->>N: TramiteRadicado → crear notificación
    W->>D: TramiteRadicado → generar checklist documental
    N->>N: Envía correo / campana (idempotente)
    D->>D: Actualiza proyección (idempotente)
    W->>OUT: Marca evento como procesado
    Note over W,OUT: Reintentos con backoff y dead-letter
```

**Principios:**

- **Consistencia fuerte dentro de cada módulo** (transacción local y agregados DDD).
- **Consistencia eventual entre módulos** vía eventos versionados e idempotentes.
- **Outbox transaccional** en la misma base del módulo productor; el worker reintenta con backoff exponencial y cola de fallidos.
- **Idempotencia** por `eventId` en cada consumidor; proyecciones reconstruibles.
- **Contratos versionados** (`v1`, `v2`) para no romper consumidores.
- **Observabilidad:** correlación por `expedienteId`/`traceId` en logs y trazas.

### 7.3 Coexistencia de datos y Strangler

```mermaid
flowchart LR
    U["Usuario (Angular 22)"] --> GW["Gateway / YARP"]
    GW -->|"/api/v1/** (migrado)"| NEW[".NET 8 Monolito modular"]
    GW -->|"rutas no migradas"| OLD["INT_BECARIO MVC 5"]
    NEW --> PG[("PostgreSQL db_sibec_tramites")]
    NEW -->|"Dapper / SP encapsulados"| SQL[("SQL Server db_pronabec*")]
    OLD --> SQL
    NEW -.->|"eventos / sync controlada"| SQL
```

- **Estrategia Strangler:** el gateway enruta por prefijo/ruta; cada flujo migrado pasa del legacy al backend nuevo sin big-bang.
- **Sin duplicar la verdad:** los datos maestros de beneficiario, crédito y documentos permanecen en SQL Server; el dominio de trámites vive en PostgreSQL y referencia a los maestros.
- **Sincronización:** cuando un módulo nuevo necesita datos de `db_pronabec`, los lee mediante su capa de acceso (SPs encapsulados) o mediante proyecciones actualizadas por eventos; nunca escribe directo en tablas de otro módulo.
- **Migración de datos históricos:** ETL puntual por dominio, con validación de conteos y conciliación antes del corte.

---

## 8. Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Duplicidad de identidades al migrar beneficiarios | Alto | Reglas de calidad, conciliación por `legacyId`, lotes con reporte de discrepancias y revisión manual |
| Convivencia de sesiones legacy y Keycloak | Medio | Intercambio de sesión controlado por token de un solo uso; feature flags por ruta; corte por flujo |
| Reglas de negocio escondidas en SPs | Alto | Inventario de SPs por flujo, encapsulamiento en adaptadores, pruebas de paridad con el legacy |
| Doble fuente de datos entre SQL Server y PostgreSQL | Alto | Propiedad clara por contexto, eventos/outbox, sin escritura cruzada, conciliaciones periódicas |
| Complejidad de microfrontends | Medio | Contratos de shell estables, librerías compartidas versionadas, límites de equipo claros |
| Resistencia al cambio de usuarios | Medio | Prototipo validado, diseño mobile-first, comunicación y guías; métricas de adopción |
| Plazos y alcance del workflow | Alto | Configuración de tipos de trámite en BD, entrega por tipos priorizados, pruebas funcionales tempranas |
| Seguridad de la información | Alto | OIDC con PKCE, tokens cortos, roles/claims mínimos, auditoría, pruebas de penetración, cumplimiento de protección de datos |
| Rendimiento en horas pico | Medio | Pruebas de carga, caché de catálogos, paginación, índices en PostgreSQL, monitoreo |
| Apagado prematuro del legacy | Alto | Criterio de salida por fase y 30 días de monitoreo sin tráfico antes del retiro |

---

## 9. Métricas de éxito

| Dimensión | Métrica | Meta |
|---|---|---|
| Adopción | % de beneficiarios activos usando la nueva intranet | ≥ 95% al cierre de Fase 1 |
| Autenticación | Éxito de login (usuario+clave) y tiempo medio de acceso | ≥ 98% / < 30 s |
| Experiencia | Satisfacción (encuesta) y tareas completadas sin ayuda | ≥ 4.2/5 / ≥ 85% |
| Trámites | Tiempo medio de resolución y % de trámites digitales de punta a punta | Reducción ≥ 30% / ≥ 90% |
| Calidad | Defectos escapados a producción por incremento | Tendencia a 0 |
| Rendimiento | P95 de respuesta de API y tiempo de carga inicial (LCP móvil) | < 500 ms / < 2.5 s |
| Disponibilidad | Uptime del portal y del workflow | ≥ 99.5% |
| Migración | % de rutas legacy retiradas al final de cada fase | 100% por fase |
| Consistencia | Eventos fallidos en dead-letter y desfase de proyecciones | < 0.1% / conciliación diaria en 0 |

---

## 10. Anexos

### 10.1 Glosario

- **Strangler:** patrón de migración gradual que reemplaza funcionalidades del legacy una por una detrás de un gateway.
- **Contexto delimitado (bounded context):** límite explícito donde un modelo de dominio tiene un significado consistente (DDD).
- **Monolito modular:** un único despliegue organizado en módulos con límites y contratos claros.
- **Consistencia eventual:** las proyecciones entre módulos convergen tras procesar eventos, no en la misma transacción.
- **Outbox:** tabla transaccional donde se registran los eventos a publicar para garantizar entrega al menos una vez.
- **PKCE:** extensión OAuth2 para clientes públicos (SPA) que evita el uso de secretos en el navegador.
- **OIDC:** capa de identidad sobre OAuth2 usada por Keycloak para autenticar usuarios y emitir tokens.

### 10.2 Referencias

- `prototipo/app.html` — prototipo navegable (148 pantallas).
- `prototipo/docs/menus.md` — inventario completo de menús del sistema.
- `prototipo/tools/spec.js` — fuente de verdad de pantallas, menús y datos de ejemplo.
- `prototipo/README.md` — guía del prototipo y del paso a Angular.
- `CLAUDE.md` — arquitectura y convenciones del sistema legacy.
- `INT_BECARIO/Views/Shared/_layout_home_menu.cshtml` y `_layout_home_perfil_menu.cshtml` — menú real y columna de perfil del sistema legacy.
