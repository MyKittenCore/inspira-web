// Propuesta de página web — Inspira Estudio Dental
// Documento para el cliente. Compilar con: typst compile propuesta_cliente_inspira.typ

#let azul = rgb("#2B37A8")
#let azulSuave = rgb("#EEF0FB")
#let gris = rgb("#5A5F73")
#let borde = rgb("#D8DCF0")

#set page(
  paper: "a4",
  margin: (x: 2.1cm, top: 2.4cm, bottom: 2.2cm),
  numbering: "1",
  header: context {
    if counter(page).get().first() > 1 [
      #set text(size: 8pt, fill: gris)
      #grid(
        columns: (1fr, auto),
        align: (left, right),
        [Propuesta de página web · Inspira Estudio Dental],
        [Agosto 2026],
      )
      #v(-6pt)
      #line(length: 100%, stroke: 0.5pt + borde)
    ]
  },
)

#set text(font: ("Segoe UI", "Calibri", "Arial"), size: 10.5pt, lang: "es", fill: rgb("#22252F"))
#set par(justify: true, leading: 0.75em)
#set heading(numbering: "1.")

#show heading.where(level: 1): it => {
  pagebreak(weak: true)
  block(above: 0pt, below: 16pt)[
    #set text(size: 17pt, fill: azul, weight: "bold")
    #it
    #v(-8pt)
    #line(length: 100%, stroke: 1.2pt + azul)
  ]
}

#show heading.where(level: 2): it => block(above: 16pt, below: 9pt)[
  #set text(size: 12.5pt, fill: azul, weight: "bold")
  #it
]

#show heading.where(level: 3): it => block(above: 12pt, below: 7pt)[
  #set text(size: 11pt, fill: rgb("#22252F"), weight: "bold")
  #it
]

#show table.cell.where(y: 0): set text(weight: "bold", fill: white)

#let tabla(cols, ..celdas) = table(
  columns: cols,
  inset: 8pt,
  align: left + horizon,
  stroke: 0.5pt + borde,
  fill: (x, y) => if y == 0 { azul } else if calc.odd(y) { azulSuave } else { white },
  ..celdas,
)

#let nota(cuerpo) = block(
  fill: azulSuave,
  inset: 11pt,
  radius: 4pt,
  width: 100%,
  stroke: (left: 3pt + azul),
  above: 12pt,
  below: 12pt,
)[#cuerpo]

#let destacado(cuerpo) = block(
  fill: azul,
  inset: 12pt,
  radius: 4pt,
  width: 100%,
  above: 12pt,
  below: 12pt,
)[#set text(fill: white); #cuerpo]

#let casilla(cuerpo) = block(below: 7pt, width: 100%)[
  #grid(
    columns: (16pt, 1fr),
    align: (left + top, left + top),
    box(width: 10pt, height: 10pt, radius: 2pt, stroke: 0.9pt + azul, baseline: 1.5pt),
    par(justify: false)[#cuerpo],
  )
]

#let servicio(titulo, cuerpo) = block(below: 8pt)[
  *#titulo.* #cuerpo
]

#show link: it => text(fill: azul, it)

#let botonEnlace(etiqueta, detalle, url) = link(url)[
  #block(
    fill: azulSuave,
    stroke: 0.8pt + azul,
    radius: 4pt,
    inset: (x: 12pt, y: 10pt),
    width: 100%,
  )[
    #set par(justify: false, leading: 0.5em)
    #text(fill: azul, weight: "bold", size: 10.5pt)[#etiqueta]
    #linebreak()
    #text(fill: gris, size: 8.5pt)[#detalle]
  ]
]

// ── Datos del plan de trabajo: (fase, horas, semana inicio, semana fin) ──
#let semanasTotales = 15

#let fasesProyecto = (
  ("Definición de la estructura del sitio", 10, 1, 1),
  ("Diseño visual de todas las páginas", 38, 1, 4),
  ("Panel de administración de contenido", 28, 4, 6),
  ("Programación de las páginas principales", 50, 5, 9),
  ("Páginas de detalle de cada tratamiento", 16, 8, 9),
  ("Integración de los vídeos explicativos", 4, 9, 9),
  ("Botón de agendar por WhatsApp", 3, 9, 9),
  ("Cuestionario de orientación", 18, 10, 11),
  ("Perfiles de los especialistas", 12, 10, 11),
  ("Galería y casos «antes y después»", 15, 11, 12),
  ("WhatsApp, Google Maps e Instagram", 12, 12, 12),
  ("Sección de preguntas frecuentes", 10, 12, 13),
  ("Aviso de privacidad y páginas legales", 4, 13, 13),
  ("Optimización de velocidad", 9, 13, 13),
  ("Pruebas de calidad", 20, 13, 15),
  ("Publicación y analítica", 8, 15, 15),
  ("Coordinación del proyecto", 18, 1, 15),
)

#let diagramaGantt = table(
  columns: (auto, auto) + (1fr,) * semanasTotales,
  inset: (x: 3pt, y: 5pt),
  align: center + horizon,
  stroke: 0.4pt + borde,
  fill: (x, y) => if y == 0 { azul } else { white },

  table.cell(align: left)[Fase de trabajo],
  [Horas],
  ..range(1, semanasTotales + 1).map(s => [S#s]),

  ..fasesProyecto
    .map(f => (
      table.cell(align: left)[#text(size: 8pt)[#f.at(0)]],
      table.cell()[#text(size: 8pt, weight: "bold")[#f.at(1)]],
      ..range(1, semanasTotales + 1).map(s => if s >= f.at(2) and s <= f.at(3) {
        table.cell(fill: azul)[]
      } else {
        table.cell()[]
      }),
    ))
    .flatten(),

  table.cell(align: left)[#text(size: 8.5pt, weight: "bold")[Total]],
  table.cell()[#text(size: 8.5pt, weight: "bold")[275]],
  table.cell(colspan: semanasTotales, align: center)[
    #text(size: 8.5pt, fill: gris)[15 semanas · \~18 horas de trabajo por semana]
  ],
)

// ─────────────────────────── PORTADA ───────────────────────────

#v(3.5cm)

#align(center)[
  #block[
    #set text(size: 12pt, fill: gris, tracking: 2pt)
    PROPUESTA DE SERVICIO
  ]
  #v(10pt)
  #block[
    #set text(size: 30pt, fill: azul, weight: "bold")
    Página web
    #linebreak()
    Inspira Estudio Dental
  ]
  #v(14pt)
  #line(length: 35%, stroke: 1.5pt + azul)
  #v(14pt)
  #block[
    #set text(size: 11.5pt, fill: gris)
    Diseño, desarrollo y publicación del sitio web de la clínica
  ]
]

#v(4cm)

#align(center)[
  #tabla(
    (auto, auto),
    [Campo], [Detalle],
    [Preparado para], [Inspira Estudio Dental],
    [Preparado por], [Yessica Santiago],
    [Fecha], [21 de agosto de 2026],
    [Vigencia de la propuesta], [30 días naturales],
  )
]

// ─────────────────────────── CONTENIDO ───────────────────────────

= Sobre esta propuesta

Este documento explica, en lenguaje sencillo, *qué sitio web vamos a construir para Inspira Estudio Dental, cuánto cuesta, cuánto tarda y qué necesitamos de ustedes para empezar*.

Está pensado para que puedan leerlo sin conocimientos técnicos. Cada vez que aparezca un término del área de desarrollo, viene acompañado de una explicación breve de qué significa y para qué sirve.

== El punto de partida

Hoy Inspira tiene presencia en redes sociales —principalmente Instagram, además de Facebook— y ahí publica su trabajo de forma constante. El problema es que toda la información de la clínica vive dentro de esas plataformas: cuando alguien quiere saber qué tratamientos ofrecen, quién los atenderá o cómo agendar, tiene que buscarlo entre publicaciones o preguntar por mensaje.

== Lo que resuelve el sitio web

#nota[
  El objetivo del sitio es *dejar de depender de las redes sociales como único canal de información* y darle a Inspira un lugar propio donde un posible paciente pueda entender qué tratamiento necesita, ver el trabajo de la clínica, conocer a los especialistas y agendar por WhatsApp, todo en unos pocos clics.
]

En concreto, el sitio busca tres cosas:

+ *Abrir un canal de contacto propio* para pacientes y posibles pacientes, con acceso directo a WhatsApp desde cualquier página.
+ *Atraer a su público desde las redes sociales hacia un dominio propio*, es decir, una dirección de internet que le pertenece a la clínica.
+ *Mostrar el trabajo de Inspira y la trayectoria profesional de cada odontólogo*, con casos reales y perfiles individuales.

= Qué incluye el sitio web

El sitio se organiza en siete bloques. A continuación se describe cada uno con lo que el visitante podrá hacer.

== Página de inicio

La puerta de entrada al sitio. Presenta a la clínica, destaca los tratamientos principales y ofrece accesos directos a WhatsApp, a la ubicación y al resto de las secciones.

== Tratamientos

Es el corazón del sitio y la sección más completa de la propuesta.

#tabla(
  (auto, 1fr),
  [Elemento], [Qué hace],
  [Listado de tratamientos], [Muestra todos los tratamientos que realiza la clínica, cada uno con una descripción breve.],
  [Página de cada tratamiento], [Al abrir un tratamiento, el visitante encuentra una explicación de en qué consiste, cómo es el proceso y qué cuidados requiere después.],
  [Vídeo explicativo], [Dentro de la página de cada tratamiento se integra un vídeo formal de la clínica que explica el procedimiento paso a paso.],
  [Botón para agendar], [Al terminar de leer o de ver el vídeo aparece un botón de WhatsApp. El mensaje llega ya identificado con el tratamiento que la persona estaba consultando.],
  [Reels de Instagram], [Se integran reels educativos de la cuenta de Inspira relacionados con cada tratamiento y con la higiene bucal.],
  [Cuestionario de orientación], [Para quien no sabe qué necesita: un banner "¿No sabes qué tratamiento necesitas?" abre unas preguntas breves sobre su motivo de consulta y sugiere el tratamiento más adecuado, con opción de continuar por WhatsApp.],
)

#nota[
  *Sobre el cuestionario:* el resultado es *orientativo*. El sitio lo indicará de forma clara para que ningún visitante lo confunda con un diagnóstico: siempre remite a una valoración presencial en la clínica.
]

== Preguntas frecuentes

Una sección donde el visitante encuentra respuestas a las dudas más comunes sin tener que escribir a la clínica.

- Las preguntas se agrupan por tema: *tratamientos, primera consulta, costos y formas de pago, y cuidados posteriores*.
- Cada pregunta se despliega al tocarla, sin recargar la página.
- Las preguntas relacionadas con un tratamiento aparecen también dentro de la página de ese tratamiento.
- Si la duda persiste, cada bloque ofrece continuar la conversación por WhatsApp.
- Ustedes pueden agregar o editar preguntas desde el panel de administración, sin necesidad de soporte técnico.

#nota[
  *Por qué esta sección ayuda a que los encuentren en Google:* responde a lo que la gente realmente busca ("¿cuánto dura un blanqueamiento?", "¿duele una endodoncia?") y se publica en un formato especial que permite a Google mostrar esas preguntas directamente en sus resultados de búsqueda. Es una parte del posicionamiento, no el trabajo completo de SEO, que puede contratarse por separado.
]

== Contacto y agendamiento

- *Botón de WhatsApp* visible en todas las páginas del sitio, tanto en celular como en computadora, siempre dirigido al número oficial de la clínica.
- *Ubicación de la clínica* con mapa, para llegar sin complicaciones.
- *Datos de contacto*: teléfono, correo electrónico y horarios de atención.

#nota[
  *Todo el contacto y la agenda se manejan por WhatsApp.* El sitio no incluye formulario de contacto ni sistema de citas en línea: los datos de contacto se muestran como información de consulta, y cualquier persona que quiera agendar lo hace directamente por WhatsApp. Esto también significa que el sitio no captura ni almacena datos personales de los visitantes.
]

== Su trabajo y la confianza de sus pacientes

- *Casos reales "antes y después"*, con la fotografía previa y posterior a cada tratamiento.
- *Clasificación de casos por tipo de tratamiento*, para que cada persona vea justo los resultados que le interesan.
- *Reseñas de Google Maps*, tomadas directamente del perfil de la clínica y mostradas sin editar. Quien quiera dejar una reseña será dirigido al perfil de Google Maps de Inspira.

== La clínica y su equipo

- *Galería de instalaciones y tecnología* usada en los consultorios.
- *Sección de equipo* con todas las personas que trabajan en la clínica.
- *Perfil individual de cada odontólogo*, con su especialidad, cédula profesional y trayectoria.
- *Misión, visión y valores* de Inspira.

== Redes sociales

Accesos directos a Instagram y Facebook desde el sitio, para que el tráfico circule en ambos sentidos entre la web y las redes.

== Prototipo en Figma

Antes de programar, se entrega un prototipo navegable en Figma para que puedan recorrer el sitio y aprobar el diseño visual y la estructura de la información.

#v(4pt)

#grid(
  columns: (1fr, 1fr),
  column-gutter: 10pt,
  botonEnlace(
    "Ver prototipo de escritorio",
    "Cómo se verá el sitio en computadora",
    "https://www.figma.com/file/0g6k1r5Z7J8l9Q2x3y4z5A/Inspira-Web-Prototype?type=design&node-id=0%3A1&t=abc123",
  ),
  botonEnlace(
    "Ver prototipo móvil",
    "Cómo se verá el sitio en celular",
    "https://www.figma.com/proto/r2DFnJliX10qMd4b2mLmjb/Inspira-Estudio-Dental-%E2%80%94-Propuesta-Web?page-id=2%3A30&node-id=173-853&p=f&viewport=215%2C-479%2C0.48&t=JaH6jKUJ6OMuPY2J-1&scaling=min-zoom&content-scaling=fixed",
  ),
)

#v(4pt)

#nota[
  Los dos botones son enlaces: al hacer clic desde la versión digital de este documento se abre el prototipo en el navegador, sin necesidad de instalar nada ni de tener cuenta en Figma. El prototipo es una simulación del sitio: se puede navegar entre pantallas, pero todavía no es la página funcionando.
]

= Qué servicios están incluidos

Todo lo siguiente forma parte del precio del proyecto. Cada punto explica qué es el servicio y por qué se necesita.

#servicio("Arquitectura de información")[Es el plano del sitio: qué páginas existen, cómo se conectan entre sí y en qué orden aparece la información. Se define antes de diseñar, para que el visitante encuentre lo que busca sin perderse.]

#servicio("Diseño de la interfaz (UI/UX)")[Es el diseño visual de todas las páginas —colores, tipografías, botones, distribución— y la forma en que el visitante recorre el sitio. Se entrega primero como propuesta visual para su aprobación, antes de programar nada.]

#servicio("Diseño adaptable (responsive)")[Significa que el sitio se ve y funciona correctamente en cualquier pantalla: celular, tableta o computadora. Se prioriza el celular, porque la mayoría de las visitas llegarán desde Instagram.]

#servicio("Gestor de contenido (CMS)")[Es un panel de administración privado desde el que el equipo de Inspira podrá agregar o editar tratamientos, odontólogos, casos "antes y después", vídeos y preguntas frecuentes *sin necesidad de programar ni de contratar soporte cada vez*. Es lo que permite que el sitio crezca con la clínica.]

#servicio("Integración con WhatsApp")[Configuración de los botones que abren una conversación directa con el número oficial de la clínica, incluido el mensaje prellenado que identifica desde qué tratamiento escribe la persona.]

#servicio("Integración con Google Maps")[Mapa de ubicación y extracción automática de las reseñas del perfil de la clínica para mostrarlas en el sitio.]

#servicio("Integración con Instagram")[Publicación de los reels de la cuenta de Inspira dentro de las páginas de tratamiento, reproducibles sin salir del sitio.]

#servicio("Sección de preguntas frecuentes")[Una página con las dudas más comunes de los pacientes, organizadas por tema y desplegables. Además de resolver dudas sin ocupar tiempo del equipo, se publica en un formato que los buscadores entienden, lo que ayuda a que la clínica aparezca en Google cuando alguien busca esas mismas preguntas.]

#servicio("Certificado de seguridad SSL")[Es lo que hace que la dirección del sitio empiece con «https» y aparezca el candado en el navegador. Cifra la información entre el visitante y el sitio, y además es un requisito para que Google no marque la página como insegura.]

#servicio("Optimización de rendimiento")[Trabajo de compresión de imágenes y vídeos y de carga inteligente para que la página de inicio abra en menos de 3 segundos en una conexión móvil 4G. Un sitio lento pierde visitantes antes de que lleguen a ver el contenido.]

#servicio("Páginas legales y aviso de privacidad")[Maquetación del aviso de privacidad, los términos y el banner de consentimiento. Es obligatorio porque el sitio publica fotografías de pacientes.]

#servicio("Pruebas de calidad (QA)")[Revisión completa antes de publicar: que todo funcione en distintos navegadores y dispositivos, que los botones lleven a donde deben y que el cuestionario y la sección de preguntas frecuentes respondan correctamente.]

#servicio("Publicación y analítica")[Puesta en línea del sitio y configuración de Google Analytics y Search Console, dos herramientas gratuitas que permiten medir cuántas personas visitan el sitio, de dónde llegan y qué secciones consultan más.]

#servicio("Gestión del proyecto")[Coordinación, reuniones de avance y entregas parciales durante todo el desarrollo, para que en ningún momento se pierda visibilidad de en qué punto va el trabajo.]

#servicio("Garantía de 30 días")[Durante el mes posterior a la entrega, cualquier error de funcionamiento se corrige sin costo adicional.]

= Cómo trabajamos

El proyecto se desarrolla en 17 fases agrupadas en cuatro etapas, con una duración estimada de *15 semanas (alrededor de 3 meses y medio)* trabajando media jornada.

#tabla(
  (auto, 1fr, auto),
  [Etapa], [Qué ocurre], [Duración],
  [1. Definición], [Se define la estructura del sitio y se diseñan todas las pantallas. Ustedes aprueban el diseño antes de que se programe nada.], [Semanas 1 a 4],
  [2. Base técnica], [Se monta el gestor de contenido y se preparan los tipos de contenido: tratamientos, odontólogos, casos, vídeos.], [Semanas 4 a 6],
  [3. Construcción], [Se programan todas las páginas: inicio, tratamientos y su detalle, vídeos, cuestionario, perfiles del equipo, galería, preguntas frecuentes e integraciones.], [Semanas 5 a 13],
  [4. Cierre], [Optimización, pruebas de calidad, revisión final de ustedes en un sitio de prueba y publicación.], [Semanas 13 a 15],
)

== Puntos de aprobación

En estos momentos necesitamos su revisión y visto bueno para continuar:

#tabla(
  (auto, 1fr),
  [Momento], [Qué revisan ustedes],
  [Semana 3], [Entrega de todo el contenido: textos, fotografías, vídeos, preguntas frecuentes y consentimientos.],
  [Semana 4], [Aprobación del diseño visual del sitio.],
  [Semana 9], [Demostración de avance: páginas navegables.],
  [Semana 13], [Revisión final del sitio completo en un entorno de prueba.],
  [Semana 15], [Entrega final y publicación.],
)

#nota[
  Para mantener el calendario, pedimos que cada revisión se responda en un plazo máximo de *5 días hábiles*. Los retrasos en las aprobaciones o en la entrega de contenido recorren la fecha de entrega en la misma proporción.
]

== En qué se van las 275 horas

El precio del proyecto se calcula multiplicando las horas de trabajo por la tarifa por hora. Esta es la lista completa de las tareas que suman esas 275 horas y en qué semana se realiza cada una.

#page(flipped: true)[
  #v(6pt)
  #diagramaGantt
  #v(10pt)
  #text(size: 9pt, fill: gris)[
    Cada barra azul indica las semanas en las que se trabaja esa fase. Varias fases avanzan en paralelo, por eso la suma de semanas de la tabla es mayor que las 15 semanas del proyecto.
  ]
]

=== Las horas agrupadas por tipo de trabajo

La misma información, resumida en siete bloques:

#tabla(
  (1fr, auto, auto),
  [Bloque de trabajo], [Horas], [Peso],
  [Definición y diseño de todas las pantallas], [48 h], [17.5%],
  [Panel de administración de contenido], [28 h], [10.2%],
  [Programación del sitio (páginas, equipo, galería, integraciones)], [89 h], [32.3%],
  [Módulo de tratamientos (detalle, vídeos, botón, cuestionario)], [41 h], [14.9%],
  [Preguntas frecuentes, páginas legales y optimización], [23 h], [8.4%],
  [Pruebas de calidad y publicación], [28 h], [10.2%],
  [Coordinación del proyecto], [18 h], [6.5%],
  [*Total*], [*275 h*], [*100%*],
)

#nota[
  *Dos aclaraciones sobre estas horas.* La primera: casi la mitad del proyecto (48 h de diseño más 89 h de programación) se va en construir el sitio pantalla por pantalla, porque no se parte de una plantilla comprada, sino de un diseño propio de Inspira. La segunda: las 28 h del panel de administración son una inversión que se recupera después, porque permiten que ustedes publiquen tratamientos, casos y preguntas sin volver a contratar desarrollo.
]

= Inversión

El proyecto completo suma *275 horas de trabajo*. A continuación se presentan dos opciones de tarifa: *el alcance, los entregables y los tiempos son idénticos en ambas*; lo único que cambia es el valor de la hora de trabajo.

== Opción A — Tarifa estándar

#destacado[
  #align(center)[
    #text(size: 11pt)[Opción A · \$200 MXN por hora · 275 horas]
    #v(4pt)
    #text(size: 26pt, weight: "bold")[\$55,000 MXN]
  ]
]

Corresponde al precio de mercado para este tipo de proyecto en la Ciudad de México.

== Opción B — Tarifa preferencial

#destacado[
  #align(center)[
    #text(size: 11pt)[Opción B · \$100 MXN por hora · 275 horas]
    #v(4pt)
    #text(size: 26pt, weight: "bold")[\$27,500 MXN]
  ]
]

Tarifa preferencial de primer proyecto. Aplica por única vez para este desarrollo; el mantenimiento y las ampliaciones posteriores se cotizan a tarifa estándar.

== Comparación de las dos opciones

#tabla(
  (1fr, auto, auto),
  [Concepto], [Opción B], [Opción A],
  [Tarifa por hora], [\$100 MXN], [\$200 MXN],
  [Horas de trabajo], [275 h], [275 h],
  [*Total del proyecto*], [*\$27,500 MXN*], [*\$55,000 MXN*],
  [Diferencia entre opciones], table.cell(colspan: 2, align: center)[\$27,500 MXN],
  [Alcance entregado], [Completo], [Completo],
  [Duración], [15 semanas], [15 semanas],
  [Garantía], [30 días], [30 días],
)

En resumen: *la Opción B cuesta la mitad que la Opción A y entrega exactamente lo mismo, en el mismo tiempo y con la misma garantía*. La diferencia no está en el producto, sino en el valor asignado a la hora de trabajo.

== Formas de pago

Cualquiera de las dos opciones puede pagarse en una sola exhibición o en parcialidades:

#tabla(
  (1fr, auto, auto),
  [Plan de pago], [Opción B], [Opción A],
  [Pago único (100% al inicio)], [\$27,500], [\$55,000],
  [2 pagos (50% inicio + 50% entrega)], [\$13,750 + \$13,750], [\$27,500 + \$27,500],
  [3 pagos (40% inicio + 30% diseño + 30% entrega)], [\$11,000 + \$8,250 + \$8,250], [\$22,000 + \$16,500 + \$16,500],
  [ A meses sin intereses (por definir)], [\$], [\$],
)

#nota[
  El anticipo es lo que reserva la fecha de inicio del proyecto. Los accesos finales del sitio —dominio, hosting y código— se entregan al cubrir el 100% del monto acordado. A partir de ese momento el sitio es propiedad de Inspira Estudio Dental.
]

= Dominio y hosting

Estos dos costos *no forman parte del precio del desarrollo*: se pagan directamente al proveedor del servicio y son iguales elijan la Opción A o la B.

#servicio("Dominio")[Es la dirección del sitio en internet, por ejemplo `inspiraestudiodental.com`. Se renta por año y le pertenece a la clínica mientras se mantenga la renovación.]

#servicio("Hosting")[Es el espacio en un servidor donde vive el sitio, encendido las 24 horas para que cualquiera pueda visitarlo. También se paga por año e incluye el certificado de seguridad SSL.]

== Costo estimado por periodo

#tabla(
  (auto, auto, auto, auto),
  [Periodo], [Dominio], [Hosting], [Total estimado],
  [1 año], [\$250 – \$700], [Capa gratuita – \$1,500], [*\$1,750 – \$2,000*],
  [5 años], [\$1,250 – \$3,500], [\$7,500 – \$30,000], [*\$8,750 – \$33,500*],
  [10 años], [\$2,500 – \$7,000], [\$15,000 – \$60,000], [*\$17,500 – \$67,000*],
)

#nota[
  Los montos a 5 y 10 años son la suma del costo anual y no consideran aumentos de precio del proveedor ni inflación. Dos recomendaciones prácticas: muchos proveedores ofrecen el primer año con descuento y renuevan más caro, así que conviene revisar el precio de renovación antes de contratar; y contratar varios años por adelantado suele salir más barato que renovar cada año.
]

= Mantenimiento mensual (opcional)

Una vez publicado el sitio, se puede contratar un servicio mensual para mantenerlo actualizado. *Es opcional* y puede cancelarse en cualquier momento avisando con 15 días de anticipación.

== Qué incluye

- Monitoreo de que el sitio esté en línea y funcionando.
- Respaldo mensual del sitio completo.
- Actualizaciones de seguridad.
- Soporte por WhatsApp o correo para dudas e incidencias.
- Un número de modificaciones menores incluidas al mes, según el plan.

== Planes disponibles

#tabla(
  (auto, auto, 1fr),
  [Plan], [Costo mensual], [Modificaciones menores incluidas],
  [Básico], [\$1,500 MXN], [1 al mes],
  [Estándar], [\$2,500 MXN], [3 al mes],
  [Premium], [\$4,000 MXN], [5 al mes, más un reporte mensual del estado del sitio],
)

Se considera *modificación menor* un cambio que tome hasta 30 minutos: actualizar un texto o un dato de contacto, sustituir una fotografía, agregar o quitar un caso "antes y después", actualizar un reel. Crear una página nueva, rediseñar una sección existente o añadir una funcionalidad no entra en esta categoría y se cotiza por separado.

= Qué necesitamos de ustedes para comenzar

Esta es la lista completa del material que se requiere antes de empezar a programar. *Mientras más completa llegue, más rápido avanza el proyecto*; si algo falta, esa sección del sitio queda detenida hasta recibirlo.

== Equipo de especialistas

Por cada persona que aparecerá en el sitio:

#casilla[Fotografía individual, de buena calidad y con fondo despejado.]
#casilla[Nombre completo tal como quieren que aparezca publicado.]
#casilla[Especialidad o especialidades.]
#casilla[Número de cédula profesional.]
#casilla[Semblanza: formación académica, trayectoria y años de experiencia.]

== Tratamientos

Por cada tratamiento que ofrecerá la clínica en el sitio:

#casilla[Nombre del tratamiento.]
#casilla[Descripción breve para el listado general.]
#casilla[Explicación de en qué consiste el tratamiento.]
#casilla[El proceso paso a paso: qué se le hace al paciente y en cuántas sesiones.]
#casilla[Cuidados posteriores que debe seguir el paciente.]
#casilla[Vídeo explicativo del procedimiento (la grabación corre por cuenta de la clínica; nosotros lo integramos al sitio).]
#casilla[Enlaces a los reels de Instagram relacionados con ese tratamiento.]

== Casos "antes y después"

Por cada caso que se publicará:

#casilla[Fotografía del "antes" y fotografía del "después".]
#casilla[Tratamiento al que corresponde el caso, para poder clasificarlo.]
#casilla[*Consentimiento informado firmado del paciente* autorizando la publicación de sus fotografías.]

#nota[
  El consentimiento firmado es indispensable. Ningún caso se publicará sin él: se trata de información sensible de salud y la responsabilidad de recabarlo es de la clínica.
]

== La clínica

#casilla[Fotografías de las instalaciones y de la tecnología de los consultorios.]
#casilla[Texto de misión, visión y valores.]
#casilla[Datos que quieran destacar: años de experiencia, número de pacientes atendidos, procedimientos especializados.]
#casilla[Logotipo en alta resolución y, si existe, el manual de marca con colores y tipografías.]

== Contacto e integraciones

#casilla[Número de WhatsApp oficial de la clínica.]
#casilla[Teléfono, correo electrónico y horarios de atención.]
#casilla[Dirección exacta y enlace del perfil de Google Maps de la clínica.]
#casilla[Acceso al perfil de Google Business (Google Maps) para configurar las reseñas.]
#casilla[Enlaces a las cuentas de Instagram y Facebook.]

== Cuestionario de orientación

#casilla[Lista de motivos de consulta más frecuentes (dolor, estética, revisión, urgencia, etc.).]
#casilla[Qué tratamiento corresponde sugerir para cada motivo, definido por el criterio clínico del equipo.]

== Preguntas frecuentes

#casilla[Listado de las dudas que más les preguntan los pacientes, con su respuesta.]
#casilla[Agrupación de cada pregunta por tema: tratamientos, primera consulta, costos y formas de pago, o cuidados posteriores.]
#casilla[Indicación de a qué tratamiento pertenece cada pregunta, cuando aplique, para mostrarla también en esa página.]

#nota[
  Una forma práctica de armar esta lista: revisen las conversaciones recientes de WhatsApp e Instagram y anoten las preguntas que se repiten. Con 10 a 15 preguntas bien respondidas es suficiente para publicar la sección; después pueden ir sumando más desde el panel de administración.
]

== Legal y técnico

#casilla[Texto del aviso de privacidad (puede redactarlo un especialista; ver servicios opcionales).]
#casilla[Nombre de dominio deseado, para verificar su disponibilidad.]
#casilla[Definición de quién contratará el dominio y el hosting.]

= Qué no incluye esta propuesta

Para evitar malentendidos, estos puntos quedan fuera del precio indicado:

- *Sistema de citas en línea y pagos por el sitio.* El agendamiento se realiza por WhatsApp. Un sistema de reservas se cotizaría como una fase posterior.
- *Formulario de contacto.* Todo el contacto se maneja por WhatsApp, así que el sitio no incluye formularios de captación de datos.
- *Redacción de las preguntas y respuestas de la sección de preguntas frecuentes.* La propuesta cubre construir y publicar la sección; el contenido lo provee la clínica.
- *Sesión de fotografía profesional.* Se trabajará con el material fotográfico que la clínica ya tiene.
- *Grabación y producción de los vídeos de tratamiento.* La propuesta cubre su integración al sitio, no su producción.
- *Redacción de los textos del sitio* y *redacción legal del aviso de privacidad*. Ambos pueden contratarse por separado.
- *Recolección de los consentimientos informados* de los pacientes.
- *Campañas de publicidad paga* en Meta o Google.
- *Blog o sección de recursos* con publicaciones periódicas —distinto de la sección de preguntas frecuentes, que sí está incluida— y *traducción del sitio a otros idiomas*.

== Servicios que pueden agregarse

#tabla(
  (1fr, auto),
  [Servicio adicional], [Costo estimado],
  [Redacción de contenido para el sitio], [\$4,000 – \$9,000 MXN],
  [Posicionamiento en buscadores (SEO completo)], [\$5,000 – \$12,000 MXN],
  [Blog o sección de recursos], [\$6,000 – \$14,000 MXN],
  [Sistema de agendamiento de citas en línea], [Por definir],
)

= Siguientes pasos

+ *Revisar esta propuesta* y resolver cualquier duda sobre el alcance o los costos.
+ *Elegir la opción de tarifa* (A o B) y el plan de pago que mejor les acomode.
+ *Definir la fecha de inicio*, tomando en cuenta que el calendario de 15 semanas corre a partir del anticipo.
+ *Reunir el material* de la lista de la sección 8. Puede irse entregando conforme esté listo, pero el proyecto avanza mejor si llega completo en las primeras semanas.
+ *Formalizar el acuerdo* por escrito, con el alcance, los tiempos y la forma de pago acordados.

#v(20pt)

#destacado[
  #align(center)[
    #text(size: 12pt, weight: "bold")[¿Dudas sobre algún punto de esta propuesta?]
    #v(5pt)
    #text(size: 10pt)[Con gusto la revisamos juntos, punto por punto, antes de tomar cualquier decisión.]
  ]
]

#v(14pt)

#align(center)[
  #set text(size: 9pt, fill: gris)
  Propuesta preparada por Yessica Santiago · 21 de agosto de 2026
  #linebreak()
  Vigencia: 30 días naturales a partir de la fecha indicada.
]
