# Levantamiento de Requerimientos

## 1. Información General del Proyecto

| Campo | Detalle |
|---|---|
| Nombre del proyecto | Inspira - Estudio Dental |
| Cliente / Área solicitante | Clínica dental |
| Responsable del levantamiento | Yessica Santiago |
| Fecha de levantamiento | 08 agosto 2026 |
| Versión del documento | versión 1.3 |
| Stakeholders | Equipo de Inspira |

## 2. Introducción

El presente documento detalla la visión y misión de la página web de la clínica dental **INSPIRA**. Su propósito es definir los requisitos que aportan valor al proyecto y al negocio.

## 3. Contexto de negocio

### Antecedentes y problemática
INSPIRA es una clínica especializada en salud dental, comprometida con ofrecer una amplia variedad de servicios y con un equipo altamente capacitado.

Los objetivos principales del negocio son:
- Brindar un servicio de calidad.
- Obtener presencia en línea mediante distintos canales.
- Facilitar el acceso a la información de la clínica a través de canales digitales.
- Formalizar el negocio mediante una página web.

Aunque ya cuenta con redes sociales, por ejemplo:
- [Instagram](https://www.instagram.com/inspira_estudiodental/)
- [Facebook](https://www.facebook.com/profile.php?id=100089793495461)

Instagram es la cuenta más activa del estudio dental, donde principalmente se publica contenido y se utilizan URLs externas a la aplicación para promocionar productos y servicios.

Por esta forma de comercializar a través de ese canal, Inspira identifica la necesidad de posicionarse con una página web propia en la que pueda ofrecer y mostrar su trabajo profesional.

A partir de las conversaciones con el cliente, se concluyó que les gustaría una página web similar a los siguientes ejemplos:
- https://amelodent.com/blanqueamiento-dental/
- https://estheticdentalcenter.com.mx/
- https://dentist.madethemes.com/about/
- https://medical.madethemes.com/doctors/dr-michael-chen/

Nuestra propuesta incluye la personalización del sitio mediante iconografía propia del negocio y la incorporación de los valores de la empresa. No se trata de una copia de las otras páginas: estas se utilizarán solo como referencia para algunas funcionalidades, mientras que otras se añadirán por petición del equipo.

### Necesidades

| ID | Descripción |
|---|---|
| NEC-01 | Agregar un nuevo canal de comunicación para pacientes y posibles pacientes. |
| NEC-02 | Generar tráfico desde redes sociales hacia el dominio del sitio web. |
| NEC-03 | Mostrar el trabajo de la clínica y la trayectoria profesional de cada odontólogo. |

## 4. Épicas (o funcionalidades del sistema)

Las épicas se agrupan por módulo para facilitar su lectura y su planeación. Los identificadores **EP-XX son estables**: se conservan aunque cambie el orden de la tabla, para no romper las referencias de [cotizacion.md](cotizacion.md) y [acuerdos.md](acuerdos.md). Por eso la numeración no es consecutiva dentro de cada grupo.

### 4.1 Navegación y contenido general

| ID | Descripción |
|---|---|
| EP-01 | La página web **debe** permitir al **usuario** acceder a la página de inicio. |
| EP-19 | La página web **debe** ofrecer al **usuario** una sección de preguntas frecuentes (FAQ) con las dudas más comunes sobre tratamientos, primera consulta, costos y cuidados, publicada con datos estructurados de FAQ para que los buscadores puedan mostrarla en sus resultados. |

### 4.2 Tratamientos

| ID | Descripción |
|---|---|
| EP-03 | La página web **debe** permitir al **usuario** ver los tratamientos que realiza la clínica. |
| EP-15 | La página web **debe** permitir al **usuario** consultar el detalle de cada tratamiento, con una explicación de en qué consiste, cómo es el proceso y qué cuidados requiere. |
| EP-16 | La página web **debe** mostrar al **usuario**, dentro del detalle de cada tratamiento, un vídeo formal producido por la clínica en el que se explique el proceso de dicho tratamiento. |
| EP-17 | La página web **debe** permitir al **usuario** agendar una cita por WhatsApp desde un botón ubicado al cierre del detalle del tratamiento, una vez terminada la lectura y/o la reproducción del vídeo. |
| EP-14 | La página web **debe** mostrar al **usuario**, dentro de la sección de tratamientos, reels de Instagram con contenido educativo relacionado al cuidado del tratamiento y la higiene bucal. |
| EP-18 | La página web **debe** permitir al **usuario** que no sabe qué tratamiento necesita responder un cuestionario de orientación que, a partir de sus respuestas, le sugiera el tratamiento más adecuado y lo dirija a WhatsApp para confirmarlo con la clínica. |

### 4.3 Contacto y agendamiento

| ID | Descripción |
|---|---|
| EP-02 | La página web **debe** permitir al **usuario** encontrar fácilmente un botón a WhatsApp para agendar una cita. |
| EP-04 | La página web **debe** permitir al **usuario** encontrar fácilmente la ubicación de la clínica. |
| EP-12 | La página web **debe** mostrar al **usuario** información de contacto general de la clínica (teléfono, correo electrónico y horario de atención). |

### 4.4 Trabajo realizado y prueba social

| ID | Descripción |
|---|---|
| EP-07 | La página web **debe** mostrar al **usuario** fotografías de casos reales de sus tratamientos, el antes y el después del tratamiento. |
| EP-08 | La página web **debe** permitir al **usuario** ver una clasificación de casos por tipo de tratamiento con su respectivo "antes y después". |
| EP-09 | La página web **debe** mostrar al **usuario** las *reviews* de sus pacientes extraídas de [Google Maps](https://maps.app.goo.gl/VGspmcsUAWbyBTPR9) como única fuente. |

### 4.5 La clínica y su equipo

| ID | Descripción |
|---|---|
| EP-05 | La página web **debe** mostrar al **usuario** una galería fotográfica con la intención de mostrar el tipo de tecnología que se utiliza dentro de los consultorios. |
| EP-06 | La página web **debe** mostrar al **usuario** al equipo que trabaja dentro de la clínica. |
| EP-10 | La página web **debe** permitir al **usuario** conocer la trayectoria profesional, especialidad y cédula de cada odontólogo mediante un perfil individual. |
| EP-13 | La página web **debe** mostrar al **usuario** la misión, visión y valores de la clínica. |

### 4.6 Presencia digital

| ID | Descripción |
|---|---|
| EP-11 | La página web **debe** mostrar al **usuario** accesos directos (iconos/enlaces) a las redes sociales de la clínica (Instagram, Facebook) para generar tráfico cruzado entre canales. |

## 5. Requerimientos No Funcionales

| ID | Categoría | Descripción | Métrica / Umbral |
|---|---|---|---|
| RNF-01 | Rendimiento | El sitio debe cargar rápidamente incluso en conexiones móviles, ya que buena parte del tráfico proviene de redes sociales. | Tiempo de carga de la página de inicio ≤ 3 segundos en conexión 4G. |
| RNF-02 | Seguridad | El sitio debe servirse bajo conexión cifrada. **El sitio no incluye formularios de contacto ni de captación de datos**: todo el contacto y el agendamiento se realizan por WhatsApp (RN-03), por lo que no se captura información personal a través del sitio. | Certificado SSL/HTTPS activo en todo el dominio. |
| RNF-03 | Disponibilidad | El sitio debe estar disponible de forma continua para no perder oportunidades de contacto de pacientes. | Disponibilidad (uptime) ≥ 99% mensual. |
| RNF-04 | Usabilidad | El sitio debe ser fácil de navegar desde dispositivos móviles, dado que gran parte del tráfico llega desde Instagram y Facebook. | Diseño responsive (mobile-first); acceso a WhatsApp, ubicación y tratamientos en máximo 3 clics desde el inicio. |
| RNF-05 | Escalabilidad | La estructura del sitio debe permitir agregar nuevos tratamientos, odontólogos y casos de "antes y después" sin rediseñar el sitio. | Nuevo contenido (tratamiento, odontólogo, caso) publicable sin intervención de desarrollo. |

## 6. Reglas de Negocio

| ID | Regla | Descripción |
|---|---|---|
| RN-01 | Evitar muchos banners al usuario | El sitio debe evitar el uso excesivo de banners o pop-ups que interrumpan la experiencia del usuario. |
| RN-02 | Consentimiento para fotografías de pacientes | Toda fotografía de "antes y después" publicada debe contar con el consentimiento informado del paciente. |
| RN-03 | Contacto y agendamiento únicamente por WhatsApp | El botón de WhatsApp debe dirigir siempre al número oficial de la clínica y estar visible en todas las páginas del sitio. **Toda la agenda y el contacto se gestionan por WhatsApp**: el sitio no incluye formulario de contacto ni sistema de citas en línea. Los datos de contacto (teléfono, correo y horario) se muestran como información de consulta (EP-12), no como formulario. |
| RN-04 | Origen de las reviews | Las reviews mostradas en el sitio deben provenir únicamente de Google Maps como fuente verificada; no se editará su contenido. El sitio **no** incluye un formulario propio para captar reseñas: quien quiera dejar una reseña será dirigido al perfil de Google Maps de la clínica. |

## 7. Casos de Uso / Historias de Usuario

### 7.1 Cobertura de épicas

| Historia | Épicas que cubre | Módulo |
|---|---|---|
| US-01 | EP-02 | Contacto y agendamiento |
| US-02 | EP-03 | Tratamientos |
| US-03 | EP-07, EP-08 | Trabajo realizado y prueba social |
| US-04 | EP-09 | Trabajo realizado y prueba social |
| US-05 | EP-10 | La clínica y su equipo |
| US-06 | EP-14 | Tratamientos |
| US-07 | EP-15, EP-16, EP-17 | Tratamientos |
| US-08 | EP-18 | Tratamientos |
| US-09 | EP-19 | Navegación y contenido general |

Las épicas EP-01, EP-04, EP-05, EP-06, EP-11, EP-12 y EP-13 corresponden a contenido informativo de consulta directa (inicio, ubicación, galería, equipo, redes sociales, datos de contacto y misión/visión/valores). No requieren una historia de usuario propia: su cumplimiento se verifica en la fase de QA contra la descripción de la épica.

### 7.2 Historias de usuario

#### Historia de Usuario US-01 (EP-02)
- **Como** paciente o posible paciente
- **Quiero** encontrar un botón de WhatsApp visible en cualquier página del sitio
- **Para** poder agendar una cita rápidamente sin buscar un número de contacto

**Criterios de aceptación:**
- [ ] El botón de WhatsApp es visible en el encabezado o como botón flotante en todas las páginas.
- [ ] Al presionarlo, se abre una conversación de WhatsApp con el número oficial de la clínica.
- [ ] El botón es visible y funcional tanto en móvil como en escritorio.

#### Historia de Usuario US-02 (EP-03)
- **Como** posible paciente
- **Quiero** ver la lista de tratamientos que ofrece la clínica
- **Para** saber si Inspira cuenta con el servicio que necesito antes de contactar

**Criterios de aceptación:**
- [ ] Existe una sección o página con el listado de tratamientos disponibles.
- [ ] Cada tratamiento cuenta con una breve descripción.
- [ ] Desde el listado se accede a la página de detalle de cada tratamiento (EP-15).
- [ ] Desde la sección de tratamientos es posible acceder al botón de WhatsApp.

#### Historia de Usuario US-03 (EP-07, EP-08)
- **Como** posible paciente
- **Quiero** ver fotografías reales de "antes y después" clasificadas por tipo de tratamiento
- **Para** evaluar la calidad del trabajo de la clínica en el tratamiento que me interesa

**Criterios de aceptación:**
- [ ] Las fotografías de casos reales están agrupadas por tipo de tratamiento.
- [ ] Cada caso muestra claramente la imagen "antes" y la imagen "después".
- [ ] Todas las fotografías publicadas cuentan con consentimiento informado del paciente (RN-02).

#### Historia de Usuario US-04 (EP-09)
- **Como** posible paciente
- **Quiero** ver las reseñas que otros pacientes dejaron en Google Maps
- **Para** generar confianza antes de agendar una cita

**Criterios de aceptación:**
- [ ] El sitio muestra las reviews existentes de la clínica extraídas de Google Maps.
- [ ] Las reviews se muestran tal como aparecen en Google Maps, sin editar su contenido (RN-04).
- [ ] Existe un enlace al perfil de Google Maps de la clínica para consultar todas las reseñas o dejar una nueva; el sitio no captura reseñas por su cuenta.

#### Historia de Usuario US-05 (EP-10)
- **Como** posible paciente
- **Quiero** conocer la trayectoria profesional y especialidad de cada odontólogo
- **Para** elegir con confianza al profesional que atenderá mi tratamiento

**Criterios de aceptación:**
- [ ] Cada odontólogo cuenta con un perfil individual accesible desde la sección de equipo.
- [ ] El perfil muestra especialidad, cédula profesional y trayectoria.
- [ ] Es posible volver a la sección de equipo desde el perfil individual.

#### Historia de Usuario US-06 (EP-14)
- **Como** paciente o posible paciente
- **Quiero** ver los reels de Instagram de la clínica dentro de la sección de tratamientos
- **Para** conocer los cuidados del tratamiento y de mi higiene bucal

**Criterios de aceptación:**
- [ ] Cada tratamiento muestra reels de Instagram relacionados con su tema.
- [ ] El reel se reproduce dentro del navegador, sin que el usuario salga del sitio.
- [ ] Se invita al usuario a ver más contenido en el perfil de Instagram de la clínica (EP-11).

#### Historia de Usuario US-07 (EP-15, EP-16, EP-17)
- **Como** posible paciente interesado en un tratamiento
- **Quiero** leer en qué consiste el tratamiento y ver un vídeo que explique su proceso
- **Para** entender en qué consiste antes de decidir y poder agendar una cita con confianza

**Criterios de aceptación:**
- [ ] Cada tratamiento cuenta con una página de detalle que explica en qué consiste, cómo es el proceso y qué cuidados requiere (EP-15).
- [ ] La página de detalle incluye un vídeo formal de la clínica que explica el proceso del tratamiento (EP-16).
- [ ] El vídeo se reproduce dentro del navegador, sin que el usuario salga del sitio.
- [ ] Al cierre del contenido —después de la lectura y/o del vídeo— se muestra un botón para agendar la cita por WhatsApp (EP-17).
- [ ] El mensaje de WhatsApp identifica el tratamiento desde el que se originó el contacto.

#### Historia de Usuario US-08 (EP-18)
- **Como** posible paciente que no sabe qué tratamiento necesita
- **Quiero** responder un cuestionario breve sobre lo que me está pasando
- **Para** saber qué tratamiento podría necesitar y contactar a la clínica con esa información

**Criterios de aceptación:**
- [ ] Existe un banner de acceso al cuestionario con el mensaje "¿No sabes qué tratamiento necesitas?", visible desde la página de inicio y desde la sección de tratamientos.
- [ ] El cuestionario pregunta por el motivo de consulta (molestia o dolor, estética, revisión general, urgencia).
- [ ] Al terminar, el sitio sugiere uno o más tratamientos con enlace a su página de detalle (EP-15).
- [ ] Desde el resultado, el usuario puede continuar la conversación por WhatsApp para que la clínica confirme la valoración.
- [ ] El cuestionario advierte que el resultado es orientativo y no sustituye una valoración clínica presencial.
- [ ] El banner se integra en el flujo de la página, sin pop-ups ni interrupciones, respetando la regla RN-01.

#### Historia de Usuario US-09 (EP-19)
- **Como** posible paciente con dudas antes de agendar
- **Quiero** encontrar respuestas a las preguntas más comunes sin tener que escribir a la clínica
- **Para** resolver mis dudas en el momento y decidir con más seguridad si agendo una cita

**Criterios de aceptación:**
- [ ] Existe una sección de preguntas frecuentes accesible desde el menú principal del sitio.
- [ ] Las preguntas están agrupadas por tema: tratamientos, primera consulta, costos y formas de pago, y cuidados posteriores.
- [ ] Cada pregunta se despliega y se contrae sin recargar la página.
- [ ] Las preguntas relacionadas con un tratamiento concreto aparecen también en su página de detalle (EP-15).
- [ ] La sección publica datos estructurados de FAQ, de modo que los buscadores puedan mostrar las preguntas y respuestas directamente en sus resultados.
- [ ] Si la duda persiste, cada bloque ofrece continuar la conversación por WhatsApp (RN-03).
- [ ] El equipo de la clínica puede agregar o editar preguntas desde el gestor de contenido, sin intervención de desarrollo (RNF-05).

## 8. Integraciones y Dependencias

| Sistema/Servicio | Tipo de integración | Descripción | Responsable |
|---|---|---|---|
| WhatsApp (enlace directo / wa.me) | Comunicación | Botón que abre un chat de WhatsApp con el número oficial de la clínica para agendar citas (EP-02). | Equipo de Inspira |
| Google Maps | Visualización y reseñas | Muestra la ubicación de la clínica (EP-04) y las reviews de pacientes (EP-09). | Desarrollador |
| Instagram | Redes sociales | Enlace desde el sitio hacia el perfil de Instagram de la clínica (EP-11). | Equipo de Inspira |
| Facebook | Redes sociales | Enlace desde el sitio hacia la página de Facebook de la clínica (EP-11). | Equipo de Inspira |

## 9. Datos e Información

- **Fuentes de datos:** información y material proporcionados por la clínica (tratamientos, equipo, fotografías de casos), reseñas publicadas en Google Maps (solo lectura, el sitio no las almacena ni las edita) y las respuestas del cuestionario de orientación (EP-18), que se usan únicamente para calcular la sugerencia en el momento y no se almacenan ni identifican al usuario.
- **Datos sensibles/personales involucrados:** fotografías de pacientes ("antes y después"). El sitio **no captura datos personales**: no existe formulario de contacto ni de citas, y toda conversación con un posible paciente ocurre en WhatsApp, fuera del sitio (RN-03).
- **Requisitos de privacidad/cumplimiento (ej. protección de datos):** consentimiento informado del paciente antes de publicar cualquier fotografía (RN-02); aviso de privacidad visible en el sitio; tratamiento de datos personales conforme a la normativa de protección de datos aplicable.

## 10. Restricciones

- Tecnológicas: el sitio debe integrarse con WhatsApp y Google Maps; en esta primera versión no incluye sistema de agendamiento de citas en línea ni pagos.
- Presupuestarias: por definir junto con el cliente (Inspira).
- De tiempo: fecha de lanzamiento por definir junto con el cliente.
- Regulatorias/legales: cumplimiento de normativa de protección de datos personales aplicable a la información de pacientes y uso de imágenes con consentimiento.

## 11. Supuestos

- El cliente proporcionará el contenido (fotografías, textos, información de tratamientos y del equipo).
- El número de WhatsApp y las cuentas de Instagram y Facebook ya existen y estarán disponibles para integrarse al sitio.
- Esta primera versión del sitio es informativa/de presencia digital; no incluye agendamiento de citas en línea ni pagos.
- El hosting y el dominio serán gestionados por el equipo de desarrollo. 

## 12. Riesgos Identificados

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Retraso en la entrega de contenido y fotografías por parte del cliente | Media | Alto | Definir una fecha límite de entrega de material y usar contenido genérico temporal si es necesario. |
| Publicación de fotografías de pacientes sin consentimiento | Baja | Alto | Solicitar y archivar el consentimiento informado antes de publicar cualquier caso (RN-02). |
| Volumen bajo o desactualizado de reseñas en Google Maps, única fuente de prueba social (RN-04) | Media | Medio | Invitar activamente a los pacientes en consulta a dejar su reseña en Google Maps y enlazar el perfil desde el sitio. |
| Dependencia de servicios externos (WhatsApp, Google Maps) | Baja | Medio | Mantener visible un número telefónico y dirección como respaldo ante fallas de las integraciones. |

## 13. Criterios de Éxito del Proyecto

- Incremento del tráfico al sitio web proveniente de Instagram y Facebook (NEC-02).
- Aumento de contactos vía WhatsApp originados desde el sitio.
- Reducción de las dudas repetidas que llegan por WhatsApp, resueltas ahora en la sección de preguntas frecuentes (EP-19).
- Publicación de perfiles individuales de todos los odontólogos activos de la clínica (NEC-03).
- Sitio funcional y usable correctamente en dispositivos móviles y de escritorio.
- Consolidación del dominio propio como canal principal de información, reduciendo la dependencia de enlaces externos en redes sociales.

## 14. Glosario de Términos

| Término | Definición |
|---|---|
| Épica | Funcionalidad de alto nivel del sistema que agrupa uno o más requerimientos e historias de usuario. |
| RNF | Requerimiento No Funcional: condición de calidad que debe cumplir el sistema (rendimiento, seguridad, usabilidad, etc.). |
| RN | Regla de Negocio: condición o restricción impuesta por el negocio que el sistema debe respetar. |
| Antes y después | Par de fotografías que muestran el estado de un paciente previo y posterior a un tratamiento dental. |
| Lead | Contacto potencial (paciente) generado a través de un canal digital; en este proyecto, siempre vía WhatsApp. |
| CTA (Call to Action) | Elemento del sitio (botón o enlace) que invita al usuario a realizar una acción, como agendar por WhatsApp. |
| Responsive | Diseño que se adapta correctamente a distintos tamaños de pantalla (móvil, tablet, escritorio). |
| FAQ | *Frequently Asked Questions*: sección de preguntas frecuentes con las dudas más comunes de los pacientes y sus respuestas (EP-19). |
| SEO | *Search Engine Optimization*: conjunto de prácticas para que el sitio aparezca en los resultados de buscadores como Google. |
| Datos estructurados | Información en un formato que los buscadores leen para entender el contenido de una página y mostrarlo de forma enriquecida en los resultados. En este proyecto se usan para publicar las preguntas frecuentes (EP-19). |
| QA | *Quality Assurance*: pruebas de calidad previas a la publicación, que verifican que todo funcione correctamente. Es una fase del proyecto, no una funcionalidad del sitio. |

---

## Anexo A — Bitácora de notas del levantamiento

### Nota 17-08-26

Notas originales y el requerimiento en el que quedaron registradas:

| Nota | Registrada en |
|---|---|
| Quitar la sección de "Agregar reseña" | Aplicado en la v1.1: se eliminó la épica del formulario de reseñas. Las reviews se extraen únicamente de Google Maps (EP-09, RN-04) y quien quiera dejar una es dirigido al perfil de la clínica (US-04). |
| Agregar explicación de "¿En qué consiste el tratamiento?" | **EP-15** — página de detalle por tratamiento (US-07). |
| Un vídeo formal en donde se explique el proceso del tratamiento | **EP-16** — vídeo formal dentro del detalle del tratamiento (US-07). |
| Botón para agendar cita por WhatsApp después de ver el vídeo y/o leer el tratamiento | **EP-17** — CTA de WhatsApp al cierre del detalle del tratamiento (US-07). |
| Cuestionario para saber qué tipo de tratamiento necesita el posible paciente | **EP-18** — cuestionario de orientación (US-08). |

Referencia visual del banner de acceso al cuestionario (EP-18, US-08):

![Banner: ¿No sabes qué tratamiento necesitas? Cuéntanos qué te pasa y te orientamos por WhatsApp — con botón "Agendar por WhatsApp"](image.png)

### Nota 21-08-26

| Nota | Registrada en |
|---|---|
| Quitar el formulario de contacto: toda la agenda se hace por WhatsApp | **RNF-02** reescrito (solo seguridad/HTTPS, sin formularios) y **RN-03** ampliado para dejar constancia de que el contacto y el agendamiento son exclusivamente por WhatsApp. Actualizada también la sección 9 (el sitio ya no captura datos personales). |
| Agregar una épica de preguntas frecuentes (FAQ), con beneficio para SEO | **EP-19** — sección de preguntas frecuentes con datos estructurados de FAQ (US-09). |

> **Sobre el beneficio en SEO:** una sección de preguntas frecuentes ayuda al posicionamiento por dos vías: aporta contenido que responde a las búsquedas reales de los pacientes ("cuánto dura un blanqueamiento", "duele una endodoncia"), y al publicarse con datos estructurados de FAQ permite que Google muestre esas preguntas directamente en sus resultados. Es una parte del SEO, no el SEO completo: la estrategia de palabras clave y el trabajo continuo de posicionamiento son un servicio aparte ([cotizacion.md](cotizacion.md), sección 8.1).

### Pendientes abiertos

- Definir con la clínica si el cuestionario (EP-18) resuelve la sugerencia dentro del sitio o si el banner deriva directamente a WhatsApp para orientación humana, como muestra la referencia visual.
- El vídeo formal por tratamiento (EP-16) es contenido que debe producir el cliente; conviene sumarlo a la fecha límite de entrega de material (sección 12, riesgo 1).
- Definir con la clínica el listado inicial de preguntas frecuentes y sus respuestas (EP-19), agrupadas por tema.

*Resuelto:* las épicas EP-15 a EP-19 ya están costeadas en [cotizacion.md](cotizacion.md) v3.1 (275 h).