# Cotización — Página Web Inspira Estudio Dental

| Campo | Detalle |
|---|---|
| Proyecto | Inspira - Estudio Dental |
| Documento base | [requerimientos_software.md](../requerimientos_software.md) v1.5 (levantamiento 08 agosto 2026) |
| Versión de esta cotización | 3.2 |
| Fecha | 07 septiembre 2026 |
| Vigencia | 30 días naturales (hasta el 07 octubre 2026) |

## 1. Alcance considerado

Esta cotización cubre el alcance definido en [requerimientos_software.md](../requerimientos_software.md): un sitio web informativo de presencia digital (sin agendamiento de citas en línea ni pagos), con página de inicio, listado y **detalle de tratamientos con vídeo explicativo**, **el diseño de sonrisa como tratamiento integral por fases**, **cuestionario de orientación**, ubicación, galería tecnológica, equipo con perfiles individuales de odontólogos y la misión/visión/valores en ese mismo apartado, casos "antes y después" clasificados, reviews de Google Maps, reels de Instagram embebidos, accesos a redes sociales, información de contacto y **preguntas frecuentes (FAQ) al cierre de cada apartado del sitio**.

**Épicas cubiertas:** EP-01 a EP-20 (v1.5 del documento de requerimientos, agrupadas por módulo).

Además de las épicas, esta versión costea los requerimientos no funcionales (RNF-01 a RNF-05), las historias de usuario (US-01 a US-10) y los requisitos de privacidad de la sección 9 del documento de requerimientos.

Se asume que el cliente proporciona el contenido y el material fotográfico que ya tiene disponible (ver sección "Supuestos" del documento de requerimientos). No se considera una sesión de fotografía nueva ni fotografía profesional: el equipo del cliente no realizará tomas adicionales, por lo que este servicio no forma parte de la cotización.

> **Vídeos de tratamiento (EP-16):** la cotización cubre el **montaje y la integración** de los vídeos en el sitio. La **grabación y producción** de cada vídeo es responsabilidad del cliente y no está incluida.

> **Reviews (EP-09, RN-04):** las reseñas se extraen de Google Maps como única fuente y se muestran sin editar. El sitio **no** incluye un formulario propio para captar reseñas; quien quiera dejar una será dirigido al perfil de Google Maps de la clínica.

> **Sin formularios (RN-03, RNF-02):** el sitio **no incluye formulario de contacto** ni sistema de citas. Todo el contacto y el agendamiento se realizan por WhatsApp, por lo que no se cotiza desarrollo de formularios, validación de campos ni protección anti-spam.

> **Preguntas frecuentes (EP-19, RN-05):** la FAQ **no es una página del menú**: se cotiza como bloque de cierre de cada apartado —Inicio, Tratamientos, Equipo, Cuestionario, Contacto y Casos—, cada uno con sus propias preguntas y sus datos estructurados, sin repetirlas entre apartados. Aporta al posicionamiento en buscadores; la estrategia de palabras clave y el trabajo continuo de SEO siguen siendo un servicio aparte (sección 8.1). Las preguntas y respuestas las provee la clínica.

> **Diseño de sonrisa (EP-20):** es un tratamiento integral que encadena varias fases de rehabilitación y culmina en ortodoncia, por lo que necesita una plantilla propia que explique ese recorrido, además de la jerarquía que lo destaca —junto con ortodoncia— sobre el resto del listado (EP-03). Las fases y su orden las define la clínica; la cotización cubre el diseño y el desarrollo, no el contenido clínico.

> **Nota sobre los montos:** son una **estimación de referencia** basada en promedios del mercado freelance en Ciudad de México (CDMX) para proyectos de alcance similar. No es una cotización formal/contractual.

## 2. Resumen ejecutivo

Esta versión presenta **dos escenarios de tarifa** sobre el mismo alcance y el mismo esfuerzo estimado (292 h). Lo único que cambia es el precio por hora del desarrollo; el trabajo entregado es idéntico.

| Escenario | Tarifa por hora | Esfuerzo | Duración estimada | Total (MXN, pago único) |
|---|---|---|---|---|
| **Opción A — Tarifa estándar** | $200 MXN/h | 292 h | 16 semanas (~4 meses) | **$58,400** |
| **Opción B — Tarifa preferencial** | $100 MXN/h | 292 h | 16 semanas (~4 meses) | **$29,200** |

A ambos escenarios se suman los costos recurrentes anuales (dominio y hosting) y, de forma opcional, el mantenimiento mensual (secciones 6 y 7).

La duración de 16 semanas asume una dedicación de ~20 h/semana; en la sección 9 se detallan escenarios alternativos.

## 3. Desglose por fase de trabajo

| # | Fase | Entregable | Requerimientos cubiertos | Horas | Opción B ($100/h) | Opción A ($200/h) |
|---|---|---|---|---|---|---|
| 1 | Descubrimiento y arquitectura de información | Mapa del sitio, estructura de contenidos, definición de tipos de contenido | Sec. 3, NEC-01 a NEC-03 | 10 h | $1,000 | $2,000 |
| 2 | Diseño UI/UX (Figma) | Diseño visual de todas las páginas, sistema de componentes, versión móvil y escritorio | RNF-04, RN-01 | 38 h | $3,800 | $7,600 |
| 3 | Setup técnico y gestor de contenido (CMS) | Modelado de contenidos (tratamientos, detalle, vídeos, odontólogos, casos, reels) y panel para publicar sin intervención de desarrollo | **RNF-05** | 28 h | $2,800 | $5,600 |
| 4 | Desarrollo frontend — páginas base | Inicio, listado de tratamientos con la jerarquía de diseño de sonrisa y ortodoncia, ubicación, contacto, misión/visión/valores dentro de Equipo | EP-01, **EP-03**, EP-04, EP-12, EP-13, US-02, RN-06 | 54 h | $5,400 | $10,800 |
| 5 | Páginas de detalle de tratamiento | Plantilla de detalle (en qué consiste, proceso y cuidados) y la variante por fases del **diseño de sonrisa**, ambas conectadas al CMS | **EP-15**, **EP-20**, US-07, US-10 | 26 h | $2,600 | $5,200 |
| 6 | Vídeo explicativo por tratamiento | Integración del reproductor, carga diferida y versión móvil (montaje, **no producción**) | **EP-16**, US-07 | 4 h | $400 | $800 |
| 7 | CTA contextual de WhatsApp | Botón al cierre del detalle con mensaje prellenado que identifica el tratamiento | **EP-17**, US-07, RN-03 | 3 h | $300 | $600 |
| 8 | Cuestionario de orientación | Banner de acceso, preguntas, lógica de resultado, sugerencia de tratamientos y traspaso a WhatsApp | **EP-18**, US-08, RN-01 | 18 h | $1,800 | $3,600 |
| 9 | Perfiles individuales de odontólogos | Plantilla dinámica de perfil (especialidad, cédula, trayectoria) y navegación de retorno al equipo | EP-06, EP-10, US-05 | 12 h | $1,200 | $2,400 |
| 10 | Galería y casos "antes y después" | Integración y clasificación por tratamiento del material fotográfico ya existente | EP-05, EP-07, EP-08, US-03, RN-02 | 15 h | $1,500 | $3,000 |
| 11 | Integraciones externas | WhatsApp flotante, Google Maps (ubicación + reviews sin edición), enlace al perfil de Google Maps, reels de Instagram, enlaces a redes sociales | EP-02, EP-09, EP-11, EP-14, US-01, US-04, US-06, RN-04 | 12 h | $1,200 | $2,400 |
| 12 | Preguntas frecuentes (FAQ) | Bloque de acordeón al cierre de los seis apartados del sitio, tipo de contenido en el CMS con asignación por apartado, datos estructurados por bloque y preguntas del tratamiento dentro de su detalle | **EP-19**, US-09, RN-05 | 13 h | $1,300 | $2,600 |
| 13 | Páginas legales y aviso de privacidad | Maquetación de aviso de privacidad y términos; banner de consentimiento (redacción legal **no incluida**) | Sec. 9 del doc. de requerimientos, RN-02 | 4 h | $400 | $800 |
| 14 | Optimización de rendimiento | Compresión de imágenes y vídeos, carga diferida, verificación de carga ≤ 3 s en 4G | **RNF-01** | 9 h | $900 | $1,800 |
| 15 | QA y pruebas | Pruebas responsive, navegadores, validación de los 3 clics máximo, pruebas del cuestionario, de la FAQ y del CMS | RNF-04, criterios de aceptación US-01 a US-10 | 20 h | $2,000 | $4,000 |
| 16 | Despliegue y analítica | Configuración de hosting, dominio y SSL, puesta en producción, Google Analytics y Search Console | RNF-02, RNF-03, Sec. 13 (criterios de éxito) | 8 h | $800 | $1,600 |
| 17 | Gestión de proyecto | Comunicación con cliente, revisiones, coordinación de entregables durante las 16 semanas | — | 18 h | $1,800 | $3,600 |
| | **Total** | | | **292 h** | **$29,200** | **$58,400** |

### 3.1 Alternativa de menor costo para la fase 3 (CMS)

El **RNF-05** exige que "nuevo contenido (tratamiento, odontólogo, caso) sea publicable sin intervención de desarrollo". Eso obliga a un gestor de contenido, que es la fase 3 (28 h).

Si el cliente prefiere reducir el presupuesto inicial, la alternativa es construir el sitio con contenido estático: se ahorran las 28 h (**–$2,800** en la Opción B, **–$5,600** en la Opción A), pero **el RNF-05 no se cumple** y cada alta de tratamiento, odontólogo, pregunta frecuente o caso "antes y después" pasaría a cobrarse como modificación bajo el plan de mantenimiento ([acuerdos.md](acuerdos.md), sección 5.3). Dado que la clínica publica contenido de forma activa en Instagram, se recomienda conservar el CMS.

## 4. Opción A — Tarifa estándar ($200 MXN/hora)

**Total del proyecto: $58,400 MXN** (292 h × $200)

Corresponde al piso del rango de mercado para perfil junior en CDMX ($200 – $350 MXN/hora).

### 4.1 Distribución por bloque de trabajo

| Bloque | Fases | Horas | Monto | % del total |
|---|---|---|---|---|
| Definición y diseño | 1, 2 | 48 h | $9,600 | 16.4% |
| Base técnica (CMS) | 3 | 28 h | $5,600 | 9.6% |
| Desarrollo del sitio | 4, 9, 10, 11 | 93 h | $18,600 | 31.8% |
| Módulo de tratamientos | 5, 6, 7, 8 | 51 h | $10,200 | 17.5% |
| FAQ, legales y rendimiento | 12, 13, 14 | 26 h | $5,200 | 8.9% |
| Cierre (QA, despliegue) | 15, 16 | 28 h | $5,600 | 9.6% |
| Gestión de proyecto | 17 | 18 h | $3,600 | 6.2% |
| **Total** | | **292 h** | **$58,400** | **100%** |

### 4.2 Calendario de pagos (según [acuerdos.md](acuerdos.md) sección 4)

| Plan | Pago 1 | Pago 2 | Pago 3 |
|---|---|---|---|
| Plan A — Pago único (100%) | $58,400 | — | — |
| Plan B — 2 pagos (50/50) | $29,200 | $29,200 | — |
| Plan C — 3 pagos (40/30/30) | $23,360 | $17,520 | $17,520 |

## 5. Opción B — Tarifa preferencial ($100 MXN/hora)

**Total del proyecto: $29,200 MXN** (292 h × $100)

Corresponde a la mitad del piso de mercado. Es una tarifa de primer proyecto / portafolio: el alcance, el esfuerzo y los entregables son exactamente los mismos que en la Opción A.

### 5.1 Distribución por bloque de trabajo

| Bloque | Fases | Horas | Monto | % del total |
|---|---|---|---|---|
| Definición y diseño | 1, 2 | 48 h | $4,800 | 16.4% |
| Base técnica (CMS) | 3 | 28 h | $2,800 | 9.6% |
| Desarrollo del sitio | 4, 9, 10, 11 | 93 h | $9,300 | 31.8% |
| Módulo de tratamientos | 5, 6, 7, 8 | 51 h | $5,100 | 17.5% |
| FAQ, legales y rendimiento | 12, 13, 14 | 26 h | $2,600 | 8.9% |
| Cierre (QA, despliegue) | 15, 16 | 28 h | $2,800 | 9.6% |
| Gestión de proyecto | 17 | 18 h | $1,800 | 6.2% |
| **Total** | | **292 h** | **$29,200** | **100%** |

### 5.2 Calendario de pagos (según [acuerdos.md](acuerdos.md) sección 4)

| Plan | Pago 1 | Pago 2 | Pago 3 |
|---|---|---|---|
| Plan A — Pago único (100%) | $29,200 | — | — |
| Plan B — 2 pagos (50/50) | $14,600 | $14,600 | — |
| Plan C — 3 pagos (40/30/30) | $11,680 | $8,760 | $8,760 |

## 6. Comparación de las dos opciones

| Concepto | Opción B ($100/h) | Opción A ($200/h) | Diferencia |
|---|---|---|---|
| Tarifa por hora | $100 | $200 | +$100 (×2) |
| Horas estimadas | 292 h | 292 h | Sin cambio |
| **Total del proyecto** | **$29,200** | **$58,400** | **+$29,200** |
| Pago inicial con Plan C (40%) | $11,680 | $23,360 | +$11,680 |
| Ingreso mensual equivalente (16 semanas, ~20 h/sem) | ~$7,300/mes | ~$14,600/mes | +$7,300/mes |
| Alcance entregado | EP-01 a EP-20 | EP-01 a EP-20 | Idéntico |
| Duración | 16 semanas | 16 semanas | Idéntica |
| Posición vs. mercado junior CDMX ($200–$350/h) | 50% por debajo del piso | En el piso del rango | — |

### 6.1 Lectura de la comparación

- **El alcance no cambia entre opciones.** La diferencia de $29,200 MXN es únicamente el valor asignado a la hora de trabajo, no una diferencia de entregables, calidad o tiempo.
- **La Opción B queda por debajo del piso de mercado.** A $100/h, un proyecto de 292 h equivale a ~$7,300 MXN mensuales durante 4 meses trabajando medio tiempo. Es una tarifa sostenible solo como proyecto de portafolio o primer cliente, no como referencia para cotizaciones futuras.
- **El punto de equilibrio no cambia con la tarifa.** Los costos recurrentes (dominio, hosting) y el mantenimiento se cobran igual en ambos escenarios: son gastos del cliente, no del desarrollo.
- **Efecto sobre el trabajo extra.** La tarifa elegida define también el costo de cambios fuera de alcance ([acuerdos.md](acuerdos.md) sección 5.3): a $100/h una nueva sección de 10 h cuesta $1,000; a $200/h cuesta $2,000.
- **Recomendación.** Si se opta por la Opción B, conviene dejar por escrito que es una tarifa preferencial por única vez y que el mantenimiento y las ampliaciones posteriores se cobran a tarifa estándar.

## 7. Costos recurrentes (no incluidos en el pago único)

Estos costos son del cliente y se pagan directamente al proveedor de dominio y hosting. Son idénticos en la Opción A y en la Opción B.

### 7.1 Costo anual

| Concepto | Descripción | Costo estimado |
|---|---|---|
| Dominio (.com o .mx) | Registro anual del nombre del sitio | $250 – $700 MXN/año |
| Hosting | Servidor donde vive el sitio, dimensionado para cumplir el uptime ≥ 99% del RNF-03 | $1,500 – $6,000 MXN/año |
| Certificado SSL | Generalmente incluido con el hosting (RNF-02) | $0 (incluido) |
| **Total recurrente** | | **$1,750 – $6,700 MXN/año** |

### 7.2 Proyección a 1, 5 y 10 años

| Periodo | Dominio | Hosting | Total estimado |
|---|---|---|---|
| 1 año | $250 – $700 | $1,500 – $6,000 | **$1,750 – $6,700** |
| 5 años | $1,250 – $3,500 | $7,500 – $30,000 | **$8,750 – $33,500** |
| 10 años | $2,500 – $7,000 | $15,000 – $60,000 | **$17,500 – $67,000** |

> Los montos a 5 y 10 años son la suma lineal del costo anual y no consideran inflación ni aumentos del proveedor. Muchos proveedores ofrecen el primer año con descuento y renuevan más caro, por lo que conviene revisar el precio de renovación antes de contratar. Contratar varios años por adelantado suele reducir el costo total.

### 7.3 Mantenimiento mensual (opcional)

| Concepto | Costo |
|---|---|
| Mantenimiento mensual | $1,500 – $4,000 MXN/mes según plan |

Planes detallados en [acuerdos.md](acuerdos.md) sección 5.2.

## 8. Servicios opcionales y exclusiones

### 8.1 Servicios opcionales (no incluidos en el total)

| Servicio | Descripción | Costo estimado |
|---|---|---|
| Redacción de contenido / copywriting | Textos de tratamientos, de las fases del diseño de sonrisa (EP-20) y de la misión/visión/valores del apartado de Equipo | $4,000 – $9,000 MXN |
| Redacción legal del aviso de privacidad | Elaboración del texto por un tercero especializado (la fase 13 solo maqueta el texto que provea el cliente) | $2,000 – $5,000 MXN |
| SEO inicial / posicionamiento | Estrategia de palabras clave, optimización on-page del resto del sitio, metadatos y Google Business Profile. La FAQ (EP-19) ya aporta parte del beneficio, pero no sustituye este trabajo | $5,000 – $12,000 MXN |
| Redacción de las preguntas frecuentes | Elaboración de las preguntas y respuestas de los seis bloques de FAQ si la clínica prefiere no redactarlas (la fase 12 solo las publica) | $2,000 – $4,000 MXN |
| Producción de vídeos de tratamiento | Grabación y edición de los vídeos de EP-16 (la fase 6 solo los integra al sitio) | Por definir |
| Blog / sección de recursos | Sección editorial con publicaciones periódicas, sugerida en [notas.md](../notas.md); distinta de la FAQ y fuera de las épicas EP-01 a EP-20 | $6,000 – $14,000 MXN |
| Sistema de agendamiento de citas en línea | Fuera del alcance actual; se cotizaría como fase adicional | Por definir |

### 8.2 Exclusiones

- Sistema de citas en línea y pagos.
- **Formulario de contacto**: por RN-03 el contacto y el agendamiento se realizan exclusivamente por WhatsApp. El sitio no incluye formularios de captación de datos.
- Redacción de las preguntas y respuestas de la FAQ: las provee la clínica (ver servicio opcional en 8.1).
- Sesión de fotografía nueva o fotografía profesional: se trabajará únicamente con el material que el cliente ya tiene.
- Grabación y producción de los vídeos explicativos de tratamiento (EP-16); la cotización solo cubre su integración.
- Recolección y archivo del consentimiento informado de los pacientes (RN-02): es responsabilidad del cliente entregarlo antes de publicar cada caso.
- Formulario propio para captar reseñas: por RN-04 las reviews provienen únicamente de Google Maps.
- Redacción de contenido y redacción legal del aviso de privacidad.
- Campañas de publicidad paga (Meta Ads, Google Ads).
- Traducción del sitio a otros idiomas.
- Blog o sección de recursos con publicaciones periódicas, y cualquier funcionalidad de [notas.md](../notas.md) que no esté registrada como épica.

## 9. Calendario del proyecto

### 9.1 Supuestos del calendario

- **Dedicación considerada:** ~20 h/semana (medio tiempo), de lunes a viernes.
- **Fecha de inicio de ejemplo:** lunes **24 de agosto de 2026**. La fecha real se define con el cliente; todo el calendario es relativo a la semana 1 y se recorre en bloque si el arranque cambia.
- El calendario arranca al recibir el anticipo ([acuerdos.md](acuerdos.md), sección 4).
- El cliente responde retroalimentación y aprueba entregables en **máximo 5 días hábiles** por etapa. Retrasos mayores desplazan la fecha de entrega día por día.
- Las 16 semanas incluyen ~9% de holgura sobre las 292 h estimadas (320 h de capacidad).

### 9.2 Escenarios de duración

| Dedicación semanal | Duración estimada | Comentario |
|---|---|---|
| 10 h/semana | ~32 semanas (~7.5 meses) | Compatible solo con un plan de pagos extendido |
| **20 h/semana** | **16 semanas (~4 meses)** | **Escenario recomendado**, alineado con el Plan C de [acuerdos.md](acuerdos.md) |
| 30 h/semana | ~11 semanas (~2.5 meses) | Requiere que el cliente entregue todo el contenido en la semana 1 |
| 40 h/semana | ~8 semanas (~2 meses) | Tiempo completo; poca holgura ante retrasos de contenido |

### 9.3 Plan de trabajo por fase (escenario de 16 semanas)

| # | Fase | Horas | Semanas | Fechas (inicio 24-ago-2026) | Depende de |
|---|---|---|---|---|---|
| 1 | Descubrimiento y arquitectura de información | 10 h | S1 | 24 ago – 28 ago | Anticipo |
| 2 | Diseño UI/UX (Figma) | 38 h | S1 – S4 | 24 ago – 18 sep | Fase 1 |
| 3 | Setup técnico y CMS | 28 h | S4 – S6 | 14 sep – 02 oct | Fase 2 aprobada |
| 4 | Desarrollo frontend — páginas base | 54 h | S5 – S9 | 21 sep – 23 oct | Fases 2 y 3 |
| 5 | Páginas de detalle de tratamiento | 26 h | S8 – S10 | 12 oct – 30 oct | Fase 4 + textos de tratamientos y fases del diseño de sonrisa |
| 6 | Vídeo explicativo por tratamiento | 4 h | S10 | 26 oct – 30 oct | Fase 5 + vídeos del cliente |
| 7 | CTA contextual de WhatsApp | 3 h | S10 | 26 oct – 30 oct | Fase 5 |
| 8 | Cuestionario de orientación | 18 h | S10 – S11 | 26 oct – 06 nov | Fases 2 y 5 |
| 9 | Perfiles individuales de odontólogos | 12 h | S11 | 02 nov – 06 nov | Fase 4 + contenido del equipo |
| 10 | Galería y casos "antes y después" | 15 h | S11 – S12 | 02 nov – 13 nov | Fase 4 + fotografías con consentimiento |
| 11 | Integraciones externas | 12 h | S12 | 09 nov – 13 nov | Fase 4 + accesos del cliente |
| 12 | Preguntas frecuentes (FAQ) | 13 h | S12 – S13 | 09 nov – 20 nov | Fases 3 y 5 + preguntas por apartado del cliente |
| 13 | Páginas legales y aviso de privacidad | 4 h | S13 | 16 nov – 20 nov | Texto legal del cliente |
| 14 | Optimización de rendimiento | 9 h | S14 | 23 nov – 27 nov | Fases 4 a 12 |
| 15 | QA y pruebas | 20 h | S14 – S16 | 23 nov – 11 dic | Fase 14 |
| 16 | Despliegue y analítica | 8 h | S16 | 07 dic – 11 dic | Fase 15 + dominio contratado |
| 17 | Gestión de proyecto | 18 h | S1 – S16 (transversal) | 24 ago – 11 dic | — |

**Entrega final estimada:** viernes **11 de diciembre de 2026**.
**Garantía de corrección de errores (30 días, [acuerdos.md](acuerdos.md) sección 2):** hasta el **10 de enero de 2027**.

### 9.4 Diagrama de Gantt

```mermaid
gantt
    title Inspira Estudio Dental — Plan de trabajo (16 semanas, ~20 h/semana)
    dateFormat  YYYY-MM-DD
    axisFormat  %d-%b

    section Hitos
    Kickoff + anticipo 40%              :milestone, h0, 2026-08-24, 0d
    Limite entrega de contenido cliente :milestone, crit, h1, 2026-09-11, 0d
    Aprobacion de diseno + pago 30%     :milestone, crit, h2, 2026-09-18, 0d
    Demo de avance                      :milestone, h3, 2026-10-23, 0d
    Sitio en staging para revision      :milestone, h4, 2026-11-27, 0d
    Entrega final + pago 30%            :milestone, crit, h5, 2026-12-11, 0d

    section Definicion
    1. Descubrimiento y arq. de informacion :f1, 2026-08-24, 2026-08-28
    2. Diseno UI/UX (Figma)                 :f2, 2026-08-24, 2026-09-18

    section Construccion
    3. Setup tecnico y CMS                  :f3, 2026-09-14, 2026-10-02
    4. Frontend paginas base                :crit, f4, 2026-09-21, 2026-10-23
    5. Detalle de tratamiento + diseno de sonrisa :f5, 2026-10-12, 2026-10-30
    6. Video explicativo                    :f6, 2026-10-26, 2026-10-30
    7. CTA contextual de WhatsApp           :f7, 2026-10-26, 2026-10-30
    8. Cuestionario de orientacion          :f8, 2026-10-26, 2026-11-06
    9. Perfiles de odontologos              :f9, 2026-11-02, 2026-11-06
    10. Galeria y casos antes/despues       :f10, 2026-11-02, 2026-11-13
    11. Integraciones externas              :f11, 2026-11-09, 2026-11-13
    12. Preguntas frecuentes (FAQ)          :f12, 2026-11-09, 2026-11-20
    13. Paginas legales y aviso de privacidad :f13, 2026-11-16, 2026-11-20

    section Cierre
    14. Optimizacion de rendimiento         :f14, 2026-11-23, 2026-11-27
    15. QA y pruebas                        :crit, f15, 2026-11-23, 2026-12-11
    16. Despliegue y analitica              :f16, 2026-12-07, 2026-12-11

    section Transversal
    17. Gestion de proyecto                 :active, f17, 2026-08-24, 2026-12-11
    Garantia (30 dias)                      :done, g1, 2026-12-11, 2027-01-10
```

### 9.5 Hitos y pagos

Los hitos se alinean con el **Plan C — 3 pagos** de [acuerdos.md](acuerdos.md) sección 4.

| Hito | Fecha estimada | Entregable / condición | Opción B (40/30/30) | Opción A (40/30/30) |
|---|---|---|---|---|
| H0 — Kickoff | 24 ago 2026 | Anticipo recibido, inicio del proyecto | $11,680 | $23,360 |
| H1 — Entrega de contenido | 11 sep 2026 | El cliente entrega textos, fotografías, vídeos, fases del diseño de sonrisa, preguntas frecuentes por apartado y consentimientos (RN-02) | — | — |
| H2 — Aprobación de diseño | 18 sep 2026 | Diseño UI/UX aprobado en Figma | $8,760 | $17,520 |
| H3 — Demo de avance | 23 oct 2026 | Páginas base y detalle de tratamientos navegables | — | — |
| H4 — Staging | 27 nov 2026 | Sitio completo en entorno de pruebas para revisión final | — | — |
| H5 — Entrega final | 11 dic 2026 | Sitio publicado, accesos entregados, garantía iniciada | $8,760 | $17,520 |

### 9.6 Ruta crítica y riesgos del calendario

La ruta crítica es **Fase 2 (diseño) → Fase 4 (frontend) → Fase 15 (QA) → Fase 16 (despliegue)**. Un retraso en cualquiera de estas fases desplaza la entrega final día por día.

| Riesgo del calendario | Origen | Impacto | Mitigación |
|---|---|---|---|
| Contenido y fotografías entregados después del 11 sep | Riesgo 1, sección 12 del doc. de requerimientos | Desplaza fases 4, 5, 9 y 10 | Fecha límite explícita en H1 y uso de contenido genérico temporal |
| Vídeos de tratamiento no producidos a tiempo (EP-16) | Contenido a cargo del cliente | Bloquea la fase 6 | Publicar el detalle del tratamiento sin vídeo e incorporarlo después vía CMS |
| Aprobación de diseño más allá de 5 días hábiles | Sección 2 de [acuerdos.md](acuerdos.md) | Desplaza toda la construcción | Ventana de revisión acordada en H2; el proyecto se pausa según sección 3 de acuerdos.md |
| Consentimientos informados pendientes (RN-02) | Riesgo 2, sección 12 del doc. de requerimientos | Bloquea la publicación de la galería (fase 10) | Publicar el sitio sin los casos faltantes e incorporarlos después vía CMS |
| Definición tardía de las preguntas del cuestionario (EP-18) | Contenido clínico a cargo del cliente | Bloquea la fase 8 | Acordar el árbol de preguntas durante la fase 1 |
| Preguntas frecuentes sin redactar (EP-19) | Contenido a cargo del cliente | Bloquea la fase 12 | Publicar los apartados con un primer bloque de preguntas e ir sumando el resto vía CMS |
| Fases del diseño de sonrisa sin definir (EP-20) | Contenido clínico a cargo del cliente | Bloquea la variante por fases de la fase 5 | Acordar las fases y su orden durante la fase 1, junto con la arquitectura de contenidos |
| Falta de accesos a Google Business Profile / WhatsApp | Sección 2 de [acuerdos.md](acuerdos.md) | Bloquea fase 11 | Solicitar los accesos durante la semana 1 |
| Dominio contratado tarde | Supuestos del doc. de requerimientos | Bloquea fase 16 y la propagación DNS | Contratar dominio y hosting antes de la semana 13 |

## 10. Vigencia

Esta estimación tiene una vigencia referencial de 30 días a partir de la fecha de este documento (hasta el **7 de octubre de 2026**).

---

## Anexo A — Cambios respecto a la versión 2.1

La versión 2.1 cotizaba 212 h para las épicas EP-01 a EP-14 con un rango de tarifa de $200 – $350 MXN/hora ($42,400 – $74,200 MXN). Esta versión 3.0 incorpora las épicas EP-15 a EP-18 de la v1.2 del documento de requerimientos y sustituye el rango de tarifa por **dos escenarios fijos** ($100/h y $200/h).

| Cambio | Horas | Motivo |
|---|---|---|
| Nueva fase 5 — Páginas de detalle de tratamiento | +16 h | **EP-15**: cada tratamiento requiere una plantilla propia con explicación, proceso y cuidados |
| Nueva fase 6 — Vídeo explicativo por tratamiento | +4 h | **EP-16**: integración del reproductor y su versión móvil (no incluye producción) |
| Nueva fase 7 — CTA contextual de WhatsApp | +3 h | **EP-17**: botón de cierre con mensaje prellenado por tratamiento |
| Nueva fase 8 — Cuestionario de orientación | +18 h | **EP-18**: banner, árbol de preguntas, lógica de resultado y traspaso a WhatsApp |
| Diseño UI/UX ampliado de 30 h a 38 h | +8 h | Nuevas pantallas: detalle de tratamiento, banner y flujo del cuestionario |
| Setup CMS ampliado de 25 h a 28 h | +3 h | Nuevos tipos de contenido: detalle de tratamiento y vídeo asociado |
| Optimización de rendimiento de 8 h a 9 h | +1 h | Los vídeos embebidos afectan el umbral de carga ≤ 3 s del RNF-01 |
| QA ampliado de 16 h a 20 h | +4 h | Se añaden las pruebas del cuestionario y de los flujos US-07 y US-08 |
| Gestión de proyecto de 16 h a 18 h | +2 h | Proporcional a un proyecto que pasa de 12 a 15 semanas |
| **Total** | **212 h → 271 h** | **$27,100 (a $100/h) / $54,200 (a $200/h)** |

| Otros cambios | Efecto |
|---|---|
| Sustitución del rango $200 – $350/h por dos escenarios fijos | Secciones 4, 5 y 6: Opción A ($200/h) y Opción B ($100/h) con comparación |
| Calendario extendido de 12 a 15 semanas | Entrega final pasa del 13 nov al 4 dic de 2026; garantía hasta el 3 ene 2027 |
| Proyección de dominio y hosting a 1, 5 y 10 años | Nueva sección 7.2 |
| Producción de vídeos añadida a exclusiones y a servicios opcionales | El cliente produce los vídeos; la cotización solo los integra |

## Anexo B — Cambios de la versión 3.1 (alineación con requerimientos v1.3)

| Cambio | Horas | Motivo |
|---|---|---|
| Eliminada la fase de formulario de contacto y anti-spam | −6 h | El **RNF-02** se reescribió: el sitio no incluye formularios. Todo el contacto y el agendamiento se hacen por WhatsApp (**RN-03**) |
| Nueva fase 12 — Preguntas frecuentes (FAQ) | +10 h | **EP-19**: sección de FAQ con acordeón, tipo de contenido en el CMS, datos estructurados y preguntas relacionadas dentro de cada tratamiento |
| **Total** | **271 h → 275 h** | **$27,500 (a $100/h) / $55,000 (a $200/h)** |

| Otros cambios | Efecto |
|---|---|
| Formulario de contacto añadido a exclusiones | Queda registrado que el sitio no captura datos personales |
| "Blog / preguntas frecuentes" separado en dos conceptos | La FAQ entra al alcance (fase 12); el blog con publicaciones periódicas sigue siendo opcional |
| Nuevo servicio opcional: redacción de las preguntas frecuentes | La clínica provee las preguntas y respuestas; si prefiere no redactarlas, se cotiza aparte |
| Calendario sin cambios | Las 15 semanas absorben las 4 h netas adicionales; la entrega sigue siendo el 4 dic de 2026 |

## Anexo C — Cambios de la versión 3.2 (alineación con requerimientos v1.5)

| Cambio | Horas | Motivo |
|---|---|---|
| Fase 5 ampliada de 16 h a 26 h | +10 h | **EP-20**: el diseño de sonrisa es un tratamiento integral y necesita una variante de la plantilla de detalle que explique sus fases de rehabilitación hasta la ortodoncia (US-10) |
| Fase 4 ampliada de 50 h a 54 h | +4 h | **EP-03**: jerarquía del listado —diseño de sonrisa y ortodoncia por delante del resto— con su banda destacada, y misión/visión/valores integradas al apartado de Equipo (**RN-06**) |
| Fase 12 ampliada de 10 h a 13 h | +3 h | **EP-19 / RN-05**: la FAQ pasa de una página única a seis bloques de cierre, uno por apartado, cada uno con sus propias preguntas y sus datos estructurados |
| **Total** | **275 h → 292 h** | **$29,200 (a $100/h) / $58,400 (a $200/h)** |

| Otros cambios | Efecto |
|---|---|
| La FAQ deja de ser página del menú | El encabezado pasa a cinco entradas (Inicio, Tratamientos, Equipo, Casos, Contacto); las preguntas se resuelven al cierre de cada apartado (**RN-05**) |
| Se retira la sección "Nosotros" | Duplicaba al apartado de Equipo, donde ya están los perfiles de los odontólogos; la misión, visión y valores viven ahí (**RN-06**). También se ajustó el servicio opcional de copywriting, que la mencionaba |
| Nuevo riesgo de calendario | Las fases del diseño de sonrisa son contenido clínico del cliente y bloquean la variante por fases de la fase 5 |
| Calendario extendido de 15 a 16 semanas | Las 17 h adicionales no caben en la holgura anterior: la entrega final pasa del 4 dic al **11 dic de 2026** y la garantía, al **10 ene de 2027** |
