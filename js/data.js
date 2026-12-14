/* Generado por tools/generate.js · no editar a mano */
window.PROTO = {
  "modules": [
    {
      "id": "account",
      "name": "Acceso y cuenta",
      "icon": "bi-shield-lock",
      "group": "Acceso",
      "desc": "Ingreso, recuperación de contraseña y redirecciones del portal.",
      "entry": "login",
      "nav": false,
      "screens": [
        {
          "key": "login",
          "title": "Inicia sesión",
          "sub": "Ingresa con tu usuario y contraseña",
          "kind": "auth-login",
          "nav": false,
          "bare": true
        },
        {
          "key": "login-restore",
          "title": "Recuperar contraseña",
          "sub": "Te enviaremos un enlace a tu correo",
          "kind": "auth-form",
          "nav": false,
          "bare": true,
          "fields": [
            {
              "label": "Correo electrónico registrado",
              "value": "",
              "type": "email",
              "required": true,
              "placeholder": "tucorreo@ejemplo.com"
            }
          ],
          "submit": "Enviar enlace de recuperación",
          "note": "Si no recuerdas tu correo registrado, comunícate con la Mesa de Ayuda: (01) 612-5000."
        },
        {
          "key": "redirect-page",
          "title": "Redirigiendo…",
          "sub": "Estamos preparando tu sesión",
          "kind": "info",
          "bare": true,
          "icon": "bi-arrow-repeat",
          "spin": true,
          "text": "Validando tus datos y cargando tu panel. Esto toma solo unos segundos.",
          "action": {
            "text": "Ir al inicio",
            "href": "../home/index.html"
          }
        }
      ]
    },
    {
      "id": "home",
      "navOrder": 1,
      "name": "Inicio",
      "icon": "bi-house-door",
      "group": "Inicio",
      "desc": "Panel principal del becario: avisos, accesos rápidos y comunicados.",
      "entry": "index",
      "screens": [
        {
          "key": "index",
          "title": "Hola, Kevin",
          "sub": "Beca Permanencia · Pregrado",
          "kind": "dashboard",
          "greeting": {
            "name": "Kevin",
            "initials": "K",
            "photo": "https://i.pravatar.cc/160?img=13",
            "status": "Beca activa",
            "statusColor": "green",
            "meta": "2026-I · Universidad Nacional de San Marcos"
          },
          "alerts": [
            {
              "type": "warn",
              "icon": "bi-exclamation-triangle-fill",
              "title": "Tienes un documento por firmar",
              "text": "Anexo I · Apertura de cuenta vence en 3 días",
              "href": "anexos/anexo2.html",
              "cta": "Firmar ahora"
            }
          ],
          "actions": [
            {
              "icon": "bi-wallet2",
              "label": "Estado de cuenta",
              "href": "credito/estado-cuenta.html",
              "color": "blue"
            },
            {
              "icon": "bi-file-earmark-text",
              "label": "Documentos",
              "href": "anexos/lista.html",
              "color": "cyan"
            },
            {
              "icon": "bi-pen",
              "label": "Firmar",
              "href": "firma/firma-documentos.html",
              "color": "orange",
              "badge": "1"
            },
            {
              "icon": "bi-clipboard-check",
              "label": "Encuestas",
              "href": "encuestas/lista.html",
              "color": "magenta",
              "badge": "2"
            },
            {
              "icon": "bi-grid",
              "label": "Trámite",
              "href": "otros/lista.html",
              "color": "green"
            },
            {
              "icon": "bi-gift",
              "label": "Beneficios",
              "href": "beneficios/alojamiento-index.html",
              "color": "blue"
            },
            {
              "icon": "bi-book",
              "label": "Recursos",
              "href": "recursos/lista.html",
              "color": "cyan"
            },
            {
              "icon": "bi-person-vcard",
              "label": "Mi perfil",
              "href": "perfil-usuario/mi-perfil.html",
              "color": "gray"
            }
          ],
          "kpis": [
            {
              "icon": "bi-cash-coin",
              "label": "Próximo pago",
              "value": "S/ 1,150",
              "meta": "15 dic 2026",
              "color": "green"
            },
            {
              "icon": "bi-calendar3",
              "label": "Ciclo",
              "value": "2026-I",
              "meta": "En curso",
              "color": "cyan"
            },
            {
              "icon": "bi-award",
              "label": "Promedio",
              "value": "16.4",
              "meta": "Último ciclo",
              "color": "blue"
            },
            {
              "icon": "bi-patch-check",
              "label": "Asistencia",
              "value": "92%",
              "meta": "11 de 12",
              "color": "orange"
            }
          ],
          "survey": {
            "title": "Encuesta de bienestar 2026",
            "text": "Cuéntanos cómo te sientes este ciclo. Son 6 preguntas · 2 minutos.",
            "meta": "Disponible hasta el 20 dic",
            "cta": "Responder ahora",
            "href": "encuestas/encuesta-bienestar.html"
          },
          "newsTitle": "Noticias para ti",
          "news": [
            {
              "tag": "Pagos",
              "tagColor": "green",
              "title": "Cronograma de pagos 2026-I ya está disponible",
              "date": "08 dic",
              "href": "home/noticias.html",
              "art": 1
            },
            {
              "tag": "Convocatorias",
              "tagColor": "orange",
              "title": "Beca Excelencia 2027: postula hasta enero",
              "date": "02 dic",
              "href": "home/noticias.html",
              "art": 2
            },
            {
              "tag": "Bienestar",
              "tagColor": "cyan",
              "title": "Taller de finanzas personales para becarios",
              "date": "20 nov",
              "href": "home/noticias.html",
              "art": 3
            }
          ],
          "listTitle": "Actividad reciente",
          "items": [
            {
              "title": "Pago de subvención recibido",
              "sub": "S/ 1,150 · 15 nov 2026",
              "icon": "bi-cash-stack",
              "color": "green",
              "href": "credito/estado-cuenta.html"
            },
            {
              "title": "Anexo I · Apertura de cuenta aprobado",
              "sub": "Revisado el 12 nov 2026",
              "icon": "bi-check2-circle",
              "color": "cyan"
            },
            {
              "title": "Documento por firmar",
              "sub": "Anexo I · Apertura de cuenta · vence 18 nov 2026",
              "icon": "bi-pen",
              "color": "orange",
              "href": "anexos/anexo2.html"
            }
          ]
        },
        {
          "key": "control-panel",
          "title": "Panel de control",
          "sub": "Todos tus servicios en un solo lugar",
          "kind": "dashboard-panel",
          "groups": [
            {
              "label": "Trámites y documentos",
              "items": [
                {
                  "icon": "bi-file-earmark-text",
                  "label": "Documentos",
                  "href": "anexos/lista.html",
                  "color": "blue"
                },
                {
                  "icon": "bi-send-check",
                  "label": "Generar solicitud",
                  "href": "credito/generar-solicitud.html",
                  "color": "cyan"
                },
                {
                  "icon": "bi-grid",
                  "label": "Trámite",
                  "href": "otros/lista.html",
                  "color": "orange"
                },
                {
                  "icon": "bi-clock-history",
                  "label": "Mis trámites",
                  "href": "otros/tramites-becario.html",
                  "color": "orange"
                },
                {
                  "icon": "bi-pen",
                  "label": "Firma digital",
                  "href": "firma/firma-documentos.html",
                  "color": "green"
                }
              ]
            },
            {
              "label": "Mi crédito",
              "items": [
                {
                  "icon": "bi-wallet2",
                  "label": "Estado de cuenta",
                  "href": "credito/estado-cuenta.html",
                  "color": "blue"
                },
                {
                  "icon": "bi-calendar-range",
                  "label": "Cronograma",
                  "href": "credito/cronograma-pagos.html",
                  "color": "cyan"
                },
                {
                  "icon": "bi-arrow-repeat",
                  "label": "Renovación",
                  "href": "credito/renovacion-credito.html",
                  "color": "orange"
                },
                {
                  "icon": "bi-pause-circle",
                  "label": "Suspensión",
                  "href": "credito/suspension-credito.html",
                  "color": "red"
                }
              ]
            },
            {
              "label": "Bienestar y beneficios",
              "items": [
                {
                  "icon": "bi-house-heart",
                  "label": "Alojamiento",
                  "href": "beneficios/alojamiento-index.html",
                  "color": "blue"
                },
                {
                  "icon": "bi-translate",
                  "label": "Idioma extranjero",
                  "href": "beneficios/idioma-extranjero.html",
                  "color": "cyan"
                },
                {
                  "icon": "bi-heart-pulse",
                  "label": "Seguro",
                  "href": "beneficios/seguro-multired.html",
                  "color": "green"
                },
                {
                  "icon": "bi-person-hearts",
                  "label": "Asesor",
                  "href": "otros/asesor-bienestar.html",
                  "color": "orange"
                }
              ]
            }
          ]
        },
        {
          "key": "datos-becario",
          "title": "Datos del becario",
          "sub": "Información registrada en el sistema",
          "kind": "detail",
          "badge": {
            "text": "Activo",
            "color": "green"
          },
          "rows": [
            {
              "label": "Nombres y apellidos",
              "value": "KEVIN QUISPE MAMANI"
            },
            {
              "label": "DNI",
              "value": "74581236"
            },
            {
              "label": "Fecha de nacimiento",
              "value": "12/04/2004"
            },
            {
              "label": "Correo institucional",
              "value": "kquispe@pronabec.gob.pe"
            },
            {
              "label": "Celular",
              "value": "+51 987 654 321"
            },
            {
              "label": "Beca",
              "value": "Beca Permanencia"
            },
            {
              "label": "Modalidad",
              "value": "Pregrado"
            },
            {
              "label": "Universidad",
              "value": "UNMSM"
            },
            {
              "label": "Carrera",
              "value": "Ingeniería de Sistemas"
            },
            {
              "label": "Ciclo",
              "value": "VI"
            },
            {
              "label": "Estado",
              "value": "ACTIVO"
            }
          ],
          "actions": [
            {
              "text": "Actualizar datos",
              "href": "perfil-usuario/actualizar-perfil.html",
              "style": "btn-pb"
            }
          ]
        },
        {
          "key": "noticias",
          "title": "Comunicados y noticias",
          "sub": "Información oficial de PRONABEC",
          "kind": "list",
          "chips": [
            "Todos",
            "Pagos",
            "Convocatorias",
            "Académico"
          ],
          "items": [
            {
              "title": "Cronograma de pagos 2026-I",
              "sub": "Publicado el 08 dic 2026 · Pagos",
              "icon": "bi-megaphone",
              "color": "blue",
              "badge": {
                "text": "Nuevo",
                "color": "orange"
              }
            },
            {
              "title": "Convocatoria Beca Excelencia 2027",
              "sub": "Publicado el 02 dic 2026 · Convocatorias",
              "icon": "bi-award",
              "color": "cyan"
            },
            {
              "title": "Actualiza tus datos de contacto",
              "sub": "Publicado el 28 nov 2026 · Académico",
              "icon": "bi-person-lines-fill",
              "color": "green"
            },
            {
              "title": "Taller de finanzas personales",
              "sub": "Publicado el 20 nov 2026 · Bienestar",
              "icon": "bi-people",
              "color": "orange"
            }
          ]
        },
        {
          "key": "comentarios",
          "title": "Comentarios y observaciones",
          "sub": "Registro de observaciones a tu expediente",
          "kind": "list",
          "items": [
            {
              "title": "Observación: DNI vencido",
              "sub": "Registrado el 10 nov 2026 · Pendiente de subsanar",
              "icon": "bi-exclamation-circle",
              "color": "red",
              "badge": {
                "text": "Pendiente",
                "color": "red"
              }
            },
            {
              "title": "Observación subsanada: constancia",
              "sub": "Registrado el 22 oct 2026 · Cerrado",
              "icon": "bi-check2-circle",
              "color": "green",
              "badge": {
                "text": "Cerrado",
                "color": "green"
              }
            }
          ],
          "empty": "No tienes observaciones pendientes."
        },
        {
          "key": "compromiso-peru",
          "title": "Compromiso del becario",
          "sub": "Declaración de compromiso con el Estado peruano",
          "kind": "viewer",
          "docTitle": "COMPROMISO DEL BECARIO",
          "docSub": "Beca Permanencia · Resolución N.º 1234-2026-PRONABEC",
          "docParas": [
            "Yo, KEVIN QUISPE MAMANI, identificado con DNI 74581236, me comprometo a cumplir con las obligaciones establecidas en el reglamento de la beca, así como a mantener un rendimiento académico satisfactorio durante todo el periodo de vigencia.",
            "Declaro conocer que el incumplimiento de las obligaciones señaladas podrá generar la suspensión o el retiro de la beca, conforme a la normativa vigente.",
            "Asimismo, autorizo el tratamiento de mis datos personales para los fines vinculados a la gestión de la beca."
          ],
          "actions": [
            {
              "text": "Descargar PDF",
              "icon": "bi-download",
              "style": "btn-pb btn-outline"
            },
            {
              "text": "Aceptar compromiso",
              "icon": "bi-check2",
              "style": "btn-pb",
              "toast": "Compromiso aceptado"
            }
          ]
        },
        {
          "key": "compromiso-peru-local",
          "title": "Compromiso · Sede local",
          "sub": "Declaración para becarios de sede regional",
          "kind": "viewer",
          "docTitle": "COMPROMISO DEL BECARIO — SEDE LOCAL",
          "docSub": "Beca Permanencia · Modalidad presencial",
          "docParas": [
            "El presente compromiso corresponde a los beneficiarios que desarrollan sus estudios en sedes regionales de PRONABEC.",
            "El becario se compromete a participar de las actividades de acompañamiento académico programadas por la sede local."
          ],
          "actions": [
            {
              "text": "Descargar PDF",
              "icon": "bi-download",
              "style": "btn-pb btn-outline"
            }
          ]
        },
        {
          "key": "compromiso-peru-ext",
          "title": "Compromiso · Extranjero",
          "sub": "Declaración para becarios en el exterior",
          "kind": "viewer",
          "docTitle": "COMPROMISO DEL BECARIO — EXTRANJERO",
          "docSub": "Beca Internacional · Modalidad posgrado",
          "docParas": [
            "El becario que realiza estudios en el extranjero se compromete a retornar al país y prestar servicios según lo establecido en las bases de la convocatoria.",
            "Deberá remitir periódicamente la documentación académica que acredite su avance."
          ],
          "actions": [
            {
              "text": "Descargar PDF",
              "icon": "bi-download",
              "style": "btn-pb btn-outline"
            }
          ]
        }
      ]
    },
    {
      "id": "perfil-usuario",
      "navOrder": 2,
      "name": "Mi perfil",
      "icon": "bi-person-vcard",
      "group": "Perfil",
      "desc": "Datos personales, académicos, de residencia, de la subvención y accesos directos.",
      "entry": "mi-perfil",
      "screens": [
        {
          "key": "mi-perfil",
          "title": "Mi perfil",
          "sub": "Resumen de tu información",
          "kind": "detail",
          "avatar": true,
          "badge": {
            "text": "ACTIVO",
            "color": "green"
          },
          "rows": [
            {
              "label": "DNI",
              "value": "74581236"
            },
            {
              "label": "Correo",
              "value": "kquispe@pronabec.gob.pe"
            },
            {
              "label": "Celular",
              "value": "+51 987 654 321"
            },
            {
              "label": "Beca",
              "value": "Beca Permanencia"
            },
            {
              "label": "Carrera",
              "value": "Ingeniería de Sistemas"
            }
          ],
          "tabs": [
            {
              "label": "Datos de beca",
              "href": "mi-perfil-datos-beca.html"
            },
            {
              "label": "Académico",
              "href": "mi-perfil-contacto-academico.html"
            },
            {
              "label": "Residencia",
              "href": "mi-perfil-residencia.html"
            },
            {
              "label": "Subvención",
              "href": "mi-perfil-subvencion.html"
            },
            {
              "label": "Beneficios",
              "href": "mi-perfil-beneficios.html"
            },
            {
              "label": "Calendario",
              "href": "mi-perfil-calendario-academico.html"
            }
          ],
          "actions": [
            {
              "text": "Actualizar perfil",
              "href": "actualizar-perfil.html",
              "style": "btn-pb"
            },
            {
              "text": "Accesos directos",
              "href": "accesos-directos.html",
              "style": "btn-pb btn-outline",
              "icon": "bi-link-45deg"
            }
          ]
        },
        {
          "key": "mi-perfil-datos-beca",
          "title": "Datos de la beca",
          "sub": "Solo lectura · gestionado por PRONABEC",
          "kind": "form",
          "sections": [
            {
              "title": "Beca",
              "fields": [
                {
                  "label": "Tipo de beca",
                  "value": "Beca Permanencia",
                  "readonly": true
                },
                {
                  "label": "Modalidad",
                  "value": "Pregrado",
                  "readonly": true
                },
                {
                  "label": "Convocatoria",
                  "value": "2024-II",
                  "readonly": true
                },
                {
                  "label": "Estado",
                  "value": "ACTIVO",
                  "readonly": true
                },
                {
                  "label": "Fecha de inicio",
                  "value": "01/03/2025",
                  "readonly": true
                },
                {
                  "label": "Fecha de fin",
                  "value": "31/12/2026",
                  "readonly": true
                }
              ]
            },
            {
              "title": "Institución",
              "fields": [
                {
                  "label": "Universidad",
                  "value": "Universidad Nacional de San Marcos",
                  "readonly": true
                },
                {
                  "label": "Carrera",
                  "value": "Ingeniería de Sistemas",
                  "readonly": true
                },
                {
                  "label": "Sede",
                  "value": "Lima",
                  "readonly": true
                }
              ]
            }
          ],
          "note": "Si algún dato es incorrecto, presenta una solicitud de actualización.",
          "actions": [
            {
              "text": "Solicitar actualización",
              "href": "credito/generar-solicitud.html",
              "style": "btn-pb btn-outline"
            }
          ]
        },
        {
          "key": "mi-perfil-contacto-academico",
          "title": "Datos académicos y de contacto",
          "sub": "Mantén tus datos actualizados",
          "kind": "form",
          "sections": [
            {
              "title": "Contacto",
              "fields": [
                {
                  "label": "Correo electrónico",
                  "value": "kquispe@pronabec.gob.pe",
                  "type": "email",
                  "required": true
                },
                {
                  "label": "Correo alternativo",
                  "value": "jc.quispe@gmail.com",
                  "type": "email"
                },
                {
                  "label": "Celular",
                  "value": "+51 987 654 321",
                  "type": "tel",
                  "required": true
                },
                {
                  "label": "Teléfono fijo",
                  "value": "(01) 456-7890",
                  "type": "tel"
                }
              ]
            },
            {
              "title": "Datos académicos",
              "fields": [
                {
                  "label": "Universidad",
                  "value": "UNMSM",
                  "type": "select",
                  "options": [
                    "UNMSM",
                    "PUCP",
                    "UNI",
                    "UPC"
                  ]
                },
                {
                  "label": "Carrera",
                  "value": "Ingeniería de Sistemas",
                  "readonly": true
                },
                {
                  "label": "Ciclo actual",
                  "value": "VI",
                  "type": "select",
                  "options": [
                    "IV",
                    "V",
                    "VI",
                    "VII",
                    "VIII"
                  ]
                },
                {
                  "label": "Código de alumno",
                  "value": "20201234",
                  "readonly": true
                }
              ]
            }
          ],
          "submit": "Guardar cambios"
        },
        {
          "key": "mi-perfil-residencia",
          "title": "Datos de residencia",
          "sub": "Dirección donde resides durante el periodo académico",
          "kind": "form",
          "sections": [
            {
              "title": "Ubicación",
              "fields": [
                {
                  "label": "Departamento",
                  "value": "LIMA",
                  "type": "select",
                  "options": [
                    "LIMA",
                    "AREQUIPA",
                    "CUSCO",
                    "LA LIBERTAD"
                  ]
                },
                {
                  "label": "Provincia",
                  "value": "LIMA",
                  "type": "select",
                  "options": [
                    "LIMA",
                    "CAÑETE",
                    "HUARAL"
                  ]
                },
                {
                  "label": "Distrito",
                  "value": "SAN MIGUEL",
                  "type": "select",
                  "options": [
                    "SAN MIGUEL",
                    "PUEBLO LIBRE",
                    "MAGDALENA"
                  ]
                },
                {
                  "label": "Dirección",
                  "value": "Av. Universitaria 1801",
                  "required": true
                },
                {
                  "label": "Referencia",
                  "value": "Frente al campus universitario"
                }
              ]
            },
            {
              "title": "Contacto de emergencia",
              "fields": [
                {
                  "label": "Nombre completo",
                  "value": "María Mamani Quispe",
                  "required": true
                },
                {
                  "label": "Parentesco",
                  "value": "Madre",
                  "type": "select",
                  "options": [
                    "Madre",
                    "Padre",
                    "Hermano(a)",
                    "Tutor"
                  ]
                },
                {
                  "label": "Celular",
                  "value": "+51 912 345 678",
                  "type": "tel",
                  "required": true
                }
              ]
            }
          ],
          "submit": "Guardar dirección"
        },
        {
          "key": "mi-perfil-subvencion",
          "title": "Datos de la subvención",
          "sub": "Monto y modalidad asignada",
          "kind": "detail",
          "rows": [
            {
              "label": "Tipo de subvención",
              "value": "Subvención de manutención"
            },
            {
              "label": "Monto mensual",
              "value": "S/ 1,150.00"
            },
            {
              "label": "Modalidad de pago",
              "value": "Depósito en cuenta bancaria"
            },
            {
              "label": "Banco",
              "value": "Banco de la Nación"
            },
            {
              "label": "Cuenta",
              "value": "**** **** 4821"
            },
            {
              "label": "Periodicidad",
              "value": "Mensual"
            },
            {
              "label": "Próximo pago",
              "value": "15/12/2026"
            },
            {
              "label": "Estado",
              "value": "Habilitado"
            }
          ],
          "actions": [
            {
              "text": "Ver cronograma de pagos",
              "href": "../credito/cronograma-pagos.html",
              "style": "btn-pb"
            }
          ]
        },
        {
          "key": "mi-perfil-beneficios",
          "title": "Mis beneficios",
          "sub": "Beneficios adicionales asignados",
          "kind": "list",
          "items": [
            {
              "title": "Seguro médico Multired",
              "sub": "Vigente hasta 31/12/2026",
              "icon": "bi-heart-pulse",
              "color": "green",
              "badge": {
                "text": "Activo",
                "color": "green"
              },
              "href": "../beneficios/seguro-multired.html"
            },
            {
              "title": "Beneficio de alojamiento",
              "sub": "No asignado",
              "icon": "bi-house-heart",
              "color": "gray",
              "badge": {
                "text": "No aplica",
                "color": "gray"
              },
              "href": "../beneficios/alojamiento-index.html"
            },
            {
              "title": "Idioma extranjero",
              "sub": "Inglés · Nivel intermedio",
              "icon": "bi-translate",
              "color": "cyan",
              "badge": {
                "text": "En curso",
                "color": "cyan"
              },
              "href": "../beneficios/idioma-extranjero.html"
            },
            {
              "title": "Asesoría de bienestar",
              "sub": "Disponible",
              "icon": "bi-person-hearts",
              "color": "orange",
              "href": "../otros/asesor-bienestar.html"
            }
          ]
        },
        {
          "key": "mi-perfil-calendario-academico",
          "title": "Calendario académico",
          "sub": "Fechas importantes del ciclo 2026-I",
          "kind": "calendar",
          "month": "Diciembre 2026",
          "events": [
            {
              "day": 5,
              "title": "Entrega de constancia de matrícula",
              "tag": "Académico",
              "color": "blue"
            },
            {
              "day": 15,
              "title": "Pago de subvención",
              "tag": "Pagos",
              "color": "green"
            },
            {
              "day": 18,
              "title": "Vence firma del Anexo I · Apertura de cuenta",
              "tag": "Documentos",
              "color": "orange"
            },
            {
              "day": 22,
              "title": "Fin de ciclo académico",
              "tag": "Académico",
              "color": "cyan"
            }
          ]
        },
        {
          "key": "mi-perfil-programacion-academica",
          "title": "Programación académica",
          "sub": "Cursos matriculados en el ciclo",
          "kind": "table",
          "chips": [
            "2026-I",
            "2025-II",
            "2025-I"
          ],
          "head": [
            "Curso",
            "Créditos",
            "Docente",
            "Horario"
          ],
          "rows": [
            [
              "Ingeniería de Software II",
              "4",
              "R. Salazar",
              "Lun/Mié 08:00"
            ],
            [
              "Base de Datos II",
              "4",
              "M. Torres",
              "Mar/Jue 10:00"
            ],
            [
              "Redes de Computadoras",
              "3",
              "L. Chávez",
              "Vie 14:00"
            ],
            [
              "Investigación de Operaciones",
              "3",
              "P. Ríos",
              "Lun 16:00"
            ],
            [
              "Ética Profesional",
              "2",
              "C. Vega",
              "Mié 16:00"
            ]
          ],
          "summary": "Total: 16 créditos · 5 cursos"
        },
        {
          "key": "mi-perfil-manutencion",
          "title": "Manutención",
          "sub": "Registro de manutención del periodo",
          "kind": "info",
          "icon": "bi-cup-hot",
          "text": "El servicio de manutención se gestiona a través de tu institución. Consulta con la oficina de bienestar universitario para conocer el estado de tu asignación.",
          "action": {
            "text": "Contactar a mi universidad",
            "href": "../otros/asesor-bienestar.html"
          }
        },
        {
          "key": "mi-perfil-representante",
          "title": "Actualización del representante",
          "sub": "Becarios menores de edad",
          "kind": "form",
          "alert": {
            "type": "info",
            "icon": "bi-info-circle-fill",
            "title": "Solo para menores de edad",
            "text": "Este formulario aplica si el beneficiario es menor de 18 años."
          },
          "sections": [
            {
              "title": "Datos del representante",
              "fields": [
                {
                  "label": "Nombres y apellidos",
                  "value": "Rosa Elena Quispe Huamán",
                  "required": true
                },
                {
                  "label": "DNI",
                  "value": "40123456",
                  "required": true
                },
                {
                  "label": "Parentesco",
                  "value": "Madre",
                  "type": "select",
                  "options": [
                    "Madre",
                    "Padre",
                    "Tutor legal"
                  ]
                },
                {
                  "label": "Celular",
                  "value": "+51 987 111 222",
                  "type": "tel",
                  "required": true
                },
                {
                  "label": "Correo",
                  "value": "rosa.quispe@gmail.com",
                  "type": "email"
                },
                {
                  "label": "Dirección",
                  "value": "Jr. Los Álamos 456, San Miguel"
                }
              ]
            }
          ],
          "submit": "Actualizar representante"
        },
        {
          "key": "actualizar-perfil",
          "title": "Actualizar perfil",
          "sub": "Edita tu información de contacto",
          "kind": "form",
          "sections": [
            {
              "title": "Datos personales",
              "fields": [
                {
                  "label": "Nombres",
                  "value": "KEVIN",
                  "readonly": true
                },
                {
                  "label": "Apellidos",
                  "value": "QUISPE MAMANI",
                  "readonly": true
                },
                {
                  "label": "DNI",
                  "value": "74581236",
                  "readonly": true
                },
                {
                  "label": "Fecha de nacimiento",
                  "value": "12/04/2004",
                  "readonly": true
                }
              ]
            },
            {
              "title": "Contacto",
              "fields": [
                {
                  "label": "Correo electrónico",
                  "value": "kquispe@pronabec.gob.pe",
                  "type": "email",
                  "required": true
                },
                {
                  "label": "Celular",
                  "value": "+51 987 654 321",
                  "type": "tel",
                  "required": true
                },
                {
                  "label": "Dirección actual",
                  "value": "Av. Universitaria 1801, San Miguel"
                }
              ]
            }
          ],
          "submit": "Guardar cambios"
        },
        {
          "key": "lista-departamento",
          "title": "Seleccionar departamento",
          "sub": "Paso 1 de 3 · Ubicación",
          "kind": "list",
          "search": true,
          "items": [
            {
              "title": "LIMA",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "AREQUIPA",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "CUSCO",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "LA LIBERTAD",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "PUNO",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "JUNÍN",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "PIURA",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "CAJAMARCA",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            }
          ]
        },
        {
          "key": "lista-provincia",
          "title": "Seleccionar provincia",
          "sub": "Paso 2 de 3 · Lima",
          "kind": "list",
          "search": true,
          "items": [
            {
              "title": "LIMA",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "CAÑETE",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "HUARAL",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "HUAROCHIRÍ",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "BARRANCA",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "OYÓN",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "CANTA",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "YAUYOS",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            }
          ]
        },
        {
          "key": "lista-distrito",
          "title": "Seleccionar distrito",
          "sub": "Paso 3 de 3 · Lima",
          "kind": "list",
          "search": true,
          "items": [
            {
              "title": "SAN MIGUEL",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "PUEBLO LIBRE",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "MAGDALENA DEL MAR",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "JESÚS MARÍA",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "LINCE",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "SAN ISIDRO",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "MIRAFLORES",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            },
            {
              "title": "LA VICTORIA",
              "sub": "Seleccionar",
              "icon": "bi-geo-alt",
              "color": "cyan"
            }
          ]
        },
        {
          "key": "accesos-directos",
          "title": "Accesos directos",
          "sub": "Servicios rápidos de tu perfil",
          "kind": "list",
          "items": [
            {
              "title": "Mis subvenciones",
              "sub": "Consulta los montos y pagos de tu subvención",
              "icon": "bi-cash-coin",
              "color": "green",
              "href": "../beneficios/subvenciones-reporte.html"
            },
            {
              "title": "Mis actividades",
              "sub": "Actividades de acompañamiento y talleres",
              "icon": "bi-calendar-event",
              "color": "blue",
              "badge": {
                "text": "Condicional",
                "color": "gray"
              },
              "href": "../otros/actividad.html"
            },
            {
              "title": "Mensaje a tu asesor de bienestar",
              "sub": "Escríbele directamente a tu asesor",
              "icon": "bi-chat-heart",
              "color": "orange",
              "href": "../escribenos/mensaje-asesor.html"
            },
            {
              "title": "Datos de mis asesores",
              "sub": "Contacto de tu asesor asignado",
              "icon": "bi-person-badge",
              "color": "cyan",
              "href": "../otros/asesor-bienestar.html"
            },
            {
              "title": "Consulta clave de firma electrónica",
              "sub": "¿Olvidaste tu clave de firma?",
              "icon": "bi-key",
              "color": "magenta",
              "href": "clave-firma.html"
            },
            {
              "title": "Recuperar clave de correo",
              "sub": "Restablece el acceso a tu correo institucional",
              "icon": "bi-envelope-at",
              "color": "blue",
              "href": "../inbox/reestablecer-correo.html"
            },
            {
              "title": "¿Qué es el Compromiso de Servicio al Perú?",
              "sub": "Conoce tus obligaciones con el país",
              "icon": "bi-flag",
              "color": "cyan",
              "href": "https://www.pronabec.gob.pe/compromiso-de-servicio-al-peru/"
            },
            {
              "title": "Norma que regula las disposiciones para el beneficiario",
              "sub": "Reglamento y normativa de la beca",
              "icon": "bi-journal-text",
              "color": "gray",
              "href": "https://www.gob.pe/institucion/pronabec/informes-publicaciones/2889866-norma-que-regula-las-disposiciones-para-el-beneficiario-de-becas-del-pronabec"
            },
            {
              "title": "Mesa de Partes Digital",
              "sub": "Presenta documentos de forma virtual",
              "icon": "bi-send",
              "color": "green",
              "href": "https://mesadepartes.pronabec.gob.pe/"
            }
          ]
        },
        {
          "key": "clave-firma",
          "title": "Consulta clave de firma",
          "sub": "Firma electrónica del beneficiario",
          "kind": "info",
          "icon": "bi-key",
          "text": "Tu clave de firma electrónica es personal e intransferible. Si no la recuerdas, puedes restablecerla desde el portal de firma digital o solicitando apoyo a tu asesor de bienestar.",
          "action": {
            "text": "Volver a Mi perfil",
            "href": "mi-perfil.html"
          }
        }
      ]
    },
    {
      "id": "credito",
      "navOrder": 3,
      "name": "Mi crédito",
      "icon": "bi-wallet2",
      "group": "Crédito",
      "desc": "Estado de cuenta, cronograma, solicitudes, renovación y suspensión.",
      "entry": "estado-cuenta",
      "screens": [
        {
          "key": "generar-solicitud",
          "title": "Generar solicitud",
          "sub": "Crédito educativo · Paso 1 de 4",
          "kind": "wizard",
          "step": 1,
          "total": 4,
          "steps": [
            "Tipo de solicitud",
            "Datos",
            "Documentos",
            "Confirmación"
          ],
          "sections": [
            {
              "title": "¿Qué deseas solicitar?",
              "fields": [
                {
                  "label": "Tipo de solicitud",
                  "value": "Actualización de datos",
                  "type": "select",
                  "options": [
                    "Actualización de datos",
                    "Ampliación de crédito",
                    "Renovación",
                    "Suspensión",
                    "Reembolso"
                  ]
                },
                {
                  "label": "Motivo",
                  "value": "Cambio de domicilio",
                  "type": "textarea",
                  "placeholder": "Describe brevemente el motivo"
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "estado-cuenta",
          "title": "Estado de cuenta",
          "sub": "Crédito educativo · Pregrado",
          "kind": "status",
          "balance": {
            "label": "Saldo pendiente",
            "value": "S/ 4,320.00",
            "meta": "8 cuotas restantes"
          },
          "kpis": [
            {
              "icon": "bi-arrow-down-circle",
              "label": "Pagado",
              "value": "S/ 5,750",
              "meta": "10 cuotas",
              "color": "green"
            },
            {
              "icon": "bi-arrow-up-circle",
              "label": "Pendiente",
              "value": "S/ 4,320",
              "meta": "8 cuotas",
              "color": "orange"
            }
          ],
          "items": [
            {
              "title": "Cuota 11 de 18",
              "sub": "S/ 540 · vence 15 dic 2026",
              "icon": "bi-calendar-check",
              "color": "orange",
              "badge": {
                "text": "Por vencer",
                "color": "orange"
              }
            },
            {
              "title": "Cuota 10 de 18",
              "sub": "S/ 540 · pagado 15 nov 2026",
              "icon": "bi-check2-circle",
              "color": "green",
              "badge": {
                "text": "Pagado",
                "color": "green"
              }
            },
            {
              "title": "Cuota 9 de 18",
              "sub": "S/ 540 · pagado 15 oct 2026",
              "icon": "bi-check2-circle",
              "color": "green",
              "badge": {
                "text": "Pagado",
                "color": "green"
              }
            }
          ],
          "action": {
            "text": "Ver cronograma completo",
            "href": "cronograma-pagos.html"
          }
        },
        {
          "key": "estado-cuenta-c18",
          "title": "Estado de cuenta · C18",
          "sub": "Crédito educativo · Convocatoria 2018",
          "kind": "status",
          "balance": {
            "label": "Saldo pendiente",
            "value": "S/ 2,160.00",
            "meta": "4 cuotas restantes"
          },
          "kpis": [
            {
              "icon": "bi-arrow-down-circle",
              "label": "Pagado",
              "value": "S/ 7,560",
              "meta": "14 cuotas",
              "color": "green"
            },
            {
              "icon": "bi-arrow-up-circle",
              "label": "Pendiente",
              "value": "S/ 2,160",
              "meta": "4 cuotas",
              "color": "orange"
            }
          ],
          "items": [
            {
              "title": "Cuota 15 de 18",
              "sub": "S/ 540 · vence 15 dic 2026",
              "icon": "bi-calendar-check",
              "color": "orange",
              "badge": {
                "text": "Por vencer",
                "color": "orange"
              }
            },
            {
              "title": "Cuota 14 de 18",
              "sub": "S/ 540 · pagado 15 nov 2026",
              "icon": "bi-check2-circle",
              "color": "green",
              "badge": {
                "text": "Pagado",
                "color": "green"
              }
            }
          ],
          "action": {
            "text": "Ver cronograma",
            "href": "cronograma-pagos-c18.html"
          }
        },
        {
          "key": "estado-cuenta-talento",
          "title": "Estado de cuenta · Talento",
          "sub": "Beca Talento · Crédito",
          "kind": "status",
          "balance": {
            "label": "Saldo pendiente",
            "value": "S/ 6,480.00",
            "meta": "12 cuotas restantes"
          },
          "kpis": [
            {
              "icon": "bi-arrow-down-circle",
              "label": "Pagado",
              "value": "S/ 2,160",
              "meta": "4 cuotas",
              "color": "green"
            },
            {
              "icon": "bi-arrow-up-circle",
              "label": "Pendiente",
              "value": "S/ 6,480",
              "meta": "12 cuotas",
              "color": "orange"
            }
          ],
          "items": [
            {
              "title": "Cuota 5 de 18",
              "sub": "S/ 540 · vence 15 dic 2026",
              "icon": "bi-calendar-check",
              "color": "orange",
              "badge": {
                "text": "Por vencer",
                "color": "orange"
              }
            }
          ],
          "action": {
            "text": "Ver cronograma",
            "href": "cronograma-pagos-talento.html"
          }
        },
        {
          "key": "cronograma-pagos",
          "title": "Cronograma de pagos",
          "sub": "18 cuotas · Pregrado",
          "kind": "table",
          "head": [
            "N.º",
            "Vencimiento",
            "Monto",
            "Estado"
          ],
          "rows": [
            [
              "10",
              "15/11/2026",
              "S/ 540.00",
              "Pagado"
            ],
            [
              "11",
              "15/12/2026",
              "S/ 540.00",
              "Por vencer"
            ],
            [
              "12",
              "15/01/2027",
              "S/ 540.00",
              "Pendiente"
            ],
            [
              "13",
              "15/02/2027",
              "S/ 540.00",
              "Pendiente"
            ],
            [
              "14",
              "15/03/2027",
              "S/ 540.00",
              "Pendiente"
            ],
            [
              "15",
              "15/04/2027",
              "S/ 540.00",
              "Pendiente"
            ]
          ],
          "summary": "Cuota mensual: S/ 540.00 · Total: S/ 9,720.00"
        },
        {
          "key": "cronograma-pagos-c18",
          "title": "Cronograma · C18",
          "sub": "18 cuotas · Convocatoria 2018",
          "kind": "table",
          "head": [
            "N.º",
            "Vencimiento",
            "Monto",
            "Estado"
          ],
          "rows": [
            [
              "14",
              "15/11/2026",
              "S/ 540.00",
              "Pagado"
            ],
            [
              "15",
              "15/12/2026",
              "S/ 540.00",
              "Por vencer"
            ],
            [
              "16",
              "15/01/2027",
              "S/ 540.00",
              "Pendiente"
            ],
            [
              "17",
              "15/02/2027",
              "S/ 540.00",
              "Pendiente"
            ],
            [
              "18",
              "15/03/2027",
              "S/ 540.00",
              "Pendiente"
            ]
          ],
          "summary": "Cuota mensual: S/ 540.00"
        },
        {
          "key": "cronograma-pagos-talento",
          "title": "Cronograma · Talento",
          "sub": "18 cuotas · Beca Talento",
          "kind": "table",
          "head": [
            "N.º",
            "Vencimiento",
            "Monto",
            "Estado"
          ],
          "rows": [
            [
              "4",
              "15/11/2026",
              "S/ 540.00",
              "Pagado"
            ],
            [
              "5",
              "15/12/2026",
              "S/ 540.00",
              "Por vencer"
            ],
            [
              "6",
              "15/01/2027",
              "S/ 540.00",
              "Pendiente"
            ]
          ],
          "summary": "Cuota mensual: S/ 540.00"
        },
        {
          "key": "renovacion-credito",
          "title": "Renovación de crédito",
          "sub": "Paso 1 de 3 · Requisitos",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Requisitos",
            "Documentos",
            "Confirmar"
          ],
          "sections": [
            {
              "title": "Requisitos de renovación",
              "fields": [
                {
                  "label": "Promedio ponderado",
                  "value": "16.4",
                  "readonly": true
                },
                {
                  "label": "Créditos aprobados",
                  "value": "16 / 16",
                  "readonly": true
                },
                {
                  "label": "Matrícula vigente",
                  "value": "Sí",
                  "readonly": true
                },
                {
                  "label": "Observaciones",
                  "value": "Sin observaciones",
                  "readonly": true
                }
              ]
            }
          ],
          "checklist": [
            "Estar matriculado en el ciclo actual",
            "Mantener promedio mínimo de 14",
            "No tener deudas pendientes",
            "Firmar declaración jurada"
          ],
          "next": "Continuar"
        },
        {
          "key": "renovacion-continuidad",
          "title": "Renovación · Continuidad",
          "sub": "Paso 1 de 3 · Continuidad de estudios",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Datos",
            "Documentos",
            "Confirmar"
          ],
          "sections": [
            {
              "title": "Continuidad de estudios",
              "fields": [
                {
                  "label": "Ciclo a renovar",
                  "value": "VII",
                  "type": "select",
                  "options": [
                    "V",
                    "VI",
                    "VII",
                    "VIII"
                  ]
                },
                {
                  "label": "Universidad",
                  "value": "UNMSM",
                  "readonly": true
                },
                {
                  "label": "Constancia de matrícula",
                  "value": "Adjuntar",
                  "type": "file"
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "renovacion-talento",
          "title": "Renovación · Talento",
          "sub": "Paso 1 de 3 · Beca Talento",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Datos",
            "Documentos",
            "Confirmar"
          ],
          "sections": [
            {
              "title": "Renovación Beca Talento",
              "fields": [
                {
                  "label": "Promedio",
                  "value": "16.4",
                  "readonly": true
                },
                {
                  "label": "Ciclo",
                  "value": "VI",
                  "readonly": true
                },
                {
                  "label": "Modalidad",
                  "value": "Presencial",
                  "readonly": true
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "suspension-credito",
          "title": "Suspensión de crédito",
          "sub": "Solicita la suspensión temporal",
          "kind": "form",
          "alert": {
            "type": "warn",
            "icon": "bi-exclamation-triangle-fill",
            "title": "Antes de continuar",
            "text": "La suspensión del crédito puede afectar tu continuidad como becario. Revisa las condiciones."
          },
          "sections": [
            {
              "title": "Datos de la solicitud",
              "fields": [
                {
                  "label": "Motivo",
                  "value": "Salud",
                  "type": "select",
                  "options": [
                    "Salud",
                    "Económico",
                    "Familiar",
                    "Académico",
                    "Otro"
                  ]
                },
                {
                  "label": "Periodo de suspensión",
                  "value": "2027-I",
                  "type": "select",
                  "options": [
                    "2026-II",
                    "2027-I",
                    "2027-II"
                  ]
                },
                {
                  "label": "Sustento",
                  "value": "Adjunta el documento que sustente tu solicitud",
                  "type": "file"
                },
                {
                  "label": "Detalle",
                  "value": "Describe el motivo de tu solicitud",
                  "type": "textarea"
                }
              ]
            }
          ],
          "submit": "Enviar solicitud"
        },
        {
          "key": "ficha-socioeconomica",
          "title": "Ficha socioeconómica",
          "sub": "Paso 1 de 5 · Datos del hogar",
          "kind": "wizard",
          "step": 1,
          "total": 5,
          "steps": [
            "Hogar",
            "Ingresos",
            "Vivienda",
            "Servicios",
            "Confirmar"
          ],
          "sections": [
            {
              "title": "Composición familiar",
              "fields": [
                {
                  "label": "N.º de integrantes",
                  "value": "4",
                  "type": "number"
                },
                {
                  "label": "Ingreso mensual del hogar",
                  "value": "S/ 1,800",
                  "type": "number"
                },
                {
                  "label": "¿Recibe otra subvención?",
                  "value": "No",
                  "type": "select",
                  "options": [
                    "Sí",
                    "No"
                  ]
                },
                {
                  "label": "Ocupación del jefe de hogar",
                  "value": "Comerciante"
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "aceptacion-credito",
          "title": "Aceptación de crédito",
          "sub": "Revisa y acepta las condiciones",
          "kind": "viewer",
          "docTitle": "CONTRATO DE CRÉDITO EDUCATIVO",
          "docSub": "Resolución N.º 0456-2026-PRONABEC",
          "docParas": [
            "El presente contrato regula las condiciones del crédito educativo otorgado al beneficiario para financiar sus estudios de pregrado.",
            "El beneficiario se compromete a devolver el monto otorgado en 18 cuotas mensuales, según el cronograma adjunto.",
            "La tasa de interés aplicable es la establecida en las bases de la convocatoria vigente."
          ],
          "actions": [
            {
              "text": "Aceptar y firmar",
              "icon": "bi-pen",
              "style": "btn-pb",
              "href": "firma-documentos-credito.html"
            }
          ]
        },
        {
          "key": "aceptacion-ampliacion",
          "title": "Aceptación de ampliación",
          "sub": "Ampliación del crédito educativo",
          "kind": "viewer",
          "docTitle": "ADENDA DE AMPLIACIÓN DE CRÉDITO",
          "docSub": "Resolución N.º 0789-2026-PRONABEC",
          "docParas": [
            "Mediante la presente adenda se amplía el monto del crédito educativo otorgado, conforme a la solicitud aprobada.",
            "Las demás cláusulas del contrato original permanecen vigentes."
          ],
          "actions": [
            {
              "text": "Aceptar y firmar",
              "icon": "bi-pen",
              "style": "btn-pb",
              "href": "firma-documentos-credito.html"
            }
          ]
        },
        {
          "key": "firma-documentos-credito",
          "title": "Firma de documentos",
          "sub": "Crédito educativo",
          "kind": "sign",
          "doc": {
            "title": "Contrato de crédito educativo",
            "meta": "3 páginas · PDF"
          },
          "checklist": [
            "He leído y comprendo el contrato",
            "Acepto las condiciones del crédito"
          ]
        }
      ]
    },
    {
      "id": "anexos",
      "navOrder": 5,
      "name": "Documentos",
      "icon": "bi-file-earmark-text",
      "group": "Documentos",
      "desc": "Documentos obligatorios, opcionales, historial y becas internacionales.",
      "entry": "lista",
      "badge": "1",
      "screens": [
        {
          "key": "lista",
          "title": "Documentos",
          "sub": "Obligatorios, opcionales e historial",
          "kind": "list",
          "search": true,
          "chips": [
            "Todos",
            "Obligatorios",
            "Opcionales",
            "Historial",
            "Internacional"
          ],
          "groups": [
            {
              "label": "Documentos obligatorios",
              "items": [
                {
                  "title": "Anexo III · DDJJ Compromiso de matrícula",
                  "sub": "Declaración jurada de compromiso de matrícula",
                  "icon": "bi-file-earmark-check",
                  "color": "blue",
                  "badge": {
                    "text": "Pendiente",
                    "color": "orange"
                  },
                  "href": "anexo13.html"
                },
                {
                  "title": "Matrícula y notas",
                  "sub": "Ficha de matrícula y notas del ciclo",
                  "icon": "bi-journal-check",
                  "color": "cyan",
                  "href": "../otros/notas-ficha-matricula.html"
                },
                {
                  "title": "Notificación por Casilla Electrónica",
                  "sub": "Autoriza el envío de notificaciones electrónicas",
                  "icon": "bi-envelope-paper",
                  "color": "blue",
                  "href": "../notificaciones/solicitud-notificacion.html"
                },
                {
                  "title": "Declaración de compra (laptop)",
                  "sub": "Formato de adquisición de bienes",
                  "icon": "bi-laptop",
                  "color": "green",
                  "href": "dj-formato-compra.html"
                },
                {
                  "title": "Firma de Documentos de Crédito",
                  "sub": "Documentos de crédito pendientes de firma",
                  "icon": "bi-pen",
                  "color": "orange",
                  "badge": {
                    "text": "Por firmar",
                    "color": "orange"
                  },
                  "href": "../firma/firma-documentos.html"
                }
              ]
            },
            {
              "label": "Documentos opcionales",
              "items": [
                {
                  "title": "Contrato de arrendamiento",
                  "sub": "Registra o actualiza tu contrato de alquiler",
                  "icon": "bi-house-heart",
                  "color": "blue",
                  "href": "../beneficios/alojamiento-contrato-arrendamiento.html"
                },
                {
                  "title": "Seguro Multired",
                  "sub": "Seguro médico del beneficiario",
                  "icon": "bi-heart-pulse",
                  "color": "green",
                  "href": "../beneficios/seguro-multired.html"
                },
                {
                  "title": "Idioma extranjero",
                  "sub": "Solicitud del concepto del idioma extranjero",
                  "icon": "bi-translate",
                  "color": "cyan",
                  "href": "../beneficios/idioma-extranjero.html"
                },
                {
                  "title": "Renuncia a la subvención",
                  "sub": "Declaración jurada de renuncia",
                  "icon": "bi-x-circle",
                  "color": "orange",
                  "href": "../beneficios/renuncia-subvencion.html"
                },
                {
                  "title": "Reembolso de subvención",
                  "sub": "Solicitud de reembolso",
                  "icon": "bi-arrow-counterclockwise",
                  "color": "cyan",
                  "href": "../beneficios/reembolso-subvencion.html"
                },
                {
                  "title": "Anexo 9 · DDJJ Alojamiento",
                  "sub": "Declaración jurada de alojamiento",
                  "icon": "bi-house",
                  "color": "blue",
                  "href": "../beneficios/alojamiento-anexo9.html"
                }
              ]
            },
            {
              "label": "Historial",
              "items": [
                {
                  "title": "Formatos cargados",
                  "sub": "Documentos y archivos presentados",
                  "icon": "bi-folder2-open",
                  "color": "gray",
                  "href": "../interno/visor-archivo-persona.html"
                },
                {
                  "title": "Reglamento del becario",
                  "sub": "Normativa vigente de la beca",
                  "icon": "bi-journal-text",
                  "color": "gray",
                  "href": "../home/compromiso-peru.html"
                },
                {
                  "title": "Compromiso de servicio al país",
                  "sub": "Compromiso vigente del beneficiario",
                  "icon": "bi-flag",
                  "color": "cyan",
                  "href": "../otros/compromiso.html"
                }
              ]
            },
            {
              "label": "Becas internacionales",
              "items": [
                {
                  "title": "Anexo 03 · Autorización de abono en cuenta",
                  "sub": "Autorización de abono en cuenta",
                  "icon": "bi-bank",
                  "color": "blue",
                  "href": "../internacional/int-anexo3.html"
                },
                {
                  "title": "Anexo 04 · Cambio de cuenta",
                  "sub": "Cambio de cuenta bancaria",
                  "icon": "bi-credit-card-2-front",
                  "color": "cyan",
                  "href": "../internacional/int-anexo4.html"
                },
                {
                  "title": "Anexo 6 · D.J. gastos de sostenimiento",
                  "sub": "Declaración jurada de gastos",
                  "icon": "bi-cash-stack",
                  "color": "green",
                  "href": "../internacional/int-anexo6.html"
                },
                {
                  "title": "Anexo 7 · Avance académico",
                  "sub": "Declaración de avance académico",
                  "icon": "bi-graph-up-arrow",
                  "color": "cyan",
                  "href": "../internacional/int-anexo7.html"
                },
                {
                  "title": "Anexo 8 · Internacional",
                  "sub": "Declaración jurada internacional",
                  "icon": "bi-globe-americas",
                  "color": "blue",
                  "href": "../internacional/int-anexo8.html"
                },
                {
                  "title": "Constancia de matrícula",
                  "sub": "Constancia de matrícula del exterior",
                  "icon": "bi-file-earmark-arrow-up",
                  "color": "orange",
                  "href": "../internacional/constancia-matricula.html"
                },
                {
                  "title": "Ficha de matrícula y notas",
                  "sub": "Registro académico internacional",
                  "icon": "bi-journal-check",
                  "color": "cyan",
                  "href": "../internacional/ficha-matricula-notas.html"
                },
                {
                  "title": "Informe académico · Posgrado",
                  "sub": "Informe de actividades de postgrado",
                  "icon": "bi-journal-richtext",
                  "color": "blue",
                  "href": "../internacional/informe-academico-postgrado.html"
                },
                {
                  "title": "Solicitud de subvención de tesis",
                  "sub": "Subvención de proyecto de tesis postgrado",
                  "icon": "bi-mortarboard",
                  "color": "magenta",
                  "href": "../internacional/solicitud-subvencion-tesis.html"
                }
              ]
            }
          ]
        },
        {
          "key": "anexo1",
          "navGroup": "otros",
          "title": "Anexo I · Condición socioeconómica",
          "sub": "Solicitud de actualización de condición socioeconómica",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Datos",
            "Representante",
            "Firma"
          ],
          "sections": [
            {
              "title": "Datos socioeconómicos",
              "fields": [
                {
                  "label": "Nombres y apellidos",
                  "value": "KEVIN QUISPE MAMANI",
                  "readonly": true
                },
                {
                  "label": "DNI",
                  "value": "74581236",
                  "readonly": true
                },
                {
                  "label": "N.º de integrantes del hogar",
                  "value": "4",
                  "type": "number"
                },
                {
                  "label": "Ingreso mensual familiar",
                  "value": "S/ 1,800",
                  "type": "number"
                },
                {
                  "label": "¿Trabajas actualmente?",
                  "value": "No",
                  "type": "select",
                  "options": [
                    "Sí",
                    "No"
                  ]
                },
                {
                  "label": "Domicilio",
                  "value": "Av. Universitaria 1801, San Miguel"
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "anexo1-menor-representante",
          "navGroup": "otros",
          "title": "Anexo I · Representante",
          "sub": "Datos del representante legal",
          "kind": "form",
          "sections": [
            {
              "title": "Representante legal",
              "fields": [
                {
                  "label": "Nombres y apellidos",
                  "value": "Rosa Elena Quispe Huamán",
                  "required": true
                },
                {
                  "label": "DNI",
                  "value": "40123456",
                  "required": true
                },
                {
                  "label": "Parentesco",
                  "value": "Madre",
                  "type": "select",
                  "options": [
                    "Madre",
                    "Padre",
                    "Tutor legal"
                  ]
                },
                {
                  "label": "Celular",
                  "value": "+51 987 111 222",
                  "type": "tel",
                  "required": true
                }
              ]
            }
          ],
          "submit": "Guardar representante"
        },
        {
          "key": "anexo1-mostrar-representante",
          "navGroup": "otros",
          "title": "Anexo I · Representante registrado",
          "sub": "Verifica los datos",
          "kind": "detail",
          "rows": [
            {
              "label": "Nombres y apellidos",
              "value": "Rosa Elena Quispe Huamán"
            },
            {
              "label": "DNI",
              "value": "40123456"
            },
            {
              "label": "Parentesco",
              "value": "Madre"
            },
            {
              "label": "Celular",
              "value": "+51 987 111 222"
            }
          ],
          "actions": [
            {
              "text": "Continuar a firma",
              "href": "anexo1-firma.html",
              "style": "btn-pb"
            }
          ]
        },
        {
          "key": "anexo1-firma",
          "navGroup": "otros",
          "title": "Anexo I · Firma",
          "sub": "Firma del documento",
          "kind": "sign",
          "doc": {
            "title": "Anexo I · Condición socioeconómica",
            "meta": "2 páginas · PDF"
          },
          "checklist": [
            "Confirmo que los datos son verídicos"
          ]
        },
        {
          "key": "anexo2",
          "navGroup": "otros",
          "title": "Anexo I · Apertura de cuenta",
          "sub": "Solicitud de apertura o actualización de cuenta en el Banco de la Nación",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Datos",
            "Representante",
            "Firma"
          ],
          "sections": [
            {
              "title": "Datos de la cuenta",
              "fields": [
                {
                  "label": "Banco",
                  "value": "Banco de la Nación",
                  "type": "select",
                  "options": [
                    "Banco de la Nación",
                    "BCP",
                    "BBVA",
                    "Interbank"
                  ]
                },
                {
                  "label": "Tipo de cuenta",
                  "value": "Ahorros",
                  "type": "select",
                  "options": [
                    "Ahorros",
                    "Corriente"
                  ]
                },
                {
                  "label": "N.º de cuenta",
                  "value": "04-821-012345",
                  "required": true
                },
                {
                  "label": "CCI",
                  "value": "01882100012345678901",
                  "required": true
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "anexo2-menor",
          "navGroup": "otros",
          "title": "Anexo I · Menor de edad",
          "sub": "Datos del becario menor",
          "kind": "form",
          "sections": [
            {
              "title": "Datos del menor",
              "fields": [
                {
                  "label": "Nombres",
                  "value": "KEVIN",
                  "readonly": true
                },
                {
                  "label": "DNI",
                  "value": "74581236",
                  "readonly": true
                },
                {
                  "label": "Edad",
                  "value": "17",
                  "readonly": true
                }
              ]
            }
          ],
          "submit": "Continuar"
        },
        {
          "key": "anexo2-menor-representante",
          "navGroup": "otros",
          "title": "Anexo I · Representante",
          "sub": "Datos del representante legal",
          "kind": "form",
          "sections": [
            {
              "title": "Representante",
              "fields": [
                {
                  "label": "Nombres y apellidos",
                  "value": "Rosa Elena Quispe Huamán",
                  "required": true
                },
                {
                  "label": "DNI",
                  "value": "40123456",
                  "required": true
                },
                {
                  "label": "Parentesco",
                  "value": "Madre",
                  "type": "select",
                  "options": [
                    "Madre",
                    "Padre",
                    "Tutor legal"
                  ]
                }
              ]
            }
          ],
          "submit": "Guardar"
        },
        {
          "key": "anexo2-mostrar-representante",
          "navGroup": "otros",
          "title": "Anexo I · Representante registrado",
          "sub": "Verifica los datos",
          "kind": "detail",
          "rows": [
            {
              "label": "Nombres y apellidos",
              "value": "Rosa Elena Quispe Huamán"
            },
            {
              "label": "DNI",
              "value": "40123456"
            },
            {
              "label": "Parentesco",
              "value": "Madre"
            }
          ],
          "actions": [
            {
              "text": "Continuar a firma",
              "href": "anexo2-firma.html",
              "style": "btn-pb"
            }
          ]
        },
        {
          "key": "anexo2-firma",
          "navGroup": "otros",
          "title": "Anexo I · Firma",
          "sub": "Firma del documento",
          "kind": "sign",
          "doc": {
            "title": "Anexo I · Apertura de cuenta",
            "meta": "2 páginas · PDF"
          },
          "checklist": [
            "Declaro que la información es verídica"
          ]
        },
        {
          "key": "anexo3",
          "navGroup": "otros",
          "title": "Anexo 3",
          "sub": "Activación/desactivación de cuenta bancaria",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Datos",
            "Cuenta bancaria",
            "Firma"
          ],
          "sections": [
            {
              "title": "Datos del beneficiario",
              "fields": [
                {
                  "label": "Nombres y apellidos",
                  "value": "KEVIN QUISPE MAMANI",
                  "readonly": true
                },
                {
                  "label": "DNI",
                  "value": "74581236",
                  "readonly": true
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "anexo3-cuenta-bancaria",
          "navGroup": "otros",
          "title": "Anexo 3 · Cuenta bancaria",
          "sub": "Registra tu cuenta",
          "kind": "form",
          "sections": [
            {
              "title": "Datos de la cuenta",
              "fields": [
                {
                  "label": "Banco",
                  "value": "Banco de la Nación",
                  "type": "select",
                  "options": [
                    "Banco de la Nación",
                    "BCP",
                    "BBVA",
                    "Interbank"
                  ]
                },
                {
                  "label": "N.º de cuenta",
                  "value": "04-821-012345",
                  "required": true
                },
                {
                  "label": "CCI",
                  "value": "01882100012345678901",
                  "required": true
                },
                {
                  "label": "Tipo de cuenta",
                  "value": "Ahorros",
                  "type": "select",
                  "options": [
                    "Ahorros",
                    "Corriente"
                  ]
                }
              ]
            }
          ],
          "submit": "Guardar cuenta"
        },
        {
          "key": "anexo3-mostrar-representante",
          "navGroup": "otros",
          "title": "Anexo 3 · Representante",
          "sub": "Representante legal registrado",
          "kind": "detail",
          "rows": [
            {
              "label": "Nombres y apellidos",
              "value": "Rosa Elena Quispe Huamán"
            },
            {
              "label": "DNI",
              "value": "40123456"
            },
            {
              "label": "Parentesco",
              "value": "Madre"
            }
          ],
          "actions": [
            {
              "text": "Continuar a firma",
              "href": "anexo3-firma.html",
              "style": "btn-pb"
            }
          ]
        },
        {
          "key": "anexo3-firma",
          "navGroup": "otros",
          "title": "Anexo 3 · Firma",
          "sub": "Firma del documento",
          "kind": "sign",
          "doc": {
            "title": "Anexo 3 · Activación/desactivación de cuenta bancaria",
            "meta": "1 página · PDF"
          },
          "checklist": [
            "Confirmo que la cuenta me pertenece"
          ]
        },
        {
          "key": "anexo9",
          "title": "Anexo 9",
          "sub": "Declaración jurada de alojamiento",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Datos",
            "Documentos",
            "Firma"
          ],
          "sections": [
            {
              "title": "Datos del alojamiento",
              "fields": [
                {
                  "label": "Tipo de alojamiento",
                  "value": "Arrendamiento",
                  "type": "select",
                  "options": [
                    "Arrendamiento",
                    "Familiar",
                    "Residencia universitaria"
                  ]
                },
                {
                  "label": "Dirección",
                  "value": "Jr. Los Álamos 456, San Miguel"
                },
                {
                  "label": "Monto mensual",
                  "value": "S/ 450",
                  "type": "number"
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "anexo13",
          "title": "Anexo 13",
          "sub": "Declaración jurada de compromiso",
          "kind": "wizard",
          "step": 1,
          "total": 2,
          "steps": [
            "Datos",
            "Firma"
          ],
          "sections": [
            {
              "title": "Declaración",
              "fields": [
                {
                  "label": "Declaración",
                  "value": "Me comprometo a cumplir con las obligaciones de la beca",
                  "type": "textarea"
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "anexo13-2",
          "title": "Anexo 13 · Datos",
          "sub": "Datos complementarios",
          "kind": "form",
          "sections": [
            {
              "title": "Información",
              "fields": [
                {
                  "label": "Institución",
                  "value": "UNMSM",
                  "readonly": true
                },
                {
                  "label": "Periodo",
                  "value": "2026-I",
                  "readonly": true
                },
                {
                  "label": "Observación",
                  "value": "",
                  "type": "textarea"
                }
              ]
            }
          ],
          "submit": "Guardar"
        },
        {
          "key": "ia-nexo5",
          "title": "Anexo 5 · Internacional",
          "sub": "Declaración de estudios en el exterior",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Datos",
            "Documentos",
            "Firma"
          ],
          "sections": [
            {
              "title": "Datos del programa",
              "fields": [
                {
                  "label": "País de destino",
                  "value": "España",
                  "type": "select",
                  "options": [
                    "España",
                    "Chile",
                    "México",
                    "Estados Unidos"
                  ]
                },
                {
                  "label": "Universidad",
                  "value": "Universidad de Barcelona"
                },
                {
                  "label": "Programa",
                  "value": "Maestría en Gestión Pública"
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "ia-nexo6",
          "title": "Anexo 6 · Internacional",
          "sub": "Declaración de retorno al país",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Datos",
            "Documentos",
            "Firma"
          ],
          "sections": [
            {
              "title": "Compromiso de retorno",
              "fields": [
                {
                  "label": "Fecha de retorno",
                  "value": "15/07/2027",
                  "type": "date"
                },
                {
                  "label": "Entidad donde prestará servicios",
                  "value": "MIMP"
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "ia-nexo7",
          "title": "Anexo 7 · Internacional",
          "sub": "Declaración de avance académico",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Datos",
            "Documentos",
            "Firma"
          ],
          "sections": [
            {
              "title": "Avance académico",
              "fields": [
                {
                  "label": "Periodo reportado",
                  "value": "2026-II"
                },
                {
                  "label": "Créditos aprobados",
                  "value": "18",
                  "type": "number"
                },
                {
                  "label": "Promedio",
                  "value": "17.2",
                  "type": "number"
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "dj-formato-compra",
          "title": "Declaración de compra",
          "sub": "Formato de adquisición de bienes",
          "kind": "form",
          "sections": [
            {
              "title": "Datos de la compra",
              "fields": [
                {
                  "label": "Proveedor",
                  "value": "Librería Época E.I.R.L.",
                  "required": true
                },
                {
                  "label": "RUC",
                  "value": "20512345678",
                  "required": true
                },
                {
                  "label": "Monto",
                  "value": "S/ 350.00",
                  "type": "number",
                  "required": true
                },
                {
                  "label": "Descripción",
                  "value": "Materiales de estudio",
                  "type": "textarea"
                },
                {
                  "label": "Comprobante",
                  "value": "Adjuntar boleta o factura",
                  "type": "file"
                }
              ]
            }
          ],
          "submit": "Registrar compra"
        }
      ]
    },
    {
      "id": "beneficios",
      "name": "Beneficios y subvenciones",
      "icon": "bi-gift",
      "group": "Documentos",
      "desc": "Alojamiento, arrendamiento, idioma, seguro y subvenciones.",
      "entry": "alojamiento-index",
      "nav": false,
      "navGroup": "anexos",
      "screens": [
        {
          "key": "alojamiento-index",
          "title": "Beneficio de alojamiento",
          "sub": "Estado de tu beneficio",
          "kind": "dashboard",
          "hero": {
            "eyebrow": "Beneficio de alojamiento",
            "title": "Solicitud en revisión",
            "text": "Tu solicitud fue registrada el 02 dic 2026"
          },
          "alerts": [
            {
              "type": "info",
              "icon": "bi-info-circle-fill",
              "title": "Documento pendiente",
              "text": "Falta adjuntar el contrato de arrendamiento",
              "href": "alojamiento-registro-contrato.html"
            }
          ],
          "quick": [
            {
              "icon": "bi-file-earmark-plus",
              "label": "Anexo 7",
              "href": "alojamiento-anexo07.html"
            },
            {
              "icon": "bi-file-earmark-check",
              "label": "Anexo 9",
              "href": "alojamiento-anexo9.html"
            },
            {
              "icon": "bi-house",
              "label": "Contrato",
              "href": "alojamiento-registro-contrato.html"
            },
            {
              "icon": "bi-calendar-x",
              "label": "Fin contrato",
              "href": "alojamiento-fecha-fin-contrato.html"
            }
          ],
          "items": [
            {
              "title": "Solicitud registrada",
              "sub": "02 dic 2026 · En revisión",
              "icon": "bi-send-check",
              "color": "orange",
              "badge": {
                "text": "En revisión",
                "color": "orange"
              }
            },
            {
              "title": "Anexo 7 enviado",
              "sub": "28 nov 2026 · Aprobado",
              "icon": "bi-check2-circle",
              "color": "green",
              "badge": {
                "text": "Aprobado",
                "color": "green"
              }
            }
          ]
        },
        {
          "key": "alojamiento-anexo07",
          "title": "Anexo 7 · Alojamiento",
          "sub": "Declaración de alojamiento",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Datos",
            "Documentos",
            "Firma"
          ],
          "sections": [
            {
              "title": "Datos del alojamiento",
              "fields": [
                {
                  "label": "Dirección",
                  "value": "Jr. Los Álamos 456, San Miguel",
                  "required": true
                },
                {
                  "label": "Tipo",
                  "value": "Arrendamiento",
                  "type": "select",
                  "options": [
                    "Arrendamiento",
                    "Familiar",
                    "Residencia universitaria"
                  ]
                },
                {
                  "label": "Monto mensual",
                  "value": "S/ 450",
                  "type": "number"
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "alojamiento-anexo9",
          "title": "Anexo 9 · Alojamiento",
          "sub": "Declaración jurada",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Datos",
            "Documentos",
            "Firma"
          ],
          "sections": [
            {
              "title": "Datos",
              "fields": [
                {
                  "label": "Dirección",
                  "value": "Jr. Los Álamos 456, San Miguel"
                },
                {
                  "label": "Arrendador",
                  "value": "Carlos Mendoza Ríos"
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "alojamiento-anexo9-datos",
          "title": "Anexo 9 · Datos",
          "sub": "Completa los datos del arrendador",
          "kind": "form",
          "sections": [
            {
              "title": "Arrendador",
              "fields": [
                {
                  "label": "Nombres y apellidos",
                  "value": "Carlos Mendoza Ríos",
                  "required": true
                },
                {
                  "label": "DNI",
                  "value": "08765432",
                  "required": true
                },
                {
                  "label": "Celular",
                  "value": "+51 998 765 432",
                  "type": "tel"
                },
                {
                  "label": "Dirección del inmueble",
                  "value": "Jr. Los Álamos 456, San Miguel"
                }
              ]
            }
          ],
          "submit": "Guardar"
        },
        {
          "key": "alojamiento-arrendamiento-datos",
          "title": "Datos de arrendamiento",
          "sub": "Información del contrato",
          "kind": "form",
          "sections": [
            {
              "title": "Contrato",
              "fields": [
                {
                  "label": "Inicio del contrato",
                  "value": "01/03/2026",
                  "type": "date"
                },
                {
                  "label": "Fin del contrato",
                  "value": "31/12/2026",
                  "type": "date"
                },
                {
                  "label": "Monto mensual",
                  "value": "S/ 450",
                  "type": "number"
                },
                {
                  "label": "Moneda",
                  "value": "Soles",
                  "type": "select",
                  "options": [
                    "Soles",
                    "Dólares"
                  ]
                }
              ]
            }
          ],
          "submit": "Guardar"
        },
        {
          "key": "alojamiento-contrato-arrendamiento",
          "title": "Contrato de arrendamiento",
          "sub": "Revisa el contrato registrado",
          "kind": "viewer",
          "docTitle": "CONTRATO DE ARRENDAMIENTO",
          "docSub": "Inmueble ubicado en Jr. Los Álamos 456, San Miguel",
          "docParas": [
            "El presente contrato regula el arrendamiento del inmueble destinado a vivienda del becario durante el periodo académico.",
            "El plazo del contrato es del 01/03/2026 al 31/12/2026, con una renta mensual de S/ 450.00."
          ],
          "actions": [
            {
              "text": "Descargar",
              "icon": "bi-download",
              "style": "btn-pb btn-outline"
            }
          ]
        },
        {
          "key": "alojamiento-fecha-fin-contrato",
          "title": "Fecha de fin de contrato",
          "sub": "Actualiza la vigencia",
          "kind": "form",
          "sections": [
            {
              "title": "Vigencia",
              "fields": [
                {
                  "label": "Nueva fecha de fin",
                  "value": "31/12/2027",
                  "type": "date",
                  "required": true
                },
                {
                  "label": "Motivo",
                  "value": "Renovación anual",
                  "type": "select",
                  "options": [
                    "Renovación anual",
                    "Cambio de domicilio"
                  ]
                }
              ]
            }
          ],
          "submit": "Actualizar fecha"
        },
        {
          "key": "alojamiento-registro-anexo9",
          "title": "Registrar Anexo 9",
          "sub": "Adjunta el documento firmado",
          "kind": "upload",
          "checklist": [
            "Anexo 9 firmado digitalmente",
            "Formato PDF",
            "Tamaño máximo 10 MB"
          ],
          "files": [
            {
              "name": "Anexo9_firmado.pdf",
              "meta": "1.2 MB · 12 dic 2026"
            }
          ],
          "submit": "Enviar documento"
        },
        {
          "key": "alojamiento-registro-contrato",
          "title": "Registrar contrato",
          "sub": "Adjunta el contrato de arrendamiento",
          "kind": "upload",
          "checklist": [
            "Contrato firmado por ambas partes",
            "Formato PDF",
            "Tamaño máximo 10 MB"
          ],
          "files": [],
          "submit": "Enviar contrato"
        },
        {
          "key": "alojamiento-actualiza-contrato",
          "title": "Actualizar contrato",
          "sub": "Modifica los datos del contrato vigente",
          "kind": "form",
          "sections": [
            {
              "title": "Contrato",
              "fields": [
                {
                  "label": "Inicio",
                  "value": "01/03/2026",
                  "type": "date"
                },
                {
                  "label": "Fin",
                  "value": "31/12/2027",
                  "type": "date"
                },
                {
                  "label": "Monto",
                  "value": "S/ 480",
                  "type": "number"
                },
                {
                  "label": "Documento",
                  "value": "Reemplazar archivo",
                  "type": "file"
                }
              ]
            }
          ],
          "submit": "Guardar cambios"
        },
        {
          "key": "arrendamiento",
          "title": "Arrendamiento",
          "sub": "Solicitud de beneficio de arrendamiento",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Datos",
            "Documentos",
            "Confirmar"
          ],
          "sections": [
            {
              "title": "Datos del arrendamiento",
              "fields": [
                {
                  "label": "Dirección",
                  "value": "",
                  "required": true,
                  "placeholder": "Dirección del inmueble"
                },
                {
                  "label": "Monto mensual",
                  "value": "",
                  "type": "number",
                  "required": true
                },
                {
                  "label": "Inicio",
                  "value": "",
                  "type": "date",
                  "required": true
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "idioma-extranjero",
          "title": "Idioma extranjero",
          "sub": "Beneficio de estudios de idioma",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Datos",
            "Documentos",
            "Confirmar"
          ],
          "sections": [
            {
              "title": "Datos del curso",
              "fields": [
                {
                  "label": "Idioma",
                  "value": "Inglés",
                  "type": "select",
                  "options": [
                    "Inglés",
                    "Francés",
                    "Alemán",
                    "Portugués"
                  ]
                },
                {
                  "label": "Nivel",
                  "value": "Intermedio",
                  "type": "select",
                  "options": [
                    "Básico",
                    "Intermedio",
                    "Avanzado"
                  ]
                },
                {
                  "label": "Institución",
                  "value": "ICPNA"
                },
                {
                  "label": "Horas",
                  "value": "120",
                  "type": "number"
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "seguro-multired",
          "title": "Seguro Multired",
          "sub": "Cobertura de salud del becario",
          "kind": "detail",
          "badge": {
            "text": "Vigente",
            "color": "green"
          },
          "rows": [
            {
              "label": "Asegurado",
              "value": "KEVIN QUISPE MAMANI"
            },
            {
              "label": "Tipo de seguro",
              "value": "Multired Salud"
            },
            {
              "label": "Vigencia",
              "value": "01/01/2026 – 31/12/2026"
            },
            {
              "label": "N.º de póliza",
              "value": "ML-2026-008745"
            },
            {
              "label": "Red",
              "value": "Clínicas afiliadas a nivel nacional"
            },
            {
              "label": "Cobertura",
              "value": "Consultas, emergencias y hospitalización"
            }
          ],
          "actions": [
            {
              "text": "Descargar carnet",
              "icon": "bi-download",
              "style": "btn-pb"
            }
          ]
        },
        {
          "key": "reembolso-subvencion",
          "title": "Reembolso de subvención",
          "sub": "Solicita el reembolso de gastos",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Datos",
            "Comprobantes",
            "Confirmar"
          ],
          "sections": [
            {
              "title": "Datos del reembolso",
              "fields": [
                {
                  "label": "Concepto",
                  "value": "Movilidad",
                  "type": "select",
                  "options": [
                    "Movilidad",
                    "Materiales",
                    "Alimentación",
                    "Otro"
                  ]
                },
                {
                  "label": "Monto",
                  "value": "",
                  "type": "number",
                  "required": true
                },
                {
                  "label": "Fecha del gasto",
                  "value": "",
                  "type": "date",
                  "required": true
                },
                {
                  "label": "Sustento",
                  "value": "Adjunta comprobante",
                  "type": "file"
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "renuncia-subvencion",
          "title": "Renuncia a la subvención",
          "sub": "Presenta tu renuncia voluntaria",
          "kind": "form",
          "alert": {
            "type": "danger",
            "icon": "bi-exclamation-octagon-fill",
            "title": "Esta acción es irreversible",
            "text": "Al renunciar a la subvención perderás el beneficio de forma definitiva."
          },
          "sections": [
            {
              "title": "Datos de la renuncia",
              "fields": [
                {
                  "label": "Motivo",
                  "value": "",
                  "type": "select",
                  "options": [
                    "Motivos personales",
                    "Económico",
                    "Académico",
                    "Salud"
                  ],
                  "required": true
                },
                {
                  "label": "Detalle",
                  "value": "",
                  "type": "textarea",
                  "placeholder": "Explica brevemente el motivo"
                },
                {
                  "label": "Declaración",
                  "value": "Declaro que renuncio de forma voluntaria",
                  "type": "file"
                }
              ]
            }
          ],
          "submit": "Presentar renuncia",
          "submitStyle": "btn-pb btn-ghost text-red"
        },
        {
          "key": "subvenciones-reporte",
          "title": "Reporte de subvenciones",
          "sub": "Historial de subvenciones recibidas",
          "kind": "table",
          "head": [
            "Periodo",
            "Concepto",
            "Monto",
            "Estado"
          ],
          "rows": [
            [
              "2026-I",
              "Manutención",
              "S/ 1,150",
              "Pagado"
            ],
            [
              "2026-I",
              "Movilidad",
              "S/ 300",
              "Pagado"
            ],
            [
              "2025-II",
              "Manutención",
              "S/ 1,150",
              "Pagado"
            ],
            [
              "2025-II",
              "Materiales",
              "S/ 250",
              "Pagado"
            ]
          ],
          "summary": "Total recibido: S/ 2,850.00"
        }
      ]
    },
    {
      "id": "firma",
      "name": "Firma digital",
      "icon": "bi-pen",
      "group": "Documentos",
      "desc": "Bandeja de documentos y captura de firma digital o biométrica.",
      "entry": "firma-documentos",
      "nav": false,
      "navGroup": "anexos",
      "screens": [
        {
          "key": "firma-captura",
          "title": "Firma de documento",
          "sub": "Anexo I · Apertura de cuenta",
          "kind": "sign",
          "doc": {
            "title": "Anexo I · Apertura de cuenta",
            "meta": "2 páginas · PDF"
          },
          "checklist": [
            "He leído el documento completo",
            "Acepto el contenido y firmo"
          ]
        },
        {
          "key": "firma-digital",
          "title": "Firma digital",
          "sub": "Firma con tu certificado digital",
          "kind": "sign",
          "mode": "digital",
          "doc": {
            "title": "Contrato de crédito educativo",
            "meta": "3 páginas · PDF"
          },
          "checklist": [
            "Certificado digital vigente",
            "Autorizo el uso de mi firma"
          ]
        },
        {
          "key": "firma-biometrica",
          "title": "Firma biométrica",
          "sub": "Registra tu huella dactilar",
          "kind": "sign",
          "mode": "bio",
          "doc": {
            "title": "Anexo 3 · Activación de cuenta bancaria",
            "meta": "1 página · PDF"
          },
          "checklist": [
            "Coloca tu dedo en el lector",
            "Verifica tu identidad"
          ]
        },
        {
          "key": "firma-documentos",
          "title": "Documentos por firmar",
          "sub": "Bandeja de firma",
          "kind": "list",
          "items": [
            {
              "title": "Anexo I · Apertura de cuenta",
              "sub": "Vence 18 dic 2026 · Pendiente",
              "icon": "bi-pen",
              "color": "orange",
              "badge": {
                "text": "Pendiente",
                "color": "orange"
              },
              "href": "firma-captura.html"
            },
            {
              "title": "Contrato de crédito",
              "sub": "Firmado 10 nov 2026",
              "icon": "bi-check2-circle",
              "color": "green",
              "badge": {
                "text": "Firmado",
                "color": "green"
              },
              "href": "firma-digital.html"
            },
            {
              "title": "Anexo 3 · Cuenta bancaria",
              "sub": "Firmado 02 nov 2026",
              "icon": "bi-check2-circle",
              "color": "green",
              "badge": {
                "text": "Firmado",
                "color": "green"
              },
              "href": "firma-biometrica.html"
            }
          ]
        }
      ]
    },
    {
      "id": "notificaciones",
      "name": "Notificaciones",
      "icon": "bi-envelope-paper",
      "group": "Notificaciones",
      "desc": "Bandeja de mensajes, notificaciones electrónicas y solicitudes.",
      "entry": "inbox",
      "nav": false,
      "screens": [
        {
          "key": "inbox",
          "title": "Bandeja de entrada",
          "sub": "3 mensajes sin leer",
          "kind": "list",
          "chips": [
            "Todos",
            "No leídos",
            "Documentos",
            "Pagos"
          ],
          "items": [
            {
              "title": "Documento por firmar",
              "sub": "Anexo I · Apertura de cuenta vence en 3 días",
              "icon": "bi-pen",
              "color": "orange",
              "badge": {
                "text": "Nuevo",
                "color": "orange"
              },
              "meta": "Hoy",
              "href": "inbox-view.html"
            },
            {
              "title": "Pago registrado",
              "sub": "Subvención de noviembre",
              "icon": "bi-cash-stack",
              "color": "green",
              "meta": "Ayer",
              "href": "inbox-view.html"
            },
            {
              "title": "Comunicado general",
              "sub": "Cronograma 2026-I",
              "icon": "bi-megaphone",
              "color": "blue",
              "meta": "08 dic",
              "href": "inbox-view.html"
            },
            {
              "title": "Recordatorio",
              "sub": "Actualiza tus datos de contacto",
              "icon": "bi-bell",
              "color": "cyan",
              "meta": "05 dic",
              "href": "inbox-view.html"
            }
          ]
        },
        {
          "key": "inbox-view",
          "title": "Documento por firmar",
          "sub": "Notificación · 12 dic 2026",
          "kind": "detail",
          "badge": {
            "text": "Nuevo",
            "color": "orange"
          },
          "rows": [
            {
              "label": "De",
              "value": "PRONABEC"
            },
            {
              "label": "Fecha",
              "value": "12/12/2026 09:15"
            },
            {
              "label": "Asunto",
              "value": "Documento pendiente de firma"
            }
          ],
          "body": "Estimado becario, se le recuerda que tiene un documento pendiente de firma (Anexo I · Apertura de cuenta). Por favor, ingrese al módulo de firma antes del 18 de diciembre de 2026.",
          "actions": [
            {
              "text": "Ir a firmar",
              "href": "../firma/firma-captura.html",
              "style": "btn-pb"
            }
          ]
        },
        {
          "key": "inbox-notificacion-electronica",
          "title": "Notificaciones electrónicas",
          "sub": "Casilla electrónica",
          "kind": "list",
          "items": [
            {
              "title": "Resolución de otorgamiento",
              "sub": "Notificación electrónica · 20 nov 2026",
              "icon": "bi-file-earmark-text",
              "color": "blue",
              "badge": {
                "text": "Leído",
                "color": "gray"
              }
            },
            {
              "title": "Requerimiento de información",
              "sub": "Notificación electrónica · 10 nov 2026",
              "icon": "bi-exclamation-circle",
              "color": "orange",
              "badge": {
                "text": "Nuevo",
                "color": "orange"
              }
            }
          ]
        },
        {
          "key": "notificacion2-inbox",
          "title": "Bandeja de notificaciones",
          "sub": "Centro de notificaciones",
          "kind": "list",
          "chips": [
            "Todas",
            "Trámites",
            "Sistema"
          ],
          "items": [
            {
              "title": "Trámite aprobado",
              "sub": "Renovación de crédito · 05 dic",
              "icon": "bi-check2-circle",
              "color": "green",
              "badge": {
                "text": "Nuevo",
                "color": "orange"
              }
            },
            {
              "title": "Sistema en mantenimiento",
              "sub": "Programado 20 dic 22:00-02:00",
              "icon": "bi-tools",
              "color": "gray"
            }
          ]
        },
        {
          "key": "solicitud-notificacion",
          "title": "Solicitar notificación electrónica",
          "sub": "Activa tu casilla electrónica",
          "kind": "form",
          "sections": [
            {
              "title": "Datos",
              "fields": [
                {
                  "label": "Correo electrónico",
                  "value": "kquispe@pronabec.gob.pe",
                  "type": "email",
                  "required": true
                },
                {
                  "label": "Celular",
                  "value": "+51 987 654 321",
                  "type": "tel",
                  "required": true
                },
                {
                  "label": "Acepto recibir notificaciones electrónicas",
                  "value": "Sí",
                  "type": "select",
                  "options": [
                    "Sí",
                    "No"
                  ]
                }
              ]
            }
          ],
          "submit": "Registrar solicitud"
        },
        {
          "key": "solicitud-notificacion-new",
          "title": "Nueva solicitud de notificación",
          "sub": "Registra una nueva solicitud",
          "kind": "form",
          "sections": [
            {
              "title": "Solicitud",
              "fields": [
                {
                  "label": "Tipo de documento",
                  "value": "Resolución",
                  "type": "select",
                  "options": [
                    "Resolución",
                    "Oficio",
                    "Carta"
                  ]
                },
                {
                  "label": "Motivo",
                  "value": "",
                  "type": "textarea",
                  "required": true
                }
              ]
            }
          ],
          "submit": "Enviar solicitud"
        }
      ]
    },
    {
      "id": "inbox",
      "name": "Correo institucional",
      "icon": "bi-envelope-at",
      "group": "Notificaciones",
      "desc": "Restablecimiento del correo institucional.",
      "entry": "reestablecer-correo",
      "nav": false,
      "navGroup": "perfil-usuario",
      "screens": [
        {
          "key": "reestablecer-correo",
          "title": "Restablecer correo",
          "sub": "Recupera el acceso a tu correo institucional",
          "kind": "form",
          "alert": {
            "type": "info",
            "icon": "bi-info-circle-fill",
            "title": "Correo institucional",
            "text": "Se enviará una nueva contraseña temporal a tu correo alternativo."
          },
          "sections": [
            {
              "title": "Datos",
              "fields": [
                {
                  "label": "Correo institucional",
                  "value": "kquispe@pronabec.gob.pe",
                  "readonly": true
                },
                {
                  "label": "Correo alternativo",
                  "value": "jc.quispe@gmail.com",
                  "type": "email",
                  "required": true
                }
              ]
            }
          ],
          "submit": "Restablecer contraseña"
        }
      ]
    },
    {
      "id": "internacional",
      "name": "Becas internacionales",
      "icon": "bi-globe-americas",
      "group": "Documentos",
      "desc": "Anexos, constancias e informes para becarios en el exterior (integrados en Documentos).",
      "entry": "lista",
      "nav": false,
      "navGroup": "anexos",
      "screens": [
        {
          "key": "lista",
          "title": "Becas internacionales",
          "sub": "11 documentos y constancias",
          "kind": "list",
          "search": true,
          "chips": [
            "Todos",
            "Anexos",
            "Constancias",
            "Informes"
          ],
          "items": [
            {
              "title": "Anexo 3 · Estudios en el exterior",
              "sub": "Declaración de estudios",
              "icon": "bi-globe-americas",
              "color": "blue",
              "href": "int-anexo3.html"
            },
            {
              "title": "Anexo 4 · Manutención",
              "sub": "Declaración de manutención",
              "icon": "bi-cash-coin",
              "color": "green",
              "href": "int-anexo4.html"
            },
            {
              "title": "Anexo 6 · Compromiso de retorno",
              "sub": "Compromiso de retorno al país",
              "icon": "bi-airplane",
              "color": "orange",
              "href": "int-anexo6.html"
            },
            {
              "title": "Anexo 7 · Avance académico",
              "sub": "Reporte de avance",
              "icon": "bi-graph-up",
              "color": "cyan",
              "href": "int-anexo7.html"
            },
            {
              "title": "Anexo 8 · Declaración de gastos",
              "sub": "Gastos del periodo",
              "icon": "bi-receipt",
              "color": "magenta",
              "href": "int-anexo8.html"
            },
            {
              "title": "Constancia de matrícula",
              "sub": "Pregrado",
              "icon": "bi-file-earmark-check",
              "color": "blue",
              "href": "constancia-matricula.html"
            },
            {
              "title": "Constancia de matrícula",
              "sub": "Postgrado",
              "icon": "bi-file-earmark-check",
              "color": "cyan",
              "href": "constancia-matricula-postgrado.html"
            },
            {
              "title": "Ficha de matrícula y notas",
              "sub": "Registro académico",
              "icon": "bi-clipboard-data",
              "color": "green",
              "href": "ficha-matricula-notas.html"
            },
            {
              "title": "Informe académico",
              "sub": "Postgrado",
              "icon": "bi-file-earmark-bar-graph",
              "color": "orange",
              "href": "informe-academico-postgrado.html"
            },
            {
              "title": "Solicitud de subvención de tesis",
              "sub": "Financiamiento de tesis",
              "icon": "bi-journal-bookmark",
              "color": "magenta",
              "href": "solicitud-subvencion-tesis.html"
            }
          ]
        },
        {
          "key": "int-anexo3",
          "title": "Anexo 3 · Internacional",
          "sub": "Declaración de estudios en el exterior",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Datos",
            "Documentos",
            "Firma"
          ],
          "sections": [
            {
              "title": "Programa",
              "fields": [
                {
                  "label": "País",
                  "value": "España",
                  "type": "select",
                  "options": [
                    "España",
                    "Chile",
                    "México",
                    "EE.UU."
                  ]
                },
                {
                  "label": "Universidad",
                  "value": "Universidad de Barcelona"
                },
                {
                  "label": "Programa",
                  "value": "Maestría en Gestión Pública"
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "int-anexo4",
          "title": "Anexo 4 · Internacional",
          "sub": "Declaración de manutención",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Datos",
            "Documentos",
            "Firma"
          ],
          "sections": [
            {
              "title": "Manutención",
              "fields": [
                {
                  "label": "Monto mensual",
                  "value": "€ 1,200",
                  "type": "number"
                },
                {
                  "label": "Periodo",
                  "value": "2026-II"
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "int-anexo6",
          "title": "Anexo 6 · Internacional",
          "sub": "Compromiso de retorno",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Datos",
            "Documentos",
            "Firma"
          ],
          "sections": [
            {
              "title": "Retorno",
              "fields": [
                {
                  "label": "Fecha de retorno",
                  "value": "15/07/2027",
                  "type": "date"
                },
                {
                  "label": "Entidad",
                  "value": "MIMP"
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "int-anexo7",
          "title": "Anexo 7 · Internacional",
          "sub": "Avance académico",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Datos",
            "Documentos",
            "Firma"
          ],
          "sections": [
            {
              "title": "Avance",
              "fields": [
                {
                  "label": "Periodo",
                  "value": "2026-II"
                },
                {
                  "label": "Créditos",
                  "value": "18",
                  "type": "number"
                },
                {
                  "label": "Promedio",
                  "value": "17.2",
                  "type": "number"
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "int-anexo8",
          "title": "Anexo 8 · Internacional",
          "sub": "Declaración de gastos",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Datos",
            "Comprobantes",
            "Firma"
          ],
          "sections": [
            {
              "title": "Gastos",
              "fields": [
                {
                  "label": "Concepto",
                  "value": "Pasajes",
                  "type": "select",
                  "options": [
                    "Pasajes",
                    "Alojamiento",
                    "Materiales"
                  ]
                },
                {
                  "label": "Monto",
                  "value": "",
                  "type": "number",
                  "required": true
                },
                {
                  "label": "Comprobante",
                  "value": "Adjuntar",
                  "type": "file"
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "constancia-matricula",
          "title": "Constancia de matrícula",
          "sub": "Adjunta tu constancia del periodo",
          "kind": "upload",
          "checklist": [
            "Documento oficial de la universidad",
            "Formato PDF",
            "Periodo 2026-II"
          ],
          "files": [],
          "submit": "Enviar constancia"
        },
        {
          "key": "constancia-matricula-postgrado",
          "title": "Constancia de matrícula · Posgrado",
          "sub": "Para programas de maestría o doctorado",
          "kind": "upload",
          "checklist": [
            "Documento oficial",
            "Formato PDF",
            "Incluye créditos matriculados"
          ],
          "files": [],
          "submit": "Enviar constancia"
        },
        {
          "key": "ficha-matricula-notas",
          "title": "Ficha de matrícula y notas",
          "sub": "Registro académico del periodo",
          "kind": "table",
          "head": [
            "Curso",
            "Créditos",
            "Nota"
          ],
          "rows": [
            [
              "Gestión Pública",
              "4",
              "17"
            ],
            [
              "Políticas Sociales",
              "4",
              "16"
            ],
            [
              "Métodos de Investigación",
              "3",
              "18"
            ],
            [
              "Seminario de Tesis",
              "3",
              "17"
            ]
          ],
          "summary": "Promedio ponderado: 17.0"
        },
        {
          "key": "informe-academico-postgrado",
          "title": "Informe académico · Posgrado",
          "sub": "Reporta tu avance semestral",
          "kind": "form",
          "sections": [
            {
              "title": "Informe",
              "fields": [
                {
                  "label": "Periodo",
                  "value": "2026-II",
                  "readonly": true
                },
                {
                  "label": "Créditos aprobados",
                  "value": "14",
                  "type": "number"
                },
                {
                  "label": "Promedio",
                  "value": "17.0",
                  "type": "number"
                },
                {
                  "label": "Observaciones",
                  "value": "",
                  "type": "textarea"
                },
                {
                  "label": "Documento de sustento",
                  "value": "Adjuntar",
                  "type": "file"
                }
              ]
            }
          ],
          "submit": "Enviar informe"
        },
        {
          "key": "solicitud-subvencion-tesis",
          "title": "Subvención de tesis",
          "sub": "Solicita apoyo para tu tesis",
          "kind": "wizard",
          "step": 1,
          "total": 4,
          "steps": [
            "Proyecto",
            "Presupuesto",
            "Documentos",
            "Confirmar"
          ],
          "sections": [
            {
              "title": "Proyecto de tesis",
              "fields": [
                {
                  "label": "Título",
                  "value": "",
                  "required": true,
                  "placeholder": "Título de la tesis"
                },
                {
                  "label": "Línea de investigación",
                  "value": "",
                  "required": true
                },
                {
                  "label": "Asesor",
                  "value": "",
                  "required": true
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "sol-sub-tesis",
          "title": "Solicitud de subvención · Tesis",
          "sub": "Resumen de la solicitud",
          "kind": "wizard",
          "step": 4,
          "total": 4,
          "steps": [
            "Proyecto",
            "Presupuesto",
            "Documentos",
            "Confirmar"
          ],
          "sections": [
            {
              "title": "Confirmación",
              "fields": [
                {
                  "label": "Monto solicitado",
                  "value": "S/ 3,500",
                  "readonly": true
                },
                {
                  "label": "Estado",
                  "value": "Listo para enviar",
                  "readonly": true
                }
              ]
            }
          ],
          "next": "Enviar solicitud"
        }
      ]
    },
    {
      "id": "encuestas",
      "navOrder": 6,
      "name": "Encuestas",
      "icon": "bi-clipboard-check",
      "group": "Encuestas",
      "desc": "Encuestas de bienestar y satisfacción del beneficiario.",
      "entry": "lista",
      "badge": "2",
      "screens": [
        {
          "key": "lista",
          "title": "Encuestas",
          "sub": "2 pendientes · 1 completada",
          "kind": "survey-list",
          "chips": [
            "Pendientes",
            "Completadas"
          ],
          "items": [
            {
              "title": "Encuesta de bienestar 2026",
              "sub": "6 preguntas · 2 minutos · vence 20 dic",
              "icon": "bi-heart-pulse",
              "color": "magenta",
              "badge": {
                "text": "Pendiente",
                "color": "orange"
              },
              "href": "encuesta-bienestar.html"
            },
            {
              "title": "Satisfacción de servicios",
              "sub": "4 preguntas · 1 minuto",
              "icon": "bi-star",
              "color": "orange",
              "badge": {
                "text": "Pendiente",
                "color": "orange"
              },
              "href": "encuesta-servicios.html"
            },
            {
              "title": "Encuesta de inicio de ciclo",
              "sub": "5 preguntas · completada 02 dic",
              "icon": "bi-check2-circle",
              "color": "green",
              "badge": {
                "text": "Completada",
                "color": "green"
              },
              "href": "encuesta-completada.html"
            }
          ]
        },
        {
          "key": "encuesta-bienestar",
          "title": "Bienestar 2026",
          "sub": "Pregunta 1 de 6",
          "kind": "survey",
          "progress": 1,
          "total": 6,
          "question": "¿Cómo te sientes con tu experiencia universitaria este ciclo?",
          "hint": "Elige la opción que mejor te represente",
          "type": "emoji",
          "options": [
            {
              "label": "Muy bien",
              "icon": "bi-emoji-laughing"
            },
            {
              "label": "Bien",
              "icon": "bi-emoji-smile"
            },
            {
              "label": "Regular",
              "icon": "bi-emoji-neutral"
            },
            {
              "label": "Mal",
              "icon": "bi-emoji-frown"
            }
          ],
          "next": "encuesta-bienestar-2.html"
        },
        {
          "key": "encuesta-bienestar-2",
          "title": "Bienestar 2026",
          "sub": "Pregunta 2 de 6",
          "kind": "survey",
          "progress": 2,
          "total": 6,
          "question": "¿Qué tan útil te resulta la subvención que recibes?",
          "type": "scale",
          "options": [
            {
              "label": "Nada útil"
            },
            {
              "label": "Poco"
            },
            {
              "label": "Regular"
            },
            {
              "label": "Útil"
            },
            {
              "label": "Muy útil"
            }
          ],
          "next": "encuesta-bienestar-3.html"
        },
        {
          "key": "encuesta-bienestar-3",
          "title": "Bienestar 2026",
          "sub": "Pregunta 3 de 6",
          "kind": "survey",
          "progress": 3,
          "total": 6,
          "question": "¿Conoces los servicios de bienestar de tu universidad?",
          "type": "single",
          "options": [
            {
              "label": "Sí, los conozco"
            },
            {
              "label": "He escuchado algo"
            },
            {
              "label": "No los conozco"
            }
          ],
          "next": "encuesta-bienestar-4.html"
        },
        {
          "key": "encuesta-bienestar-4",
          "title": "Bienestar 2026",
          "sub": "Pregunta 4 de 6",
          "kind": "survey",
          "progress": 4,
          "total": 6,
          "question": "¿Qué temas te gustaría que tratemos en los talleres?",
          "hint": "Puedes elegir varias opciones",
          "type": "multiple",
          "options": [
            {
              "label": "Finanzas personales"
            },
            {
              "label": "Manejo del estrés"
            },
            {
              "label": "Empleabilidad"
            },
            {
              "label": "Estudio y organización"
            }
          ],
          "next": "encuesta-bienestar-5.html"
        },
        {
          "key": "encuesta-bienestar-5",
          "title": "Bienestar 2026",
          "sub": "Pregunta 5 de 6",
          "kind": "survey",
          "progress": 5,
          "total": 6,
          "question": "¿Recomendarías la beca a un amigo?",
          "type": "scale",
          "options": [
            {
              "label": "1"
            },
            {
              "label": "2"
            },
            {
              "label": "3"
            },
            {
              "label": "4"
            },
            {
              "label": "5"
            }
          ],
          "next": "encuesta-bienestar-6.html"
        },
        {
          "key": "encuesta-bienestar-6",
          "title": "Bienestar 2026",
          "sub": "Pregunta 6 de 6",
          "kind": "survey",
          "progress": 6,
          "total": 6,
          "question": "¿Algo más que quieras contarnos?",
          "hint": "Opcional · tu respuesta es anónima",
          "type": "text",
          "placeholder": "Escribe tu comentario aquí…",
          "next": "encuesta-gracias.html",
          "nextLabel": "Enviar encuesta"
        },
        {
          "key": "encuesta-gracias",
          "title": "¡Gracias!",
          "sub": "Tu respuesta fue registrada",
          "kind": "success",
          "icon": "bi-check2-circle",
          "text": "Tus respuestas nos ayudan a mejorar la beca para ti y para miles de becarios más.",
          "confetti": true,
          "action": {
            "text": "Volver al inicio",
            "href": "home/index.html"
          },
          "secondary": {
            "text": "Responder otra encuesta",
            "href": "encuestas/lista.html"
          }
        },
        {
          "key": "encuesta-servicios",
          "title": "Satisfacción de servicios",
          "sub": "Pregunta 1 de 4",
          "kind": "survey",
          "progress": 1,
          "total": 4,
          "question": "¿Qué tan satisfecho estás con la atención de la mesa de ayuda?",
          "type": "stars",
          "options": [
            {
              "label": "1"
            },
            {
              "label": "2"
            },
            {
              "label": "3"
            },
            {
              "label": "4"
            },
            {
              "label": "5"
            }
          ],
          "next": "encuesta-gracias.html",
          "nextLabel": "Enviar encuesta"
        },
        {
          "key": "encuesta-completada",
          "title": "Encuesta de inicio de ciclo",
          "sub": "Completada el 02 dic 2026",
          "kind": "detail",
          "badge": {
            "text": "Completada",
            "color": "green"
          },
          "rows": [
            {
              "label": "Fecha",
              "value": "02/12/2026"
            },
            {
              "label": "Preguntas",
              "value": "5 de 5"
            },
            {
              "label": "Tiempo",
              "value": "1 min 42 s"
            },
            {
              "label": "Estado",
              "value": "Registrada"
            }
          ],
          "body": "Gracias por completar la encuesta. Tus respuestas son anónimas y se usan para mejorar los servicios de la beca.",
          "actions": [
            {
              "text": "Volver a encuestas",
              "href": "encuestas/lista.html",
              "style": "btn-pb btn-outline"
            }
          ]
        }
      ]
    },
    {
      "id": "otros",
      "navOrder": 4,
      "name": "Trámite",
      "icon": "bi-grid",
      "group": "Trámites",
      "desc": "Apertura de cuenta, condición socioeconómica, condición de becario, actividades y rendición.",
      "entry": "lista",
      "screens": [
        {
          "key": "lista",
          "title": "Trámite",
          "sub": "Solicitudes y trámites disponibles",
          "kind": "list",
          "items": [
            {
              "title": "Anexo I · Solicitud de apertura o actualización de cuenta en el Banco de la Nación",
              "sub": "Cuenta para el depósito de tu subvención",
              "icon": "bi-bank",
              "color": "blue",
              "badge": {
                "text": "Por firmar",
                "color": "orange"
              },
              "href": "../anexos/anexo2.html"
            },
            {
              "title": "Registro de apertura de cuenta de banca privada",
              "sub": "Registra tu cuenta en un banco privado",
              "icon": "bi-credit-card-2-front",
              "color": "cyan",
              "href": "apertura-cuenta.html"
            },
            {
              "title": "Solicitud de actualización de condición socioeconómica",
              "sub": "Actualiza los datos de tu hogar",
              "icon": "bi-people",
              "color": "green",
              "href": "../anexos/anexo1.html"
            },
            {
              "title": "Activación/desactivación de cuenta bancaria",
              "sub": "Gestiona la cuenta donde recibes la subvención",
              "icon": "bi-toggle-on",
              "color": "orange",
              "href": "../anexos/anexo3.html"
            },
            {
              "title": "Solicitud de actualización de condición de becario",
              "sub": "Consulta y actualiza tu condición actual",
              "icon": "bi-person-check",
              "color": "magenta",
              "href": "condicion-becario.html"
            }
          ]
        },
        {
          "key": "investigacion",
          "title": "Investigación",
          "sub": "Registro de proyectos de investigación",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Proyecto",
            "Documentos",
            "Confirmar"
          ],
          "sections": [
            {
              "title": "Proyecto",
              "fields": [
                {
                  "label": "Título",
                  "value": "",
                  "required": true
                },
                {
                  "label": "Línea",
                  "value": "",
                  "type": "select",
                  "options": [
                    "Salud",
                    "Educación",
                    "Tecnología",
                    "Social"
                  ]
                },
                {
                  "label": "Resumen",
                  "value": "",
                  "type": "textarea"
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "actividad",
          "title": "Actividades",
          "sub": "Actividades de acompañamiento",
          "kind": "list",
          "chips": [
            "Todas",
            "Pendientes",
            "Completadas"
          ],
          "items": [
            {
              "title": "Taller de finanzas personales",
              "sub": "18 dic 2026 · Virtual",
              "icon": "bi-calendar-event",
              "color": "blue",
              "badge": {
                "text": "Inscrito",
                "color": "cyan"
              },
              "href": "actividad-detalle.html"
            },
            {
              "title": "Feria de bienestar",
              "sub": "10 dic 2026 · Presencial",
              "icon": "bi-people",
              "color": "green",
              "badge": {
                "text": "Completada",
                "color": "green"
              }
            }
          ]
        },
        {
          "key": "actividad-detalle",
          "title": "Taller de finanzas personales",
          "sub": "18 dic 2026 · 15:00 h · Virtual",
          "kind": "detail",
          "badge": {
            "text": "Inscrito",
            "color": "cyan"
          },
          "rows": [
            {
              "label": "Modalidad",
              "value": "Virtual"
            },
            {
              "label": "Duración",
              "value": "2 horas"
            },
            {
              "label": "Ponente",
              "value": "Econ. Ana Rojas"
            },
            {
              "label": "Enlace",
              "value": "meet.pronabec.gob.pe/taller"
            }
          ],
          "body": "Aprende a gestionar tu subvención, elaborar un presupuesto personal y ahorrar de forma sostenible durante tu vida universitaria.",
          "actions": [
            {
              "text": "Unirme a la sesión",
              "icon": "bi-camera-video",
              "style": "btn-pb"
            }
          ]
        },
        {
          "key": "asistencia",
          "title": "Asistencia",
          "sub": "Registro de asistencia a actividades",
          "kind": "dashboard",
          "hero": {
            "eyebrow": "Asistencia 2026-I",
            "title": "92% de asistencia",
            "text": "11 de 12 actividades registradas"
          },
          "kpis": [
            {
              "icon": "bi-check2-circle",
              "label": "Asistencias",
              "value": "11",
              "meta": "del ciclo",
              "color": "green"
            },
            {
              "icon": "bi-x-circle",
              "label": "Faltas",
              "value": "1",
              "meta": "justificada",
              "color": "orange"
            }
          ],
          "items": [
            {
              "title": "Taller de finanzas",
              "sub": "18 dic 2026 · Registrada",
              "icon": "bi-check2-circle",
              "color": "green"
            },
            {
              "title": "Feria de bienestar",
              "sub": "10 dic 2026 · Registrada",
              "icon": "bi-check2-circle",
              "color": "green"
            }
          ],
          "quick": [
            {
              "icon": "bi-qr-code-scan",
              "label": "Registrar",
              "href": "asistencia-dj.html"
            },
            {
              "icon": "bi-file-earmark-text",
              "label": "DJ",
              "href": "asistencia-dj.html"
            }
          ]
        },
        {
          "key": "asistencia-dj",
          "title": "Declaración de asistencia",
          "sub": "Registra tu asistencia",
          "kind": "form",
          "sections": [
            {
              "title": "Actividad",
              "fields": [
                {
                  "label": "Actividad",
                  "value": "Taller de finanzas personales",
                  "type": "select",
                  "options": [
                    "Taller de finanzas personales",
                    "Feria de bienestar"
                  ]
                },
                {
                  "label": "Código de registro",
                  "value": "",
                  "placeholder": "Ingresa el código de la sesión",
                  "required": true
                },
                {
                  "label": "Observación",
                  "value": "",
                  "type": "textarea"
                }
              ]
            }
          ],
          "submit": "Registrar asistencia"
        },
        {
          "key": "asistencia-firma",
          "title": "Firma de asistencia",
          "sub": "Firma tu registro de asistencia",
          "kind": "sign",
          "doc": {
            "title": "Registro de asistencia",
            "meta": "Taller de finanzas personales"
          },
          "checklist": [
            "Confirmo mi participación en la actividad"
          ]
        },
        {
          "key": "notas-ficha-matricula",
          "title": "Ficha de matrícula y notas",
          "sub": "Registro académico nacional",
          "kind": "table",
          "head": [
            "Curso",
            "Créditos",
            "Nota"
          ],
          "rows": [
            [
              "Ingeniería de Software II",
              "4",
              "17"
            ],
            [
              "Base de Datos II",
              "4",
              "16"
            ],
            [
              "Redes",
              "3",
              "15"
            ],
            [
              "Investigación de Operaciones",
              "3",
              "18"
            ]
          ],
          "summary": "Promedio ponderado: 16.4"
        },
        {
          "key": "tramites-becario",
          "title": "Mis trámites",
          "sub": "Seguimiento de solicitudes",
          "kind": "list",
          "chips": [
            "Todos",
            "En proceso",
            "Aprobados"
          ],
          "items": [
            {
              "title": "Renovación de crédito",
              "sub": "En revisión · 05 dic 2026",
              "icon": "bi-arrow-repeat",
              "color": "orange",
              "badge": {
                "text": "En revisión",
                "color": "orange"
              }
            },
            {
              "title": "Anexo I · Apertura de cuenta",
              "sub": "Aprobado · 12 nov 2026",
              "icon": "bi-check2-circle",
              "color": "green",
              "badge": {
                "text": "Aprobado",
                "color": "green"
              }
            },
            {
              "title": "Actualización de datos",
              "sub": "Observado · 01 nov 2026",
              "icon": "bi-exclamation-circle",
              "color": "red",
              "badge": {
                "text": "Observado",
                "color": "red"
              }
            }
          ]
        },
        {
          "key": "rendicion-cuentas",
          "title": "Rendición de cuentas",
          "sub": "Rinde los gastos de tu subvención",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Periodo",
            "Comprobantes",
            "Confirmar"
          ],
          "sections": [
            {
              "title": "Periodo a rendir",
              "fields": [
                {
                  "label": "Periodo",
                  "value": "2026-I",
                  "type": "select",
                  "options": [
                    "2026-I",
                    "2025-II"
                  ]
                },
                {
                  "label": "Monto asignado",
                  "value": "S/ 1,450",
                  "readonly": true
                }
              ]
            }
          ],
          "checklist": [
            "Comprobantes de todos los gastos",
            "Formato PDF o JPG",
            "Máximo 10 MB por archivo"
          ],
          "next": "Continuar"
        },
        {
          "key": "condicion-becario",
          "title": "Condición de becario",
          "sub": "Estado de tu condición actual",
          "kind": "detail",
          "badge": {
            "text": "ACTIVO",
            "color": "green"
          },
          "rows": [
            {
              "label": "Condición",
              "value": "ACTIVO"
            },
            {
              "label": "Última evaluación",
              "value": "15 nov 2026"
            },
            {
              "label": "Rendimiento",
              "value": "Satisfactorio"
            },
            {
              "label": "Observaciones",
              "value": "Ninguna"
            },
            {
              "label": "Próxima evaluación",
              "value": "15 mar 2027"
            }
          ],
          "body": "Tu condición de becario se mantiene activa. Recuerda mantener el rendimiento académico requerido."
        },
        {
          "key": "compromiso",
          "title": "Compromiso",
          "sub": "Documento de compromiso vigente",
          "kind": "viewer",
          "docTitle": "COMPROMISO DEL BENEFICIARIO",
          "docSub": "Beca Permanencia · 2026",
          "docParas": [
            "El beneficiario declara conocer y aceptar las obligaciones establecidas en el reglamento de la beca.",
            "El presente documento tiene vigencia durante todo el periodo de la beca."
          ],
          "actions": [
            {
              "text": "Descargar",
              "icon": "bi-download",
              "style": "btn-pb btn-outline"
            }
          ]
        },
        {
          "key": "apertura-cuenta",
          "title": "Apertura de cuenta de banca privada",
          "sub": "Registra tu cuenta en un banco privado",
          "kind": "wizard",
          "step": 1,
          "total": 3,
          "steps": [
            "Datos",
            "Documentos",
            "Firma"
          ],
          "sections": [
            {
              "title": "Datos",
              "fields": [
                {
                  "label": "Banco",
                  "value": "BCP",
                  "type": "select",
                  "options": [
                    "BCP",
                    "BBVA",
                    "Interbank"
                  ]
                },
                {
                  "label": "Tipo de cuenta",
                  "value": "Ahorros",
                  "type": "select",
                  "options": [
                    "Ahorros",
                    "Corriente"
                  ]
                },
                {
                  "label": "¿Eres menor de edad?",
                  "value": "No",
                  "type": "select",
                  "options": [
                    "Sí",
                    "No"
                  ]
                }
              ]
            }
          ],
          "next": "Continuar"
        },
        {
          "key": "apertura-cuenta-menor",
          "title": "Apertura de cuenta · Menor",
          "sub": "Datos del menor",
          "kind": "form",
          "sections": [
            {
              "title": "Datos del menor",
              "fields": [
                {
                  "label": "Nombres",
                  "value": "KEVIN",
                  "readonly": true
                },
                {
                  "label": "DNI",
                  "value": "74581236",
                  "readonly": true
                },
                {
                  "label": "Edad",
                  "value": "17",
                  "readonly": true
                }
              ]
            }
          ],
          "submit": "Continuar"
        },
        {
          "key": "apertura-cuenta-menor-representante",
          "title": "Apertura de cuenta · Representante",
          "sub": "Datos del representante legal",
          "kind": "form",
          "sections": [
            {
              "title": "Representante",
              "fields": [
                {
                  "label": "Nombres y apellidos",
                  "value": "Rosa Elena Quispe Huamán",
                  "required": true
                },
                {
                  "label": "DNI",
                  "value": "40123456",
                  "required": true
                },
                {
                  "label": "Parentesco",
                  "value": "Madre",
                  "type": "select",
                  "options": [
                    "Madre",
                    "Padre",
                    "Tutor legal"
                  ]
                }
              ]
            }
          ],
          "submit": "Guardar"
        },
        {
          "key": "apertura-cuenta-mostrar-representante",
          "title": "Apertura de cuenta · Representante registrado",
          "sub": "Verifica los datos",
          "kind": "detail",
          "rows": [
            {
              "label": "Nombres y apellidos",
              "value": "Rosa Elena Quispe Huamán"
            },
            {
              "label": "DNI",
              "value": "40123456"
            },
            {
              "label": "Parentesco",
              "value": "Madre"
            }
          ],
          "actions": [
            {
              "text": "Continuar a firma",
              "href": "apertura-cuenta-firma.html",
              "style": "btn-pb"
            }
          ]
        },
        {
          "key": "apertura-cuenta-firma",
          "title": "Apertura de cuenta · Firma",
          "sub": "Firma la solicitud",
          "kind": "sign",
          "doc": {
            "title": "Solicitud de apertura de cuenta",
            "meta": "1 página · PDF"
          },
          "checklist": [
            "Confirmo que los datos son correctos"
          ]
        },
        {
          "key": "asesor-bienestar",
          "title": "Asesor de bienestar",
          "sub": "Contacta a tu asesor asignado",
          "kind": "list",
          "items": [
            {
              "title": "Lic. Ana Torres",
              "sub": "Asesora de bienestar · Lima",
              "icon": "bi-person-badge",
              "color": "cyan"
            },
            {
              "title": "Psic. Luis Ramos",
              "sub": "Apoyo psicológico · Virtual",
              "icon": "bi-person-heart",
              "color": "orange"
            },
            {
              "title": "Oficina de bienestar UNMSM",
              "sub": "Atención presencial · Lun-Vie 9:00-17:00",
              "icon": "bi-building",
              "color": "blue"
            }
          ],
          "action": {
            "text": "Solicitar cita",
            "style": "btn-pb",
            "toast": "Solicitud de cita enviada"
          }
        }
      ]
    },
    {
      "id": "recursos",
      "navOrder": 7,
      "name": "Recursos",
      "icon": "bi-book",
      "group": "Recursos",
      "desc": "Guías, videos tutoriales y zona de descargas.",
      "entry": "lista",
      "screens": [
        {
          "key": "lista",
          "title": "Recursos",
          "sub": "Guías, videos y descargas de ayuda",
          "kind": "list",
          "items": [
            {
              "title": "Guías",
              "sub": "Documentos PDF de ayuda paso a paso",
              "icon": "bi-journal-text",
              "color": "blue",
              "href": "guias.html"
            },
            {
              "title": "Videos tutoriales",
              "sub": "Aprende a usar el portal y tus trámites",
              "icon": "bi-play-circle",
              "color": "magenta",
              "href": "videos.html"
            },
            {
              "title": "Zona de descargas",
              "sub": "Programas y controladores para tu firma digital",
              "icon": "bi-cloud-arrow-down",
              "color": "cyan",
              "href": "descargas.html"
            }
          ]
        },
        {
          "key": "guias",
          "title": "Guías",
          "sub": "Documentos de ayuda para el beneficiario",
          "kind": "list",
          "search": true,
          "chips": [
            "Todas",
            "Apertura de cuenta",
            "Condición de becario",
            "Subvenciones",
            "Firma digital"
          ],
          "items": [
            {
              "title": "Apertura de cuenta · mayores de edad",
              "sub": "Guía paso a paso · PDF",
              "icon": "bi-file-earmark-pdf",
              "color": "red",
              "href": "guia.html"
            },
            {
              "title": "Apertura de cuenta · menores de edad",
              "sub": "Guía paso a paso · PDF",
              "icon": "bi-file-earmark-pdf",
              "color": "red",
              "href": "guia.html"
            },
            {
              "title": "Solicitud de actualización de condición de becario",
              "sub": "Guía paso a paso · PDF",
              "icon": "bi-file-earmark-pdf",
              "color": "red",
              "href": "guia.html"
            },
            {
              "title": "Solicitud de actualización de condición socioeconómica",
              "sub": "Guía paso a paso · PDF",
              "icon": "bi-file-earmark-pdf",
              "color": "red",
              "href": "guia.html"
            },
            {
              "title": "Visualización de las subvenciones de costos",
              "sub": "Guía paso a paso · PDF",
              "icon": "bi-file-earmark-pdf",
              "color": "red",
              "href": "guia.html"
            },
            {
              "title": "Instalación de tu firma digital",
              "sub": "Guía de instalación · PDF",
              "icon": "bi-file-earmark-pdf",
              "color": "red",
              "href": "guia.html"
            },
            {
              "title": "Certificado de firma digital",
              "sub": "Guía de uso · PDF",
              "icon": "bi-file-earmark-pdf",
              "color": "red",
              "href": "guia.html"
            },
            {
              "title": "Preguntas frecuentes",
              "sub": "Respuestas rápidas · PDF",
              "icon": "bi-file-earmark-pdf",
              "color": "red",
              "href": "guia.html"
            }
          ]
        },
        {
          "key": "guia",
          "title": "Guía del beneficiario",
          "sub": "Documento de ayuda · PDF",
          "kind": "viewer",
          "docTitle": "GUÍA DEL BENEFICIARIO",
          "docSub": "Documento de ayuda · versión 2026",
          "docParas": [
            "Esta guía explica de forma sencilla cómo realizar tus trámites y usar los servicios de la Intranet del Beneficiario.",
            "Recuerda revisar los requisitos y plazos de cada trámite antes de enviarlo. Si tienes dudas, escríbenos a través de la sección Escríbenos."
          ],
          "actions": [
            {
              "text": "Descargar PDF",
              "icon": "bi-download",
              "style": "btn-pb",
              "toast": "Descarga iniciada (simulada)"
            },
            {
              "text": "Volver a Guías",
              "href": "guias.html",
              "style": "btn-pb btn-outline"
            }
          ]
        },
        {
          "key": "videos",
          "title": "Videos tutoriales",
          "sub": "Aprende a usar el portal en minutos",
          "kind": "list",
          "items": [
            {
              "title": "Firma digital para becarios",
              "sub": "Video · 4:12",
              "icon": "bi-play-circle",
              "color": "blue",
              "href": "video.html"
            },
            {
              "title": "Mesa de partes digital",
              "sub": "Video · 3:05",
              "icon": "bi-play-circle",
              "color": "cyan",
              "href": "video.html"
            },
            {
              "title": "Compromiso de Servicio al Perú",
              "sub": "Video · 5:30",
              "icon": "bi-play-circle",
              "color": "green",
              "href": "video.html"
            },
            {
              "title": "Compra de laptop",
              "sub": "Video · 2:48",
              "icon": "bi-play-circle",
              "color": "orange",
              "href": "video.html"
            },
            {
              "title": "Apertura de cuenta",
              "sub": "Video · 4:01",
              "icon": "bi-play-circle",
              "color": "magenta",
              "href": "video.html"
            },
            {
              "title": "Anexo III · Compromiso de matrícula",
              "sub": "Video · 3:20",
              "icon": "bi-play-circle",
              "color": "blue",
              "href": "video.html"
            }
          ]
        },
        {
          "key": "video",
          "title": "Video tutorial",
          "sub": "Reproductor simulado del prototipo",
          "kind": "viewer",
          "docTitle": "VIDEO TUTORIAL",
          "docSub": "Contenido audiovisual de ayuda",
          "docParas": [
            "En el sistema real aquí se reproduce el video tutorial seleccionado.",
            "Puedes verlo cuantas veces necesites antes de iniciar tu trámite."
          ],
          "actions": [
            {
              "text": "Reproducir",
              "icon": "bi-play-fill",
              "style": "btn-pb",
              "toast": "Reproduciendo video (simulado)"
            },
            {
              "text": "Volver a Videos",
              "href": "videos.html",
              "style": "btn-pb btn-outline"
            }
          ]
        },
        {
          "key": "descargas",
          "title": "Zona de descargas",
          "sub": "Programas y controladores de apoyo",
          "kind": "list",
          "items": [
            {
              "title": "Java Runtime Environment (JRE) 8",
              "sub": "Windows · 64 bits · 68 MB",
              "icon": "bi-cup-hot",
              "color": "orange"
            },
            {
              "title": "Drivers de lector SmartCard",
              "sub": "Windows · 64 bits · 12 MB",
              "icon": "bi-usb-drive",
              "color": "blue"
            },
            {
              "title": "SIGNNET",
              "sub": "Software de firma digital · 35 MB",
              "icon": "bi-pen",
              "color": "green"
            },
            {
              "title": "Adobe Acrobat Reader",
              "sub": "Lector de PDF · 210 MB",
              "icon": "bi-file-earmark-pdf",
              "color": "red"
            }
          ],
          "action": {
            "text": "Descargar programa seleccionado",
            "icon": "bi-download",
            "style": "btn-pb",
            "toast": "Descarga iniciada (simulada)"
          }
        }
      ]
    },
    {
      "id": "escribenos",
      "navOrder": 8,
      "name": "Escríbenos",
      "icon": "bi-chat-dots",
      "group": "Ayuda",
      "desc": "Reporta quejas, abuso o bullying y escribe a tu asesor de bienestar.",
      "entry": "lista",
      "screens": [
        {
          "key": "lista",
          "title": "Escríbenos",
          "sub": "Estamos para ayudarte",
          "kind": "list",
          "items": [
            {
              "title": "Quejas, abuso o bullying",
              "sub": "Reporta una situación de forma confidencial",
              "icon": "bi-shield-exclamation",
              "color": "red",
              "href": "quejas.html"
            },
            {
              "title": "Mensaje a tu asesor de bienestar",
              "sub": "Escríbele directamente a tu asesor asignado",
              "icon": "bi-chat-heart",
              "color": "orange",
              "href": "mensaje-asesor.html"
            }
          ]
        },
        {
          "key": "quejas",
          "title": "Quejas, abuso o bullying",
          "sub": "Reporte confidencial",
          "kind": "form",
          "alert": {
            "type": "info",
            "icon": "bi-shield-lock-fill",
            "title": "Reporte confidencial",
            "text": "Tu reporte será tratado con reserva por el equipo de bienestar del beneficiario."
          },
          "sections": [
            {
              "title": "Datos del reporte",
              "fields": [
                {
                  "label": "Tipo de reporte",
                  "value": "Bullying",
                  "type": "select",
                  "options": [
                    "Queja",
                    "Abuso",
                    "Bullying",
                    "Acoso",
                    "Otro"
                  ]
                },
                {
                  "label": "Descripción de la situación",
                  "value": "",
                  "type": "textarea",
                  "required": true,
                  "placeholder": "Cuéntanos qué ocurrió, dónde y cuándo"
                },
                {
                  "label": "Evidencia (opcional)",
                  "value": "Adjuntar imagen o documento",
                  "type": "file"
                }
              ]
            }
          ],
          "note": "Si estás en peligro inmediato, llama a la línea de emergencia 105.",
          "submit": "Enviar reporte",
          "after": "enviado.html"
        },
        {
          "key": "mensaje-asesor",
          "title": "Mensaje a tu asesor de bienestar",
          "sub": "Comunicación directa y confidencial",
          "kind": "form",
          "sections": [
            {
              "title": "Mensaje",
              "fields": [
                {
                  "label": "Asesor",
                  "value": "Lic. Ana Torres",
                  "type": "select",
                  "options": [
                    "Lic. Ana Torres",
                    "Psic. Luis Ramos",
                    "Oficina de bienestar UNMSM"
                  ]
                },
                {
                  "label": "Asunto",
                  "value": "",
                  "required": true,
                  "placeholder": "Ej.: Consulta sobre mi subvención"
                },
                {
                  "label": "Mensaje",
                  "value": "",
                  "type": "textarea",
                  "required": true,
                  "placeholder": "Escribe tu mensaje"
                }
              ]
            }
          ],
          "submit": "Enviar mensaje",
          "after": "enviado.html"
        },
        {
          "key": "enviado",
          "title": "¡Mensaje enviado!",
          "sub": "Tu solicitud fue registrada",
          "kind": "success",
          "icon": "bi-send-check",
          "text": "Nuestro equipo se pondrá en contacto contigo en un plazo máximo de 48 horas hábiles.",
          "action": {
            "text": "Volver a Escríbenos",
            "href": "lista.html"
          },
          "secondary": {
            "text": "Ir al inicio",
            "href": "home/index.html"
          }
        }
      ]
    },
    {
      "id": "interno",
      "name": "Gestión interna",
      "icon": "bi-shield-lock",
      "group": "Interno",
      "desc": "Pantallas de administración para roles OCRI (Publicar), OAGD/TRABAJADOR (Aprende +) y errores del sistema. No se muestran en el menú del becario.",
      "entry": "gestion-contenido",
      "nav": false,
      "screens": [
        {
          "key": "gestion-contenido",
          "title": "Gestión de contenido",
          "sub": "Administración de mensajes y avisos",
          "kind": "list",
          "admin": true,
          "chips": [
            "Todos",
            "Activos",
            "Inactivos"
          ],
          "items": [
            {
              "title": "Aviso de crédito",
              "sub": "Activo · 120 vistas",
              "icon": "bi-megaphone",
              "color": "blue",
              "badge": {
                "text": "Activo",
                "color": "green"
              }
            },
            {
              "title": "Aviso de firma pendiente",
              "sub": "Activo · 89 vistas",
              "icon": "bi-pen",
              "color": "orange",
              "badge": {
                "text": "Activo",
                "color": "green"
              }
            },
            {
              "title": "Aviso TIA PRONABEC",
              "sub": "Inactivo",
              "icon": "bi-info-circle",
              "color": "gray",
              "badge": {
                "text": "Inactivo",
                "color": "gray"
              }
            }
          ],
          "action": {
            "text": "Nuevo aviso",
            "icon": "bi-plus-lg",
            "style": "btn-pb"
          }
        },
        {
          "key": "publicacion",
          "title": "Publicaciones",
          "sub": "Noticias y publicaciones del portal",
          "kind": "list",
          "admin": true,
          "items": [
            {
              "title": "Cronograma 2026-I",
              "sub": "Publicado · 08 dic 2026",
              "icon": "bi-newspaper",
              "color": "blue",
              "badge": {
                "text": "Publicado",
                "color": "green"
              }
            },
            {
              "title": "Convocatoria 2027",
              "sub": "Borrador · 02 dic 2026",
              "icon": "bi-newspaper",
              "color": "gray",
              "badge": {
                "text": "Borrador",
                "color": "gray"
              }
            }
          ],
          "action": {
            "text": "Nueva publicación",
            "icon": "bi-plus-lg",
            "style": "btn-pb"
          }
        },
        {
          "key": "multimedia",
          "title": "Multimedia",
          "sub": "Videos y recursos del portal",
          "kind": "list",
          "admin": true,
          "items": [
            {
              "title": "Bienvenido a tu intranet",
              "sub": "Video · 3:20",
              "icon": "bi-play-circle",
              "color": "blue"
            },
            {
              "title": "Cómo firmar tus documentos",
              "sub": "Video · 5:10",
              "icon": "bi-play-circle",
              "color": "cyan"
            },
            {
              "title": "Guía de rendición de cuentas",
              "sub": "PDF · 1.2 MB",
              "icon": "bi-file-earmark-pdf",
              "color": "red"
            }
          ]
        },
        {
          "key": "gestion-multimedia",
          "title": "Gestión de multimedia",
          "sub": "Administración de videos y recursos",
          "kind": "upload",
          "admin": true,
          "checklist": [
            "Formatos permitidos: MP4, PDF, JPG",
            "Tamaño máximo 50 MB"
          ],
          "files": [
            {
              "name": "bienvenida.mp4",
              "meta": "24 MB · 12 dic 2026"
            },
            {
              "name": "guia_firma.pdf",
              "meta": "1.2 MB · 10 dic 2026"
            }
          ],
          "submit": "Subir archivo"
        },
        {
          "key": "visor",
          "title": "Visor de documentos",
          "sub": "Documento del expediente",
          "kind": "viewer",
          "docTitle": "DOCUMENTO DEL EXPEDIENTE",
          "docSub": "Expediente N.º 2026-004582",
          "docParas": [
            "Este documento forma parte del expediente del beneficiario y se encuentra disponible para su consulta.",
            "Puede descargarlo o solicitar una copia certificada en la oficina de atención."
          ],
          "actions": [
            {
              "text": "Descargar",
              "icon": "bi-download",
              "style": "btn-pb"
            }
          ]
        },
        {
          "key": "visor-archivo-persona",
          "title": "Visor de archivos",
          "sub": "Formatos cargados por el beneficiario",
          "kind": "list",
          "items": [
            {
              "title": "DNI (ambas caras).pdf",
              "sub": "1.1 MB · 12 dic 2026",
              "icon": "bi-file-earmark-person",
              "color": "blue"
            },
            {
              "title": "Constancia de matrícula.pdf",
              "sub": "480 KB · 10 dic 2026",
              "icon": "bi-file-earmark-pdf",
              "color": "red"
            },
            {
              "title": "Foto carnet.jpg",
              "sub": "220 KB · 08 dic 2026",
              "icon": "bi-file-earmark-image",
              "color": "cyan"
            }
          ],
          "action": {
            "text": "Ver documento",
            "icon": "bi-eye",
            "style": "btn-pb btn-outline",
            "href": "visor.html"
          }
        },
        {
          "key": "error-404",
          "title": "Página no encontrada",
          "sub": "Error 404",
          "kind": "error",
          "bare": true,
          "icon": "bi-compass",
          "text": "La página que buscas no existe o fue movida. Verifica el enlace o vuelve al inicio.",
          "action": {
            "text": "Volver al inicio",
            "href": "../home/index.html"
          }
        },
        {
          "key": "error-sistema",
          "title": "Ocurrió un error",
          "sub": "Error del sistema",
          "kind": "error",
          "bare": true,
          "icon": "bi-exclamation-octagon",
          "text": "Estamos presentando problemas técnicos. Inténtalo nuevamente en unos minutos.",
          "action": {
            "text": "Reintentar",
            "href": "../home/index.html"
          }
        }
      ]
    }
  ],
  "nav": [
    {
      "icon": "bi-house-door",
      "label": "Inicio",
      "route": "home/index",
      "module": "home"
    },
    {
      "icon": "bi-clipboard-check",
      "label": "Encuestas",
      "route": "encuestas/lista",
      "module": "encuestas"
    },
    {
      "icon": "bi-plus-lg",
      "label": "Trámite",
      "route": "otros/lista",
      "module": "otros",
      "fab": true
    },
    {
      "icon": "bi-envelope-paper",
      "label": "Bandeja",
      "route": "notificaciones/inbox",
      "module": "notificaciones"
    },
    {
      "icon": "bi-person",
      "label": "Perfil",
      "route": "perfil-usuario/mi-perfil",
      "module": "perfil-usuario"
    }
  ],
  "userMenu": [
    {
      "icon": "bi-person",
      "label": "Mi perfil",
      "route": "perfil-usuario/mi-perfil"
    },
    {
      "icon": "bi-envelope",
      "label": "Bandeja",
      "route": "notificaciones/inbox"
    },
    {
      "icon": "bi-clock-history",
      "label": "Mis trámites",
      "route": "otros/tramites-becario"
    },
    {
      "icon": "bi-box-arrow-right",
      "label": "Cerrar sesión",
      "route": "account/login",
      "danger": true
    }
  ],
  "profileColumn": {
    "contacts": [
      {
        "icon": "bi-telephone",
        "label": "Central telefónica",
        "value": "(01) 612-8230"
      },
      {
        "icon": "bi-phone",
        "label": "Línea gratuita",
        "value": "0800-00018"
      }
    ],
    "social": [
      {
        "icon": "bi-facebook",
        "label": "Facebook",
        "href": "https://www.facebook.com/PRONABEC"
      },
      {
        "icon": "bi-twitter-x",
        "label": "X / Twitter",
        "href": "https://twitter.com/pronabec"
      },
      {
        "icon": "bi-instagram",
        "label": "Instagram",
        "href": "https://www.instagram.com/pronabec"
      },
      {
        "icon": "bi-linkedin",
        "label": "LinkedIn",
        "href": "https://pe.linkedin.com/company/pronabec"
      },
      {
        "icon": "bi-youtube",
        "label": "YouTube",
        "href": "https://www.youtube.com/user/Beca18Oficial/videos"
      }
    ]
  }
};
