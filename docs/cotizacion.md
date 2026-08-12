# Cotización — Página Web Inspira Estudio Dental

| Campo | Detalle |
|---|---|
| Proyecto | Inspira - Estudio Dental |
| Documento base | [requerimientos_software.md](requerimientos_software.md) v1.1 (levantamiento 08 agosto 2026) |
| Versión de esta cotización | 2.1 |
| Fecha | 11 agosto 2026 |
| Vigencia | 30 días naturales (hasta el 10 septiembre 2026) |

## 1. Alcance considerado

Esta cotización cubre el alcance definido en [requerimientos_software.md](requerimientos_software.md): un sitio web informativo de presencia digital (sin agendamiento de citas en línea ni pagos), con página de inicio, listado de tratamientos, ubicación, galería tecnológica, equipo con perfiles individuales de odontólogos, casos "antes y después" clasificados, reviews de Google Maps, reels de Instagram embebidos, accesos a redes sociales, información de contacto y sección de misión/visión/valores.

**Épicas cubiertas:** EP-01 a EP-14 (numeración consecutiva según la v1.1 del documento de requerimientos).

Además de las épicas, esta versión costea explícitamente los requerimientos no funcionales (RNF-01 a RNF-05), las historias de usuario (US-01 a US-06) y los requisitos de privacidad de la sección 9 del documento de requerimientos, que en la versión 1.0 de esta cotización no tenían horas asignadas.

Se asume que el cliente proporciona el contenido y el material fotográfico que ya tiene disponible (ver sección "Supuestos" del documento de requerimientos). No se considera una sesión de fotografía nueva ni fotografía profesional: el equipo del cliente no realizará tomas adicionales, por lo que este servicio no forma parte de la cotización.

> **Reviews (EP-09, RN-04):** las reseñas se extraen de Google Maps como única fuente y se muestran sin editar. El sitio **no** incluye un formulario propio para captar reseñas; quien quiera dejar una será dirigido al perfil de Google Maps de la clínica. El único formulario cotizado es el de contacto (fase 8).

> **Nota sobre los montos:** son una **estimación de referencia** basada en promedios del mercado freelance en Ciudad de México (CDMX) para proyectos de alcance similar. No es una cotización formal/contractual; se recomienda validarla con 2-3 proveedores reales antes de comprometer presupuesto.

## 2. Resumen ejecutivo

| Escenario | Perfil del proveedor | Esfuerzo | Duración estimada | Rango estimado (MXN, pago único) |
|---|---|---|---|---|
| Junior | Freelance en CDMX | 212 h | 12 semanas (~3 meses) | $42,400 – $74,200 |

Este proyecto se cotiza considerando un perfil de desarrollador(a) **junior**, por lo que se usa una tarifa por hora más baja que la de un freelance senior o una agencia. A esto se suman costos recurrentes anuales (dominio y hosting) y, de forma opcional, mantenimiento mensual (ver secciones 4 y 5).

La duración de 12 semanas asume una dedicación de ~20 h/semana; en la sección 7 se detallan escenarios alternativos.

## 3. Desglose por fase de trabajo

Cálculo base sobre una tarifa de freelancer **junior** en CDMX de **$200 – $350 MXN/hora**.

| # | Fase | Entregable | Requerimientos cubiertos | Horas | Subtotal bajo ($200/h) | Subtotal alto ($350/h) |
|---|---|---|---|---|---|---|
| 1 | Descubrimiento y arquitectura de información | Mapa del sitio, estructura de contenidos, definición de tipos de contenido | Sec. 3, NEC-01 a NEC-03 | 10 h | $2,000 | $3,500 |
| 2 | Diseño UI/UX (Figma) | Diseño visual de todas las páginas, sistema de componentes, versión móvil y escritorio | RNF-04, RN-01 | 30 h | $6,000 | $10,500 |
| 3 | Setup técnico y gestor de contenido (CMS) | Modelado de contenidos (tratamientos, odontólogos, casos, reels) y panel para publicar sin intervención de desarrollo | **RNF-05** | 25 h | $5,000 | $8,750 |
| 4 | Desarrollo frontend — páginas base | Inicio, tratamientos, ubicación, contacto, misión/visión/valores | EP-01, EP-03, EP-04, EP-12, EP-13, US-02 | 50 h | $10,000 | $17,500 |
| 5 | Perfiles individuales de odontólogos | Plantilla dinámica de perfil (especialidad, cédula, trayectoria) y navegación de retorno al equipo | EP-06, EP-10, US-05 | 12 h | $2,400 | $4,200 |
| 6 | Galería y casos "antes y después" | Integración y clasificación por tratamiento del material fotográfico ya existente | EP-05, EP-07, EP-08, US-03, RN-02 | 15 h | $3,000 | $5,250 |
| 7 | Integraciones externas | WhatsApp flotante en todas las páginas, Google Maps (ubicación + reviews extraídas, sin edición), enlace al perfil de Google Maps, reels de Instagram, enlaces a redes sociales | EP-02, EP-04, EP-09, EP-11, EP-14, US-01, US-04, US-06, RN-03, RN-04 | 12 h | $2,400 | $4,200 |
| 8 | Formulario de contacto y anti-spam | Formulario de contacto con validación de campos obligatorios, captcha y envío por correo (no incluye formulario de reseñas, ver RN-04) | **RNF-02** | 6 h | $1,200 | $2,100 |
| 9 | Páginas legales y aviso de privacidad | Maquetación de aviso de privacidad y términos; banner de consentimiento (redacción legal **no incluida**, ver sección 6) | Sec. 9 del doc. de requerimientos, RN-02 | 4 h | $800 | $1,400 |
| 10 | Optimización de rendimiento | Compresión y formato de imágenes, carga diferida, verificación de carga ≤ 3 s en 4G | **RNF-01** | 8 h | $1,600 | $2,800 |
| 11 | QA y pruebas | Pruebas responsive (móvil/escritorio), navegadores, validación de los 3 clics máximo, pruebas del formulario de contacto y del CMS, ajustes finales | RNF-04, criterios de aceptación US-01 a US-06 | 16 h | $3,200 | $5,600 |
| 12 | Despliegue y analítica | Configuración de hosting, dominio y SSL, puesta en producción, Google Analytics y Search Console para medir tráfico desde redes | RNF-02, RNF-03, Sec. 13 (criterios de éxito) | 8 h | $1,600 | $2,800 |
| 13 | Gestión de proyecto | Comunicación con cliente, revisiones, coordinación de entregables durante las 12 semanas | — | 16 h | $3,200 | $5,600 |
| | **Total** | | | **212 h** | **$42,400** | **$74,200** |

### 3.1 Alternativa de menor costo para la fase 3 (CMS)

El **RNF-05** exige que "nuevo contenido (tratamiento, odontólogo, caso) sea publicable sin intervención de desarrollo". Eso obliga a un gestor de contenido, que es la fase 3 (25 h).

Si el cliente prefiere reducir el presupuesto inicial, la alternativa es construir el sitio con contenido estático: se ahorran las 25 h (**–$5,000 a –$8,750 MXN**), pero **el RNF-05 no se cumple** y cada alta de tratamiento, odontólogo o caso "antes y después" pasaría a cobrarse como modificación bajo el plan de mantenimiento ([acuerdos.md](acuerdos.md), sección 5.3). Dado que la clínica publica contenido de forma activa en Instagram, se recomienda conservar el CMS.

## 4. Costos recurrentes (no incluidos en el pago único)

| Concepto | Descripción | Costo estimado |
|---|---|---|
| Dominio (.com o .mx) | Registro anual | $250 – $700 MXN/año |
| Hosting | Hosting compartido o administrado, dimensionado para cumplir el uptime ≥ 99% del RNF-03 | $1,500 – $6,000 MXN/año |
| Certificado SSL | Generalmente incluido con el hosting (RNF-02) | $0 (incluido) |
| Mantenimiento (opcional) | Actualizaciones, respaldos, cambios menores de contenido, soporte. Planes detallados en [acuerdos.md](acuerdos.md) sección 5.2 | $1,500 – $4,000 MXN/mes |

## 5. Servicios opcionales (no incluidos en el rango base)

| Servicio | Descripción | Costo estimado |
|---|---|---|
| Redacción de contenido / copywriting | Textos de tratamientos, "Nosotros", misión/visión | $4,000 – $9,000 MXN |
| Redacción legal del aviso de privacidad | Elaboración del texto por un tercero especializado (la fase 9 solo maqueta el texto que provea el cliente) | $2,000 – $5,000 MXN |
| SEO inicial / posicionamiento básico | Optimización on-page, metadatos, Google Business Profile | $5,000 – $12,000 MXN |
| Blog / preguntas frecuentes | Sección editorial sugerida en [notas.md](../notas.md); no forma parte de las épicas EP-01 a EP-14 | $6,000 – $14,000 MXN |
| Sistema de agendamiento de citas en línea | Fuera del alcance actual (ver Supuestos del documento de requerimientos); se cotizaría como fase adicional | Por definir |

## 6. Exclusiones

- Sistema de citas en línea y pagos (excluidos del alcance actual, ver sección "Supuestos" del documento de requerimientos).
- Sesión de fotografía nueva o fotografía profesional: se trabajará únicamente con el material fotográfico que el cliente ya tiene disponible.
- Recolección y archivo del consentimiento informado de los pacientes (RN-02): es responsabilidad del cliente entregarlo antes de publicar cada caso.
- Formulario propio para captar reseñas: por RN-04 las reviews provienen únicamente de Google Maps y el sitio solo enlaza al perfil de la clínica.
- Redacción de contenido y redacción legal del aviso de privacidad (cotizadas como opcionales en la sección 5).
- Campañas de publicidad paga (Meta Ads, Google Ads).
- Traducción del sitio a otros idiomas.
- Blog, sección de recursos y cualquier funcionalidad de [notas.md](../notas.md) que no esté registrada como épica en el documento de requerimientos.

## 7. Calendario del proyecto

### 7.1 Supuestos del calendario

- **Dedicación considerada:** ~20 h/semana (medio tiempo), de lunes a viernes.
- **Fecha de inicio de ejemplo:** lunes **24 de agosto de 2026**. La fecha real se define con el cliente ("De tiempo: fecha de lanzamiento por definir", sección 10 del documento de requerimientos); todo el calendario es relativo a la semana 1 y se recorre en bloque si el arranque cambia.
- El calendario arranca al recibir el anticipo ([acuerdos.md](acuerdos.md), sección 4).
- El cliente responde retroalimentación y aprueba entregables en **máximo 5 días hábiles** por etapa ([acuerdos.md](acuerdos.md), sección 2). Retrasos mayores desplazan la fecha de entrega día por día.
- Las 12 semanas incluyen ~13% de holgura sobre las 212 h estimadas (240 h de capacidad).

### 7.2 Escenarios de duración

| Dedicación semanal | Duración estimada | Comentario |
|---|---|---|
| 10 h/semana | ~22 semanas (~5.5 meses) | Compatible solo con un plan de pagos extendido |
| **20 h/semana** | **12 semanas (~3 meses)** | **Escenario recomendado**, alineado con el Plan C de [acuerdos.md](acuerdos.md) |
| 30 h/semana | ~8 semanas (~2 meses) | Requiere que el cliente entregue todo el contenido en la semana 1 |
| 40 h/semana | ~6 semanas (~1.5 meses) | Tiempo completo; poca holgura ante retrasos de contenido |

### 7.3 Plan de trabajo por fase (escenario de 12 semanas)

| # | Fase | Horas | Semanas | Fechas (inicio 24-ago-2026) | Depende de |
|---|---|---|---|---|---|
| 1 | Descubrimiento y arquitectura de información | 10 h | S1 | 24 ago – 28 ago | Anticipo |
| 2 | Diseño UI/UX (Figma) | 30 h | S1 – S3 | 24 ago – 11 sep | Fase 1 |
| 3 | Setup técnico y CMS | 25 h | S3 – S5 | 07 sep – 25 sep | Fase 2 aprobada |
| 4 | Desarrollo frontend — páginas base | 50 h | S4 – S8 | 14 sep – 16 oct | Fases 2 y 3 |
| 5 | Perfiles individuales de odontólogos | 12 h | S7 – S8 | 05 oct – 16 oct | Fase 4 + contenido del equipo |
| 6 | Galería y casos "antes y después" | 15 h | S8 – S9 | 12 oct – 23 oct | Fase 4 + fotografías con consentimiento |
| 7 | Integraciones externas | 12 h | S9 – S10 | 19 oct – 30 oct | Fase 4 + accesos del cliente |
| 8 | Formulario de contacto y anti-spam | 6 h | S10 | 26 oct – 30 oct | Fase 4 |
| 9 | Páginas legales y aviso de privacidad | 4 h | S10 | 26 oct – 30 oct | Texto legal del cliente |
| 10 | Optimización de rendimiento | 8 h | S11 | 02 nov – 06 nov | Fases 4 a 9 |
| 11 | QA y pruebas | 16 h | S11 – S12 | 02 nov – 13 nov | Fase 10 |
| 12 | Despliegue y analítica | 8 h | S12 | 09 nov – 13 nov | Fase 11 + dominio contratado |
| 13 | Gestión de proyecto | 16 h | S1 – S12 (transversal) | 24 ago – 13 nov | — |

**Entrega final estimada:** viernes **13 de noviembre de 2026**.
**Garantía de corrección de errores (30 días, [acuerdos.md](acuerdos.md) sección 2):** hasta el **13 de diciembre de 2026**.

### 7.4 Diagrama de Gantt

```mermaid
gantt
    title Inspira Estudio Dental — Plan de trabajo (12 semanas, ~20 h/semana)
    dateFormat  YYYY-MM-DD
    axisFormat  %d-%b

    section Hitos
    Kickoff + anticipo 40%              :milestone, h0, 2026-08-24, 0d
    Límite entrega de contenido cliente :milestone, crit, h1, 2026-09-04, 0d
    Aprobación de diseño + pago 30%     :milestone, crit, h2, 2026-09-11, 0d
    Demo de avance                      :milestone, h3, 2026-10-16, 0d
    Sitio en staging para revisión      :milestone, h4, 2026-11-06, 0d
    Entrega final + pago 30%            :milestone, crit, h5, 2026-11-13, 0d

    section Definición
    1. Descubrimiento y arq. de información :f1, 2026-08-24, 2026-08-28
    2. Diseño UI/UX (Figma)                 :f2, 2026-08-24, 2026-09-11

    section Construcción
    3. Setup técnico y CMS                  :f3, 2026-09-07, 2026-09-25
    4. Frontend paginas base                :crit, f4, 2026-09-14, 2026-10-16
    5. Perfiles de odontologos              :f5, 2026-10-05, 2026-10-16
    6. Galeria y casos antes/despues        :f6, 2026-10-12, 2026-10-23
    7. Integraciones externas               :f7, 2026-10-19, 2026-10-30
    8. Formulario de contacto y anti-spam   :f8, 2026-10-26, 2026-10-30
    9. Paginas legales y aviso de privacidad :f9, 2026-10-26, 2026-10-30

    section Cierre
    10. Optimizacion de rendimiento         :f10, 2026-11-02, 2026-11-06
    11. QA y pruebas                        :crit, f11, 2026-11-02, 2026-11-13
    12. Despliegue y analitica              :f12, 2026-11-09, 2026-11-13

    section Transversal
    13. Gestion de proyecto                 :active, f13, 2026-08-24, 2026-11-13
    Garantia (30 dias)                      :done, g1, 2026-11-13, 2026-12-13
```

### 7.5 Hitos y pagos

Los hitos se alinean con el **Plan C — 3 pagos** de [acuerdos.md](acuerdos.md) sección 4. Con el Plan A o B las fechas de trabajo no cambian, solo el calendario de cobro.

| Hito | Fecha estimada | Entregable / condición | Pago (Plan C) |
|---|---|---|---|
| H0 — Kickoff | 24 ago 2026 | Anticipo recibido, inicio del proyecto | 40% |
| H1 — Entrega de contenido | 04 sep 2026 | El cliente entrega textos, fotografías y consentimientos (RN-02) | — |
| H2 — Aprobación de diseño | 11 sep 2026 | Diseño UI/UX aprobado en Figma | 30% |
| H3 — Demo de avance | 16 oct 2026 | Páginas base navegables y perfiles de odontólogos | — |
| H4 — Staging | 06 nov 2026 | Sitio completo en entorno de pruebas para revisión final del cliente | — |
| H5 — Entrega final | 13 nov 2026 | Sitio publicado, accesos entregados, garantía iniciada | 30% |

### 7.6 Ruta crítica y riesgos del calendario

La ruta crítica es **Fase 2 (diseño) → Fase 4 (frontend) → Fase 11 (QA) → Fase 12 (despliegue)**. Un retraso en cualquiera de estas fases desplaza la entrega final día por día.

| Riesgo del calendario | Origen | Impacto | Mitigación |
|---|---|---|---|
| Contenido y fotografías entregados después del 04 sep | Riesgo 1, sección 12 del doc. de requerimientos | Desplaza fases 4, 5 y 6 | Fecha límite explícita en H1 y uso de contenido genérico temporal para no bloquear el desarrollo |
| Aprobación de diseño más allá de 5 días hábiles | Sección 2 de [acuerdos.md](acuerdos.md) | Desplaza toda la construcción | Ventana de revisión acordada en H2; el proyecto se pausa según sección 3 de acuerdos.md |
| Consentimientos informados pendientes (RN-02) | Riesgo 2, sección 12 del doc. de requerimientos | Bloquea la publicación de la galería (fase 6) | Publicar el sitio sin los casos faltantes e incorporarlos después vía CMS |
| Falta de accesos a Google Business Profile / WhatsApp | Sección 2 de [acuerdos.md](acuerdos.md) | Bloquea fase 7 | Solicitar los accesos durante la semana 1 |
| Dominio contratado tarde | Supuestos del doc. de requerimientos | Bloquea fase 12 y la propagación DNS | Contratar dominio y hosting antes de la semana 10 |

## 8. Vigencia

Esta estimación tiene una vigencia referencial de 30 días a partir de la fecha de este documento (hasta el **10 de septiembre de 2026**) y debe confirmarse con cotizaciones formales antes de iniciar el proyecto.

---

## Anexo A — Cambios respecto a la versión 1.0

La versión 1.0 de esta cotización declaraba un total de 168 h ($33,600 – $58,800 MXN), pero **sus propias partidas sumaban 158 h**: el total tenía un error aritmético de 10 h. La línea base real de comparación es, por lo tanto, 158 h.

Al revisar esa versión contra [requerimientos_software.md](requerimientos_software.md) se detectaron además requerimientos comprometidos en el documento pero sin horas asignadas. Los cambios son:

| Cambio | Horas | Motivo |
|---|---|---|
| Nueva fase 3 — Setup técnico y CMS | +25 h | El RNF-05 exige publicar contenido nuevo sin intervención de desarrollo; no había ninguna partida que lo cubriera. Ver alternativa en 3.1 |
| Nueva fase 8 — Formulario de contacto y anti-spam | +6 h | El RNF-02 exige validación y protección anti-spam en el formulario de contacto |
| Nueva fase 9 — Páginas legales y aviso de privacidad | +4 h | La sección 9 del documento de requerimientos exige aviso de privacidad visible en el sitio |
| Nueva fase 10 — Optimización de rendimiento | +8 h | El RNF-01 fija un umbral medible (carga ≤ 3 s en 4G) que requiere trabajo específico de optimización de imágenes y carga |
| Analítica añadida a la fase 12 (despliegue) | +3 h | Los criterios de éxito de la sección 13 miden tráfico desde redes sociales y contactos vía WhatsApp; sin analítica no son verificables |
| QA ampliado de 12 h a 16 h | +4 h | Se añaden a las pruebas el formulario de contacto, el CMS y la verificación del "máximo 3 clics" del RNF-04 |
| Gestión de proyecto ampliada de 12 h a 16 h | +4 h | Proporcional a un proyecto de 12 semanas con 6 hitos de aprobación del cliente |
| **Total** | **158 h → 212 h** | **$42,400 – $74,200 MXN** |

### Cambios de la versión 2.1 (alineación con requerimientos v1.1)

| Cambio | Efecto |
|---|---|
| Renumeración de épicas a EP-01 … EP-14 consecutivas (EP-11→EP-10, EP-12→EP-11, EP-13→EP-12, EP-14→EP-13, EP-15→EP-14) | Actualizadas todas las referencias de la columna "Requerimientos cubiertos" |
| Eliminado el formulario de captación de reseñas (RN-04: las reviews solo se extraen de Google Maps) | Fase 8 pasa de 10 h a 6 h (−$800 a −$1,400 MXN) y se añade a exclusiones |
| Corregida la línea base de comparación de 168 h a 158 h | El total v1.0 no coincidía con la suma de sus partidas |
