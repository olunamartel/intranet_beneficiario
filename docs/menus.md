# Menús de la Intranet del Beneficiario

> Generado desde `prototipo/tools/spec.js` · no editar a mano (`node prototipo/tools/generate.js`).
> Rutas del prototipo: `app.html#/módulo/pantalla`.
> Prototipo: https://olunamartel.github.io/intranet_beneficiario/

## 1. Menú lateral (sidebar)

| # | Opción | Pantalla de entrada | Ruta | Badge |
|---|--------|---------------------|------|-------|
| 1 | **Inicio** | Hola, Kevin | `#/home/index` | — |
| 2 | **Mi perfil** | Mi perfil | `#/perfil-usuario/mi-perfil` | — |
| 3 | **Mi crédito** | Estado de cuenta | `#/credito/estado-cuenta` | — |
| 4 | **Trámite** | Trámite | `#/otros/lista` | — |
| 5 | **Documentos** | Documentos | `#/anexos/lista` | **1** |
| 6 | **Encuestas** | Encuestas | `#/encuestas/lista` | **2** |
| 7 | **Recursos** | Recursos | `#/recursos/lista` | — |
| 8 | **Escríbenos** | Escríbenos | `#/escribenos/lista` | — |

## 2. Barra inferior (móvil)

| # | Opción | Ruta | Tipo |
|---|--------|------|------|
| 1 | **Inicio** | `#/home/index` | Ítem |
| 2 | **Encuestas** | `#/encuestas/lista` | Ítem |
| 3 | **Trámite** | `#/otros/lista` | Botón central (FAB) |
| 4 | **Bandeja** | `#/notificaciones/inbox` | Ítem |
| 5 | **Perfil** | `#/perfil-usuario/mi-perfil` | Ítem |

## 3. Barra superior (topbar)

| Elemento | Acción |
|----------|--------|
| ☰ Menú (móvil) | Abre / cierra el menú lateral |
| Logo PRONABEC · Beneficiario (móvil) | Ir a `#/home/index` |
| Buscador «Buscar trámites, documentos…» | Busca (prototipo: solo interfaz) |
| 📱 Modo teléfono | Muestra el prototipo dentro de un marco de celular |
| 🔔 Campana | Badge **3** → `#/notificaciones/inbox` |
| Foto del usuario | Abre el menú de usuario (sección 4) |

## 4. Menú de usuario (foto)

| Opción | Ruta |
|--------|------|
| Mi perfil | `#/perfil-usuario/mi-perfil` |
| Bandeja | `#/notificaciones/inbox` |
| Mis trámites | `#/otros/tramites-becario` |
| **Cerrar sesión** | `#/account/login` |

## 5. Columna de perfil

Réplica de `_layout_home_perfil_menu.cshtml`: columna izquierda del sistema real y pie del menú lateral del prototipo.

| Elemento | Acción | Condición |
|----------|--------|-----------|
| **Foto + nombre del beneficiario** | Datos de la sesión | Siempre |
| **Mi perfil** | `#/perfil-usuario/mi-perfil` | Siempre |
| **Encuesta** (botón) | Encuestas de satisfacción del beneficiario | Condicional: solo con encuesta activa |
| **Encuesta de satisfacción** (botón) | `#/encuestas/encuesta-bienestar` | Condicional: solo con encuesta activa |

### Accesos directos

| # | Opción | Ruta | Condición |
|---|--------|------|-----------|
| 1 | **Mis subvenciones** | `#/beneficios/subvenciones-reporte` | Siempre |
| 2 | **Mis actividades** | `#/otros/actividad` | **Condicional** |
| 3 | **Mensaje a tu asesor de bienestar** | `#/escribenos/mensaje-asesor` | Siempre |
| 4 | **Datos de mis asesores** | `#/otros/asesor-bienestar` | Siempre |
| 5 | **Consulta clave de firma electrónica** | `#/perfil-usuario/clave-firma` | Siempre |
| 6 | **Recuperar clave de correo** | `#/inbox/reestablecer-correo` | Siempre |
| 7 | **¿Qué es el Compromiso de Servicio al Perú?** | `https://www.pronabec.gob.pe/compromiso-de-servicio-al-peru/` | Siempre |
| 8 | **Norma que regula las disposiciones para el beneficiario** | `https://www.gob.pe/institucion/pronabec/informes-publicaciones/2889866-norma-que-regula-las-disposiciones-para-el-beneficiario-de-becas-del-pronabec` | Siempre |
| 9 | **Mesa de Partes Digital** | `https://mesadepartes.pronabec.gob.pe/` | Siempre |

### Contactos y redes

| Contacto | Valor |
|----------|-------|
| **Central telefónica** | (01) 612-8230 |
| **Línea gratuita** | 0800-00018 |

| Red social | Enlace |
|------------|--------|
| **Facebook** | https://www.facebook.com/PRONABEC |
| **X / Twitter** | https://twitter.com/pronabec |
| **Instagram** | https://www.instagram.com/pronabec |
| **LinkedIn** | https://pe.linkedin.com/company/pronabec |
| **YouTube** | https://www.youtube.com/user/Beca18Oficial/videos |

## 6. Accesos rápidos del dashboard

| # | Acceso | Ruta | Badge |
|---|--------|------|-------|
| 1 | **Estado de cuenta** | `#/credito/estado-cuenta` | — |
| 2 | **Documentos** | `#/anexos/lista` | — |
| 3 | **Firmar** | `#/firma/firma-documentos` | **1** |
| 4 | **Encuestas** | `#/encuestas/lista` | **2** |
| 5 | **Trámite** | `#/otros/lista` | — |
| 6 | **Beneficios** | `#/beneficios/alojamiento-index` | — |
| 7 | **Recursos** | `#/recursos/lista` | — |
| 8 | **Mi perfil** | `#/perfil-usuario/mi-perfil` | — |

## 7. Panel de control

| Grupo | Opciones |
|-------|----------|
| **Trámites y documentos** | Documentos → `#/anexos/lista` · Generar solicitud → `#/credito/generar-solicitud` · Trámite → `#/otros/lista` · Mis trámites → `#/otros/tramites-becario` · Firma digital → `#/firma/firma-documentos` |
| **Mi crédito** | Estado de cuenta → `#/credito/estado-cuenta` · Cronograma → `#/credito/cronograma-pagos` · Renovación → `#/credito/renovacion-credito` · Suspensión → `#/credito/suspension-credito` |
| **Bienestar y beneficios** | Alojamiento → `#/beneficios/alojamiento-index` · Idioma extranjero → `#/beneficios/idioma-extranjero` · Seguro → `#/beneficios/seguro-multired` · Asesor → `#/otros/asesor-bienestar` |

## 8. Menús índice (contenido de Documentos y Trámite)

### Documentos — `#/anexos/lista`

**Documentos obligatorios**

- Anexo III · DDJJ Compromiso de matrícula — *Pendiente* → `#/anexos/anexo13`
- Matrícula y notas → `#/otros/notas-ficha-matricula`
- Notificación por Casilla Electrónica → `#/notificaciones/solicitud-notificacion`
- Declaración de compra (laptop) → `#/anexos/dj-formato-compra`
- Firma de Documentos de Crédito — *Por firmar* → `#/firma/firma-documentos`

**Documentos opcionales**

- Contrato de arrendamiento → `#/beneficios/alojamiento-contrato-arrendamiento`
- Seguro Multired → `#/beneficios/seguro-multired`
- Idioma extranjero → `#/beneficios/idioma-extranjero`
- Renuncia a la subvención → `#/beneficios/renuncia-subvencion`
- Reembolso de subvención → `#/beneficios/reembolso-subvencion`
- Anexo 9 · DDJJ Alojamiento → `#/beneficios/alojamiento-anexo9`

**Historial**

- Formatos cargados → `#/interno/visor-archivo-persona`
- Reglamento del becario → `#/home/compromiso-peru`
- Compromiso de servicio al país → `#/otros/compromiso`

**Becas internacionales**

- Anexo 03 · Autorización de abono en cuenta → `#/internacional/int-anexo3`
- Anexo 04 · Cambio de cuenta → `#/internacional/int-anexo4`
- Anexo 6 · D.J. gastos de sostenimiento → `#/internacional/int-anexo6`
- Anexo 7 · Avance académico → `#/internacional/int-anexo7`
- Anexo 8 · Internacional → `#/internacional/int-anexo8`
- Constancia de matrícula → `#/internacional/constancia-matricula`
- Ficha de matrícula y notas → `#/internacional/ficha-matricula-notas`
- Informe académico · Posgrado → `#/internacional/informe-academico-postgrado`
- Solicitud de subvención de tesis → `#/internacional/solicitud-subvencion-tesis`

### Trámite — `#/otros/lista`

- Anexo I · Solicitud de apertura o actualización de cuenta en el Banco de la Nación — *Por firmar* → `#/anexos/anexo2`
- Registro de apertura de cuenta de banca privada → `#/otros/apertura-cuenta`
- Solicitud de actualización de condición socioeconómica → `#/anexos/anexo1`
- Activación/desactivación de cuenta bancaria → `#/anexos/anexo3`
- Solicitud de actualización de condición de becario → `#/otros/condicion-becario`
