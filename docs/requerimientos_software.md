# Levantamiento de Requerimientos

## 1. Información General del Proyecto

| Campo | Detalle |
|---|---|
| Nombre del proyecto | Inspira - Estudio Dental |
| Cliente / Área solicitante | Clínica dental |
| Responsable del levantamiento | Yessica Santiago |
| Fecha de levantamiento | 08 agosto 2026 |
| Versión del documento | versión 1.1 |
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

| ID | Descripción |
|---|---|
| EP-01 | La página web **debe** permitir al **usuario** acceder a la página de inicio. |
| EP-02 | La página web **debe** permitir al **usuario** encontrar fácilmente un botón a WhatsApp para agendar una cita. |
| EP-03 | La página web **debe** permitir al **usuario** ver los tratamientos que realiza la clínica. |
| EP-04 | La página web **debe** permitir al **usuario** encontrar fácilmente la ubicación de la clínica. |
| EP-05 | La página web **debe** mostrar al **usuario** una galería fotográfica con la intención de mostrar el tipo de tecnología que se utiliza dentro de los consultorios. |
| EP-06 | La página web **debe** mostrar al **usuario** al equipo que trabaja dentro de la clínica. |
| EP-07 | La página web **debe** mostrar al **usuario** fotografías de casos reales de sus tratamientos, el antes y el después del tratamiento. |
| EP-08 | La página web **debe** permitir al **usuario** ver una clasificación de casos por tipo de tratamiento con su respectivo "antes y después". |
| EP-09 | La página web **debe** mostrar al **usuario** las *reviews* de sus pacientes extraídas de [Google Maps](https://maps.app.goo.gl/VGspmcsUAWbyBTPR9) como única fuente. |
| EP-10 | La página web **debe** permitir al **usuario** conocer la trayectoria profesional, especialidad y cédula de cada odontólogo mediante un perfil individual. |
| EP-11 | La página web **debe** mostrar al **usuario** accesos directos (iconos/enlaces) a las redes sociales de la clínica (Instagram, Facebook) para generar tráfico cruzado entre canales. |
| EP-12 | La página web **debe** mostrar al **usuario** información de contacto general de la clínica (teléfono, correo electrónico y horario de atención). |
| EP-13 | La página web **debe** mostrar al **usuario** la misión, visión y valores de la clínica. |
| EP-14 | La página web **debe** mostrar al **usuario**, dentro de la sección de tratamientos, reels de Instagram con contenido educativo relacionado al cuidado del tratamiento y la higiene bucal. |

## 5. Requerimientos No Funcionales

| ID | Categoría | Descripción | Métrica / Umbral |
|---|---|---|---|
| RNF-01 | Rendimiento | El sitio debe cargar rápidamente incluso en conexiones móviles, ya que buena parte del tráfico proviene de redes sociales. | Tiempo de carga de la página de inicio ≤ 3 segundos en conexión 4G. |
| RNF-02 | Seguridad | El sitio debe servirse bajo conexión cifrada y el formulario de contacto debe estar protegido contra spam y envíos automatizados. | Certificado SSL/HTTPS activo; formulario de contacto con validación y protección anti-spam (ej. captcha). |
| RNF-03 | Disponibilidad | El sitio debe estar disponible de forma continua para no perder oportunidades de contacto de pacientes. | Disponibilidad (uptime) ≥ 99% mensual. |
| RNF-04 | Usabilidad | El sitio debe ser fácil de navegar desde dispositivos móviles, dado que gran parte del tráfico llega desde Instagram y Facebook. | Diseño responsive (mobile-first); acceso a WhatsApp, ubicación y tratamientos en máximo 3 clics desde el inicio. |
| RNF-05 | Escalabilidad | La estructura del sitio debe permitir agregar nuevos tratamientos, odontólogos y casos de "antes y después" sin rediseñar el sitio. | Nuevo contenido (tratamiento, odontólogo, caso) publicable sin intervención de desarrollo. |

## 6. Reglas de Negocio

| ID | Regla | Descripción |
|---|---|---|
| RN-01 | Evitar muchos banners al usuario | El sitio debe evitar el uso excesivo de banners o pop-ups que interrumpan la experiencia del usuario. |
| RN-02 | Consentimiento para fotografías de pacientes | Toda fotografía de "antes y después" publicada debe contar con el consentimiento informado del paciente. |
| RN-03 | Contacto único vía WhatsApp | El botón de WhatsApp debe dirigir siempre al número oficial de la clínica y estar visible en todas las páginas del sitio. |
| RN-04 | Origen de las reviews | Las reviews mostradas en el sitio deben provenir únicamente de Google Maps como fuente verificada; no se editará su contenido. El sitio **no** incluye un formulario propio para captar reseñas: quien quiera dejar una reseña será dirigido al perfil de Google Maps de la clínica. |

## 7. Casos de Uso / Historias de Usuario

### Historia de Usuario US-01 (EP-02)
- **Como** paciente o posible paciente
- **Quiero** encontrar un botón de WhatsApp visible en cualquier página del sitio
- **Para** poder agendar una cita rápidamente sin buscar un número de contacto

**Criterios de aceptación:**
- [ ] El botón de WhatsApp es visible en el encabezado o como botón flotante en todas las páginas.
- [ ] Al presionarlo, se abre una conversación de WhatsApp con el número oficial de la clínica.
- [ ] El botón es visible y funcional tanto en móvil como en escritorio.

### Historia de Usuario US-02 (EP-03)
- **Como** posible paciente
- **Quiero** ver la lista de tratamientos que ofrece la clínica
- **Para** saber si Inspira cuenta con el servicio que necesito antes de contactar

**Criterios de aceptación:**
- [ ] Existe una sección o página con el listado de tratamientos disponibles.
- [ ] Cada tratamiento cuenta con una breve descripción.
- [ ] Desde la sección de tratamientos es posible acceder al botón de WhatsApp.

### Historia de Usuario US-03 (EP-07, EP-08)
- **Como** posible paciente
- **Quiero** ver fotografías reales de "antes y después" clasificadas por tipo de tratamiento
- **Para** evaluar la calidad del trabajo de la clínica en el tratamiento que me interesa

**Criterios de aceptación:**
- [ ] Las fotografías de casos reales están agrupadas por tipo de tratamiento.
- [ ] Cada caso muestra claramente la imagen "antes" y la imagen "después".
- [ ] Todas las fotografías publicadas cuentan con consentimiento informado del paciente (RN-02).

### Historia de Usuario US-04 (EP-09)
- **Como** posible paciente
- **Quiero** ver las reseñas que otros pacientes dejaron en Google Maps
- **Para** generar confianza antes de agendar una cita

**Criterios de aceptación:**
- [ ] El sitio muestra las reviews existentes de la clínica extraídas de Google Maps.
- [ ] Las reviews se muestran tal como aparecen en Google Maps, sin editar su contenido (RN-04).
- [ ] Existe un enlace al perfil de Google Maps de la clínica para consultar todas las reseñas o dejar una nueva; el sitio no captura reseñas por su cuenta.

### Historia de Usuario US-05 (EP-10)
- **Como** posible paciente
- **Quiero** conocer la trayectoria profesional y especialidad de cada odontólogo
- **Para** elegir con confianza al profesional que atenderá mi tratamiento

**Criterios de aceptación:**
- [ ] Cada odontólogo cuenta con un perfil individual accesible desde la sección de equipo.
- [ ] El perfil muestra especialidad, cédula profesional y trayectoria.
- [ ] Es posible volver a la sección de equipo desde el perfil individual.

### Historia de Usuario US-06 (EP-14)
- **Como** paciente o posible paciente
- **Quiero** ver vídeos o reels de la clínica
- **Para** tener conocimiento sobre los cuidados de los tratamientos que se realizan dentro de la clínica o higiene bucal. 

**Criterios de aceptación:**
- [ ] Dentro de la pestaña de los tratamientos se agregan vídeos de instagram que van de acuerdo al tema del tratamiento. 
- [ ] El vídeo se puede reproducir dentro del navegador.
- [ ] Se invita al usuario a ver más contenido que ayuda al cuidado de su higiene bucal. 

## 8. Integraciones y Dependencias

| Sistema/Servicio | Tipo de integración | Descripción | Responsable |
|---|---|---|---|
| WhatsApp (enlace directo / wa.me) | Comunicación | Botón que abre un chat de WhatsApp con el número oficial de la clínica para agendar citas (EP-02). | Equipo de Inspira |
| Google Maps | Visualización y reseñas | Muestra la ubicación de la clínica (EP-04) y las reviews de pacientes (EP-09). | Desarrollador |
| Instagram | Redes sociales | Enlace desde el sitio hacia el perfil de Instagram de la clínica (EP-11). | Equipo de Inspira |
| Facebook | Redes sociales | Enlace desde el sitio hacia la página de Facebook de la clínica (EP-11). | Equipo de Inspira |

## 9. Datos e Información

- **Fuentes de datos:** información y material proporcionados por la clínica (tratamientos, equipo, fotografías de casos), reseñas publicadas en Google Maps (solo lectura, el sitio no las almacena ni las edita), datos ingresados por los usuarios en el formulario de contacto.
- **Datos sensibles/personales involucrados:** fotografías de pacientes ("antes y después"), nombre y datos de contacto de quienes completan el formulario de contacto.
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
| Lead | Contacto potencial (paciente) generado a través de un canal digital, por ejemplo vía WhatsApp o el formulario de contacto. |
| CTA (Call to Action) | Elemento del sitio (botón o enlace) que invita al usuario a realizar una acción, como agendar por WhatsApp. |
| Responsive | Diseño que se adapta correctamente a distintos tamaños de pantalla (móvil, tablet, escritorio). |

---


Nota 17-08-26: 
- Quitar la sección de "Agregar reseña"
- Agregar explicación de 
  - ¿En qué consiste el tratamiento?
  - Un vídeo formal en donde se explique el proceso del tratamiento.
  - Botón para agendar cita por medio de WhatsApp después de terminar de ver el vídeo y/o lectura de dicho del tratamiento. 

![alt text](image.png)
- Cuestionario para saber que tipo de tratamiento necesita el posible paciente. 