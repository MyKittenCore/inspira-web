# Levantamiento de Requerimientos

## 1. Información General del Proyecto

| Campo | Detalle |
|---|---|
| Nombre del proyecto | Inspira - Estudio Dental |
| Cliente / Área solicitante | Clínica dental |
| Responsable del levantamiento | Yessica Santiago |
| Fecha de levantamiento | 08 agosto 2026 |
| Versión del documento | versión 1.5 |
| Stakeholders | Equipo de Inspira |
| URL Figma | [Mobile](https://www.figma.com/design/r2DFnJliX10qMd4b2mLmjb/Inspira-Estudio-Dental-%E2%80%94-Propuesta-Web?node-id=30-910&t=I2eb0k0KY5zLe7VD-1), [Desktop](https://www.figma.com/design/r2DFnJliX10qMd4b2mLmjb/Inspira-Estudio-Dental-%E2%80%94-Propuesta-Web?node-id=2-29&t=I2eb0k0KY5zLe7VD-1)|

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

A partir de las conversaciones con el cliente, se concluyó que les gustaría una página web similar a los siguientes ejemplos

| Ejemplo | Enfoque de diseño |
|---|---|
| [Amelodent](https://amelodent.com/blanqueamiento-dental/) | Funcionalidades de fotografías "antes y después"; fotografías de especialistas en la clínica; opiniones obtenidas de Google Maps. |
| [CDC - Dental Center](https://estheticdentalcenter.com.mx/) | Funcionalidades de fotografías "antes y después"; fotografías de especialistas en la clínica; opiniones obtenidas de Google Maps.  |
| [Grupo Dental BOSQUES](https://www.gdb.com.mx/) | Material multimedia en la sección de inicio. |
| [Grace Dental Studio](https://thegracedentalstudio.com/) | Testimonios en vídeo de parte de los pacientes; diseño interactivo con la página. |
| [Ortodentix](https://www.ortodentix.com/) | Tratamiento de ortodoncia, especificamente los **alineadores**. |
| [Plantilla Astro Dental](https://dentist.madethemes.com/about/) | Composición de los elementos de una página para una clínica dental. |
| [Plantilla Astro Medical](https://medical.madethemes.com/doctors/dr-michael-chen/) | Composición de las tarjetas de los especialistas dentro de una página de salud. |

Nuestra propuesta incluye la personalización del sitio mediante iconografía propia del negocio y la incorporación de los valores de la empresa. No se trata de una copia de las otras páginas: estas se utilizarán sólo como referencia para algunas funcionalidades, mientras que otras se añadirán por petición del equipo.

### Necesidades

| ID | Descripción |
|---|---|
| NEC-01 | Agregar un nuevo canal de comunicación para pacientes y posibles pacientes. |
| NEC-02 | Generar tráfico desde redes sociales hacia el dominio del sitio web. |
| NEC-03 | Mostrar el trabajo de la clínica y la trayectoria profesional de cada odontólogo. |
| NEC-04 | Dar visibilidad a los tratamientos integrales de mayor permanencia del paciente —**diseño de sonrisa** y **ortodoncia**—, que hoy sólo se explican caso por caso por WhatsApp o en consulta. |

## 4. Épicas (o funcionalidades del sistema)

Las épicas se agrupan por módulo para facilitar su lectura y su planeación. Los identificadores **EP-XX son estables**: se conservan aunque cambie el orden de la tabla, para no romper las referencias de [cotizacion.md](cliente/cotizacion.md) y [acuerdos.md](cliente/acuerdos.md). Por eso la numeración no es consecutiva dentro de cada grupo.

### 4.1 Navegación y contenido general

| ID | Descripción |
|---|---|
| EP-01 | La página web **debe** permitir al **usuario** acceder a la página de inicio. |
| EP-19 | La página web **debe** ofrecer al **usuario** las preguntas frecuentes (FAQ) como **sección de cierre dentro de cada apartado del sitio** —Inicio, Tratamientos, Equipo, Cuestionario de orientación, Contacto y Casos—, con las dudas más comunes del tema de ese apartado y publicadas con datos estructurados de FAQ para que los buscadores puedan mostrarlas en sus resultados. **No** es una página propia ni una entrada del menú principal (RN-05). |

> **Sobre la FAQ (EP-19):** es una épica transversal, no una página. No agrega una entrada al encabezado: agrega un bloque de preguntas al final de cada apartado, colocado justo antes del cierre de la sección, para resolver la duda en el punto en el que le surge al usuario y llevarlo enseguida al botón de WhatsApp (RN-05).

### 4.2 Tratamientos

| ID | Descripción |
|---|---|
| EP-03 | La página web **debe** permitir al **usuario** ver los tratamientos que realiza la clínica, presentados con una jerarquía que dé **prioridad al diseño de sonrisa y a la ortodoncia** sobre el resto del listado (EP-20). |
| EP-20 | La página web **debe** presentar al **usuario** el tratamiento **"Diseño de sonrisa"** como un tratamiento **integral**: explicando las **fases de rehabilitación** por las que pasa el paciente y que el proceso **culmina en ortodoncia**, de modo que se entienda como un acompañamiento de largo plazo dentro de la clínica y no como un procedimiento aislado. |
| EP-15 | La página web **debe** permitir al **usuario** consultar el detalle de cada tratamiento, con una explicación de **en qué consiste**, **cómo es el proceso**, qué **cuidados** requiere y **preguntas frecuentes (FAQ)** del tratamiento. |
| EP-16 | La página web **debe** mostrar al **usuario**, dentro del detalle de cada tratamiento, un **vídeo formal** producido por la clínica en el que se explique el **proceso de dicho tratamiento.** |
| EP-17 | La página web **debe** permitir al **usuario** agendar una cita por WhatsApp desde un botón ubicado al cierre del detalle del tratamiento, una vez terminada la lectura y/o la reproducción del vídeo. |
| EP-14 | La página web **debe** mostrar al **usuario**, dentro de la sección de tratamientos, reels de Instagram con contenido educativo relacionado al cuidado del tratamiento y la higiene bucal. |
| EP-18 | La página web **debe** permitir al **usuario** que no sabe qué tratamiento necesita responder un cuestionario de orientación que, a partir de sus respuestas, **resuelva la sugerencia dentro del propio sitio** y le muestre el tratamiento más adecuado, para después dirigirlo a WhatsApp y que la clínica se lo confirme. |

### 4.3 Contacto y agendamiento

| ID | Descripción |
|---|---|
| EP-02 | La página web **debe** permitir al **usuario** encontrar el botón de WhatsApp de forma estratégica, de manera que sólo al ver cierta parte de interés se pueda directamente agendar en WhatsApp. |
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
| EP-13 | La página web **debe** mostrar al **usuario** la misión, visión y valores de la clínica **dentro del apartado de Equipo**. El sitio **no** tendrá una sección "Nosotros" aparte: presentar a la clínica y presentar a su equipo son el mismo apartado (RN-06). |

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
| RN-05 | Las preguntas frecuentes viven dentro de cada apartado | La FAQ no es una página del sitio ni una entrada del menú principal. Se publica como bloque de cierre de los apartados de **Inicio, Tratamientos, Equipo, Cuestionario de orientación, Contacto y Casos**, con las preguntas propias del tema de cada uno y sin repetirlas entre apartados (EP-19). |
| RN-06 | Un solo apartado para la clínica y su equipo | El sitio **no** incluye una sección "Nosotros": duplicaría el contenido del apartado de **Equipo**, donde ya están las tarjetas y los perfiles de los odontólogos (EP-06, EP-10). La misión, visión y valores de la clínica (EP-13) se integran en ese mismo apartado. |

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
| US-10 | EP-20 | Tratamientos |

Las épicas EP-01, EP-04, EP-05, EP-06, EP-11, EP-12 y EP-13 corresponden a contenido informativo de consulta directa (inicio, ubicación, galería, equipo, redes sociales, datos de contacto y misión/visión/valores). No requieren una historia de usuario propia: su cumplimiento se verifica en la fase de QA contra la descripción de la épica. En el caso de EP-13, esa verificación incluye que la misión, visión y valores estén dentro del apartado de Equipo y que no exista una sección "Nosotros" separada (RN-06).

### 7.2 Historias de usuario

#### Historia de Usuario US-01 (EP-02)

- **Como** paciente o posible paciente
- **Quiero** encontrar un botón de WhatsApp visible en cualquier página del sitio
- **Para** poder agendar una cita rápidamente sin buscar un número de contacto

**Criterios de aceptación:**

- [ ] El botón se encuentra estratégicamente colocado para que únicamente los usuarios interesados puedan agendar vía WhatsApp.
- [ ] Al presionarlo, se abre una conversación de WhatsApp con el número oficial de la clínica.
- [ ] El botón es visible y funcional tanto en móvil como en escritorio.

#### Historia de Usuario US-02 (EP-03)

- **Como** posible paciente
- **Quiero** ver la lista de tratamientos que ofrece la clínica
- **Para** saber si Inspira cuenta con el servicio que necesito antes de contactar

**Criterios de aceptación:**

- [ ] Existe una sección o página con el listado de tratamientos disponibles.
- [ ] Cada tratamiento cuenta con una breve descripción.
- [ ] El listado presenta primero los tratamientos integrales prioritarios —**Diseño de sonrisa** y **ortodoncia**— y después el resto (EP-03, EP-20).
- [ ] Desde el listado se accede a la página de detalle de cada tratamiento (EP-15).
- [ ] Desde la sección de tratamientos es posible acceder al botón de WhatsApp.
- [ ] La sección de tratamientos cierra con su bloque de preguntas frecuentes (EP-19, RN-05).

#### Historia de Usuario US-03 (EP-07, EP-08)

- **Como** posible paciente
- **Quiero** ver fotografías reales de "antes y después" clasificadas por tipo de tratamiento
- **Para** evaluar la calidad del trabajo de la clínica en el tratamiento que me interesa

**Criterios de aceptación:**

- [ ] Las fotografías de casos reales están agrupadas por tipo de tratamiento.
- [ ] Cada caso muestra claramente la imagen "antes" y la imagen "después".
- [ ] Los casos de **diseño de sonrisa** y de **ortodoncia** aparecen destacados dentro de la clasificación (EP-20).
- [ ] Todas las fotografías publicadas cuentan con consentimiento informado del paciente (RN-02).
- [ ] La sección de casos cierra con su bloque de preguntas frecuentes (EP-19, RN-05).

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
- **Quiero** conocer la trayectoria profesional y especialidad de cada odontólogo.
- **Para** elegir con confianza al profesional que atenderá mi tratamiento

**Criterios de aceptación:**

- [ ] Cada odontólogo cuenta con un perfil individual accesible desde la sección de equipo.
- [ ] El perfil muestra especialidad, cédula profesional y trayectoria.
- [ ] Es posible volver a la sección de equipo desde el perfil individual.
- [ ] El apartado de Equipo es el único que presenta a la clínica: incluye la misión, visión y valores (EP-13) y no existe una sección "Nosotros" separada ni en el menú principal (RN-06).
- [ ] La sección de equipo cierra con su bloque de preguntas frecuentes (EP-19, RN-05).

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
- [ ] La sugerencia se calcula en el sitio a partir de las respuestas, sin intervención de una persona de la clínica; el contacto humano ocurre después, ya en WhatsApp.
- [ ] Al terminar, el sitio sugiere uno o más tratamientos con enlace a su página de detalle (EP-15).
- [ ] Cuando las respuestas no dan un resultado claro, el sitio no fuerza una sugerencia: indica que se requiere una valoración y ofrece continuar por WhatsApp.
- [ ] Desde el resultado, el usuario puede continuar la conversación por WhatsApp para que la clínica confirme la valoración.
- [ ] El cuestionario advierte que el resultado es orientativo y no sustituye una valoración clínica presencial.
- [ ] El banner se integra en el flujo de la página, sin pop-ups ni interrupciones, respetando la regla RN-01.
- [ ] El cuestionario cierra con su bloque de preguntas frecuentes, con las dudas propias de la orientación (EP-19, RN-05).

#### Historia de Usuario US-09 (EP-19)

- **Como** posible paciente con dudas antes de agendar
- **Quiero** encontrar las respuestas a las dudas más comunes al final del apartado que estoy leyendo, sin ir a buscarlas a otra página
- **Para** resolver mis dudas en el momento y decidir con más seguridad si agendo una cita

**Criterios de aceptación:**

- [ ] **No** existe una página de "Preguntas frecuentes" ni una entrada de FAQ en el menú principal del sitio (RN-05).
- [ ] Cada uno de estos apartados cierra con su propio bloque de preguntas frecuentes: **Inicio, Tratamientos, Equipo, Cuestionario de orientación, Contacto y Casos**.
- [ ] Las preguntas de cada bloque corresponden al tema del apartado en el que aparecen (por ejemplo: primera consulta en Inicio; proceso y cuidados en Tratamientos; costos, formas de pago y horarios en Contacto), y no se repiten entre apartados.
- [ ] El bloque se ubica al final del apartado, antes del cierre y del botón de WhatsApp, sin interrumpir la lectura (RN-01).
- [ ] Cada pregunta se despliega y se contrae sin recargar la página.
- [ ] Las preguntas relacionadas con un tratamiento concreto aparecen en su página de detalle (EP-15).
- [ ] Cada bloque publica datos estructurados de FAQ únicamente con sus propias preguntas, de modo que los buscadores puedan mostrarlas en sus resultados sin contenido duplicado entre apartados.
- [ ] Si la duda persiste, cada bloque ofrece continuar la conversación por WhatsApp (RN-03).
- [ ] El equipo de la clínica puede agregar o editar preguntas —y asignarlas al apartado que les corresponde— desde el gestor de contenido, sin intervención de desarrollo (RNF-05).

#### Historia de Usuario US-10 (EP-20)

- **Como** posible paciente que quiere mejorar su sonrisa por completo
- **Quiero** entender qué es el **diseño de sonrisa**, por qué fases pasa y cuánto acompañamiento implica
- **Para** saber que se trata de un tratamiento integral de varias etapas —que termina en ortodoncia— y decidir si quiero empezarlo con Inspira

**Criterios de aceptación:**

- [ ] "Diseño de sonrisa" existe como tratamiento propio dentro del listado de tratamientos y cuenta con su página de detalle (EP-03, EP-15).
- [ ] Tanto el diseño de sonrisa como la ortodoncia aparecen con prioridad sobre el resto de tratamientos, en el listado y en la sección de tratamientos de la página de inicio.
- [ ] El detalle explica que es un tratamiento **integral** y muestra sus **fases de rehabilitación** en orden, indicando que el proceso culmina en **ortodoncia**.
- [ ] El detalle comunica que implica un acompañamiento de varias visitas a lo largo del tiempo, no un procedimiento de una sola sesión.
- [ ] Desde las fases se puede llegar a los tratamientos individuales que las componen, cuando existan como tratamiento propio (EP-15).
- [ ] El detalle enlaza a los casos de "antes y después" de diseño de sonrisa y de ortodoncia (EP-08).
- [ ] Al cierre del detalle se ofrece agendar la valoración por WhatsApp, con el mensaje identificando el tratamiento (EP-17).
- [ ] El cuestionario de orientación puede sugerir "Diseño de sonrisa" como resultado cuando el motivo de consulta es estético e involucra varios dientes (EP-18).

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
- Reducción de las dudas repetidas que llegan por WhatsApp, resueltas ahora en los bloques de preguntas frecuentes de cada apartado (EP-19).
- Contactos por WhatsApp originados desde el detalle de **diseño de sonrisa** y de **ortodoncia**, los tratamientos de mayor permanencia del paciente (NEC-04, EP-20).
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
| FAQ | *Frequently Asked Questions*: bloque de preguntas frecuentes con las dudas más comunes de los pacientes y sus respuestas. En este proyecto no es una página del menú, sino la sección de cierre de cada apartado del sitio (EP-19, RN-05). |
| Diseño de sonrisa | Tratamiento **integral** en el que el paciente pasa por varias fases de rehabilitación dental y culmina en ortodoncia. Implica un acompañamiento de largo plazo dentro de la clínica, a diferencia de un procedimiento aislado (EP-20). |
| Ortodoncia | Especialidad que corrige la posición de los dientes y la mordida, generalmente con brackets o alineadores. Es la fase final del diseño de sonrisa y uno de los dos tratamientos prioritarios del sitio (EP-03, EP-20). |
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



### Nota 21-08-26

| Nota | Registrada en |
|---|---|
| Quitar el formulario de contacto: toda la agenda se hace por WhatsApp | **RNF-02** reescrito (solo seguridad/HTTPS, sin formularios) y **RN-03** ampliado para dejar constancia de que el contacto y el agendamiento son exclusivamente por WhatsApp. Actualizada también la sección 9 (el sitio ya no captura datos personales). |
| Agregar una épica de preguntas frecuentes (FAQ), con beneficio para SEO | **EP-19** — sección de preguntas frecuentes con datos estructurados de FAQ (US-09). |

> **Sobre el beneficio en SEO:** una sección de preguntas frecuentes ayuda al posicionamiento por dos vías: aporta contenido que responde a las búsquedas reales de los pacientes ("cuánto dura un blanqueamiento", "duele una endodoncia"), y al publicarse con datos estructurados de FAQ permite que Google muestre esas preguntas directamente en sus resultados. Es una parte del SEO, no el SEO completo: la estrategia de palabras clave y el trabajo continuo de posicionamiento son un servicio aparte ([cotizacion.md](cliente/cotizacion.md), sección 8.1).

### Nota 04-09-26

| Nota | Registrada en |
|---|---|
| El cuestionario da la orientación inicial dentro del sitio; el paciente pregunta por WhatsApp después | **EP-18** reescrito para dejar explícito que la sugerencia se calcula en el sitio, y **US-08** con dos criterios de aceptación nuevos (cálculo sin intervención humana y comportamiento cuando no hay resultado claro). Cierra el pendiente abierto desde el 17-08-26. |

> **Qué implica la decisión:** la referencia visual del banner de la nota 17-08-26 dice *"te orientamos por WhatsApp"*, que describía la otra opción — derivar a una persona. Al resolver dentro del sitio, ese texto ya no corresponde y hay que ajustarlo para no prometer atención humana inmediata.
>
> La decisión también convierte en indispensable la **regla de orientación**: la tabla que dice qué tratamiento se sugiere por cada combinación de respuestas. La define la clínica, no el desarrollo, y sin ella el cuestionario no tiene con qué calcular nada. Corresponde al entregable **H-03** de la entrega de contenido en Drive.

### Nota 07-09-26

| Nota | Registrada en |
|---|---|
| La FAQ no debe ser una página del header, sino una sección al final de Inicio, Tratamientos, Equipo, Cuestionario de orientación, Contacto y Casos | **EP-19** reescrita como épica transversal, nueva regla **RN-05**, **US-09** reescrita (sin entrada en el menú, un bloque por apartado, sin repetir preguntas entre apartados) y criterios de cierre de FAQ añadidos en **US-02, US-03, US-05 y US-08**. |
| Dar prioridad a ortodoncia y agregar el tratamiento "Diseño de sonrisa", integral y de mayor permanencia del paciente | Nueva necesidad **NEC-04**, nueva épica **EP-20**, **EP-03** ajustada con la jerarquía del listado y nueva historia **US-10**; también en glosario y criterios de éxito. |
| Quitar la sección "Nosotros" por ser equivalente a "Equipo" | Nueva regla **RN-06**, **EP-13** reubicada dentro del apartado de Equipo y criterio nuevo en **US-05**. |

> **Por qué la FAQ deja de ser página:** una página de preguntas frecuentes obliga al usuario a salir de lo que está leyendo y volver. Al colocar el bloque al cierre de cada apartado, la duda se resuelve donde aparece y el usuario queda justo encima del botón de WhatsApp. El beneficio de SEO se mantiene —cada bloque publica sus propios datos estructurados—, con la condición de **no repetir las mismas preguntas en varios apartados**, para no generar contenido duplicado entre páginas.
>
> **Por qué el diseño de sonrisa es un tratamiento y no una categoría:** es el tratamiento de mayor permanencia del paciente en la clínica, porque encadena varias fases de rehabilitación y termina en ortodoncia. Tratarlo como tratamiento propio permite explicar ese recorrido completo en una sola página de detalle (EP-15), con su vídeo (EP-16) y su cierre a WhatsApp (EP-17), en lugar de dejarlo repartido entre procedimientos sueltos.
>
> **Qué implica quitar "Nosotros":** el apartado de Equipo absorbe la presentación de la clínica (misión, visión y valores, EP-13). Hay que revisar dos documentos que todavía la nombran: la estructura del sitio en [notas.md](notas.md) (lista "Sobre Nosotros" como página principal) y la partida de copywriting de [cotizacion.md](cliente/cotizacion.md), que cotiza los textos de "Nosotros".

### Pendientes abiertos

- Definir con la clínica las **fases del diseño de sonrisa** (EP-20): cuáles son, en qué orden y cuáles corresponden a un tratamiento que ya existe por separado. Es contenido del cliente y hay que sumarlo a la entrega de material.
- Definir el **listado de preguntas por apartado** para la FAQ (EP-19): qué preguntas van en Inicio, Tratamientos, Equipo, Cuestionario, Contacto y Casos, sin repetirlas entre apartados.
- Actualizar [notas.md](notas.md) y la partida de copywriting de [cotizacion.md](cliente/cotizacion.md) para retirar la sección "Nosotros" (RN-06) y agregar el diseño de sonrisa al alcance de contenido.
- Definir con la clínica la regla de orientación del cuestionario (EP-18): qué tratamiento se sugiere por cada combinación de respuestas y qué se muestra cuando ninguna da un resultado claro. Entregable **H-03**.
- Definir si el motivo "urgencia" salta el resto del cuestionario y va directo a WhatsApp en vez de sugerir un tratamiento.
- Ajustar el texto del banner de acceso al cuestionario, que hoy promete orientación por WhatsApp (ver nota 04-09-26).
- El vídeo formal por tratamiento (EP-16) es contenido que debe producir el cliente; conviene sumarlo a la fecha límite de entrega de material (sección 12, riesgo 1).
- Definir con la clínica el listado inicial de preguntas frecuentes y sus respuestas (EP-19), agrupadas ahora **por apartado** y no por tema general (ver nota 07-09-26).
- Confirmar si el vídeo formal (EP-16) del diseño de sonrisa cubre todas sus fases o si se produce uno por fase.

*Resuelto:* las épicas EP-15 a EP-19 ya están costeadas en [cotizacion.md](cliente/cotizacion.md) v3.1 (275 h). El cuestionario (EP-18) resuelve la orientación dentro del sitio (nota 04-09-26).

*Por costear:* **EP-20** (diseño de sonrisa) es nueva a partir de la v1.5 y todavía no está en la cotización; la FAQ por apartado (EP-19, RN-05) ya estaba costeada, pero cambia de una página a seis bloques, por lo que conviene revisar su estimación.