// Resumen visual del sitio web — Inspira Estudio Dental
// Documento para el cliente. Compilar con: typst compile resumen_cliente_inspira.typ

#let azul = rgb("#2B37A8")
#let azulSuave = rgb("#EEF0FB")
#let gris = rgb("#5A5F73")
#let borde = rgb("#D8DCF0")
#let tinta = rgb("#22252F")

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
        [Resumen del sitio web · Inspira Estudio Dental],
        [Agosto 2026],
      )
      #v(-6pt)
      #line(length: 100%, stroke: 0.5pt + borde)
    ]
  },
)

#set text(font: ("Segoe UI", "Calibri", "Arial"), size: 10.5pt, lang: "es", fill: tinta)
#set par(justify: true, leading: 0.75em)
#show link: it => text(fill: azul, it)

#set heading(numbering: none)

#show heading.where(level: 1): it => {
  pagebreak(weak: true)
  block(above: 0pt, below: 14pt)[
    #set text(size: 17pt, fill: azul, weight: "bold")
    #it
    #v(-8pt)
    #line(length: 100%, stroke: 1.2pt + azul)
  ]
}

#show heading.where(level: 2): it => block(above: 15pt, below: 8pt)[
  #set text(size: 12.5pt, fill: azul, weight: "bold")
  #it
]

#show heading.where(level: 3): it => block(above: 11pt, below: 6pt)[
  #set text(size: 10.5pt, fill: tinta, weight: "bold")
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

// ── Captura de pantalla del diseño ──
#let captura(ruta, pie: none, ancho: 100%) = block(above: 10pt, below: 12pt, width: 100%, breakable: false)[
  #align(center)[
    #block(radius: 4pt, clip: true, stroke: 0.6pt + borde, width: ancho)[
      #image(ruta, width: 100%)
    ]
    #if pie != none [
      #v(4pt)
      #set text(size: 8.5pt, fill: gris)
      #set par(justify: false)
      #pie
    ]
  ]
]

// ── Ficha numerada de una sección de la página: título, explicación y captura ──
// Se mantiene siempre completa en la misma hoja.
#let seccion(num, titulo, cuerpo, ruta: none, ancho: 100%) = block(
  above: 16pt, below: 6pt, width: 100%, breakable: false,
)[
  #grid(
    columns: (24pt, 1fr),
    column-gutter: 8pt,
    align: (center + horizon, left + horizon),
    box(
      width: 22pt, height: 22pt, radius: 11pt, fill: azul,
      align(center + horizon)[#text(fill: white, weight: "bold", size: 10pt)[#num]],
    ),
    [#text(weight: "bold", size: 11.5pt, fill: azul)[#titulo]],
  )
  #v(4pt)
  #cuerpo
  #if ruta != none { captura(ruta, ancho: ancho) }
]

// ── Cifra destacada de la portada ──
#let cifra(valor, etiqueta) = block(
  fill: azulSuave, stroke: 0.8pt + borde, radius: 5pt,
  inset: (x: 8pt, y: 12pt), width: 100%,
)[
  #set par(justify: false, leading: 0.5em)
  #align(center)[
    #text(size: 19pt, weight: "bold", fill: azul)[#valor]
    #linebreak()
    #text(size: 8.5pt, fill: gris)[#etiqueta]
  ]
]

// ─────────────────────────── PORTADA ───────────────────────────

#v(3cm)

#align(center)[
  #block[
    #set text(size: 12pt, fill: gris, tracking: 2pt)
    RESUMEN DEL PROYECTO
  ]
  #v(10pt)
  #block[
    #set text(size: 30pt, fill: azul, weight: "bold")
    Así se verá la web
    #linebreak()
    de Inspira Estudio Dental
  ]
  #v(14pt)
  #line(length: 35%, stroke: 1.5pt + azul)
  #v(14pt)
  #block(width: 78%)[
    #set text(size: 11.5pt, fill: gris)
    #set par(justify: false)
    Un recorrido visual, página por página, de todo lo que incluye el sitio
  ]
]

#v(1.6cm)

#grid(
  columns: (1fr, 1fr, 1fr),
  column-gutter: 10pt,
  cifra[25][páginas en total],
  cifra[\$27,500][pesos mexicanos],
  cifra[15][semanas de trabajo],
)



// ─────────────────────────── CONTENIDO ───────────────────────────

= De un vistazo

== Cuántas páginas incluye el sitio

El sitio está formado por *25 páginas*. Algunas se repiten con contenido distinto: cada tratamiento
y cada especialista tienen su propia página, y por eso el número crece.

#tabla(
  (1fr, auto),
  [Grupo de páginas], [Cantidad],
  [Páginas del menú principal (Inicio, Tratamientos, Equipo, Casos, Nosotros, Preguntas frecuentes y Contacto)], [7],
  [Cuestionario de orientación], [1],
  [Perfil de cada especialista de la clínica], [3],
  [Ficha de cada tratamiento que ofrece la clínica], [12],
  [Términos y condiciones], [1],
  [Aviso de privacidad], [1],
  [*Total*], [*25*],
)

#nota[
  Si en el futuro la clínica suma un tratamiento nuevo o se incorpora un especialista, se agregan
  páginas al mismo ritmo: *una página por tratamiento y una página por especialista*.
]

== Cuánto cuesta

#block(
  fill: azul, inset: 14pt, radius: 5pt, width: 100%, above: 12pt, below: 12pt,
)[
  #set text(fill: white)
  #set par(justify: false)
  #text(size: 22pt, weight: "bold")[\$27,500 MXN]
  #linebreak()
  #v(2pt)
  #text(size: 10pt)[Precio total del diseño, la programación y la publicación de las 25 páginas.]
]

*No está incluido en ese precio:*

- *El dominio*, que es la dirección de internet propia de la clínica (por ejemplo,
  inspiraestudiodental.com). Se paga una vez al año.
- *El hosting*, que es el servicio donde vive el sitio para que esté disponible las 24 horas.
  También se paga por año.

Ambos se contratan a nombre de Inspira y se pagan directamente al proveedor, así que la clínica
conserva la propiedad de su dominio. El detalle de esos costos está en la cotización.

== Lo que está en todas las páginas

#seccion([A], [Menú superior], [
  Aparece en la parte alta de todas las páginas. Permite moverse por el sitio desde cualquier punto
  e incluye un botón de *Agendar cita* que abre WhatsApp directamente.
], ruta: "img/header.jpg")

#seccion([B], [Pie de página], [
  Cierra todas las páginas con los datos de contacto, la ubicación, los enlaces a redes sociales y
  los accesos a las páginas legales.
], ruta: "img/footer.jpg")

= Página 1 · Inicio

Es la puerta de entrada del sitio: resume quién es Inspira, qué hace y cómo agendar. Se compone de
nueve bloques.

#seccion([1], [Bienvenida], [
  Presenta la clínica con dos botones: uno abre *WhatsApp* para agendar y el otro lleva a la página
  de tratamientos.
], ruta: "img/inicio-1.png")

#seccion([2], [Tratamientos destacados], [
  Muestra los tratamientos más importantes de la clínica. Cada uno enlaza a su propia página, y un
  botón final lleva al listado completo.
], ruta: "img/inicio-2.png")

#seccion([3], [Invitación al cuestionario], [
  Una franja que aparece también en otras páginas. Ofrece dos caminos: hacer el cuestionario para
  descubrir qué tratamiento se necesita, o escribir por WhatsApp para agendar de una vez.
], ruta: "img/inicio-2-2.png")

#seccion([4], [Valores de la clínica], [
  Resume en pocas palabras la forma de trabajar de Inspira.
], ruta: "img/inicio-3.png")

#seccion([5], [Equipo], [
  Una tarjeta por cada doctor o doctora, con su nombre, especialidad y cédula profesional. Al hacer
  clic, el visitante entra al perfil completo del especialista.
], ruta: "img/inicio-4.png")

#seccion([6], [Casos reales], [
  Dos casos con su *antes y después*, más un botón para ver la galería completa de casos.
], ruta: "img/inicio-5.png")

#seccion([7], [Galería de la clínica], [
  Fotografías del consultorio y las instalaciones.
], ruta: "img/inicio-6.png")

#seccion([8], [Reseñas de Google Maps], [
  Muestra reseñas reales de pacientes, con un botón para dejar una reseña y otro para leerlas todas
  en Google Maps.
], ruta: "img/inicio-7.png")

#seccion([9], [Contacto y ubicación], [
  Cierra la página de inicio con el mapa, la dirección y las formas de contacto.
], ruta: "img/inicio-8.jpg")

= Página 2 · Tratamientos

Reúne en un solo lugar todo lo que ofrece la clínica, para que el visitante compare y elija.

#seccion([1], [Portada de la sección], [
  Encabezado que da entrada a la página.
], ruta: "img/tratamiento-1.jpg")

#seccion([2], [Listado completo de tratamientos], [
  Todos los tratamientos de la clínica, cada uno con enlace a su ficha. Incluye de nuevo la
  invitación al cuestionario.
], ruta: "img/tratamiento-2.jpg", ancho: 72%)

#seccion([3], [Vídeos de Instagram], [
  Una selección de publicaciones de Instagram integradas dentro del sitio, con un enlace directo al
  perfil de la clínica.
], ruta: "img/tratamiento-3.jpg", ancho: 82%)

= Página 3 · Ficha de cada tratamiento

#nota[
  Se hace *una página por cada tratamiento*. Si la clínica ofrece 12 tratamientos, se construyen 12
  páginas con esta misma estructura y contenido propio de cada uno.
]

Cada ficha explica el tratamiento de principio a fin: qué es, para quién es, cómo se realiza,
resultados reales y cómo agendar. Así se ve una ficha completa, de arriba hacia abajo:

#captura("img/hero-tratamiento-1.jpg")
#captura("img/hero-tratamiento-2.jpg")
#captura("img/hero-tratamiento-3.jpg")
#captura("img/hero-tratamiento-4.jpg")
#captura("img/hero-tratamiento-5.jpg")
#captura("img/hero-tratamiento-6.jpg")
#captura("img/hero-tratamiento-7.jpg")
#captura("img/hero-tratamiento-8.jpg")

= Página 4 · Cuestionario

Una herramienta de orientación para quien no sabe qué tratamiento necesita. Hace unas pocas
preguntas guía y, al terminar, sugiere el tratamiento más adecuado con un acceso directo para
agendar.

#seccion([1], [Preguntas guía], [
  El visitante avanza respondiendo preguntas sencillas sobre lo que le sucede.
], ruta: "img/cuestionario-1.jpg")

#seccion([2], [Resultado], [
  Al final se muestra la recomendación, con enlace a la ficha del tratamiento y a WhatsApp.
], ruta: "img/cuestionario-2.jpg")

= Página 5 · Equipo

Presenta a las personas que atienden en Inspira.

#seccion([1], [Portada de la sección], [
  Encabezado que da entrada a la página.
], ruta: "img/equipo-1.jpg")

#seccion([2], [Tarjetas de cada especialista], [
  Las mismas tarjetas que aparecen en la página de inicio: nombre, especialidad y cédula
  profesional, con acceso al perfil completo.
], ruta: "img/equipo-2.jpg")

= Página 6 · Perfil de cada especialista

#nota[
  Se hace *una página por cada integrante del equipo*. Con tres especialistas, son tres páginas de
  perfil.
]

Cada perfil amplía la información de la tarjeta: formación, trayectoria, tratamientos que realiza y
contacto para agendar con esa persona.

#captura("img/perfil-1.jpg")
#captura("img/perfil-2.jpg")

= Página 7 · Preguntas frecuentes

Responde las dudas que más se repiten antes de una cita —costos, duración, cuidados, formas de
pago— para que el paciente llegue informado y la clínica dedique menos tiempo a responder lo mismo
por mensaje.

#captura("img/faq-1.jpg")
#captura("img/faq-2.jpg")
#captura("img/faq-3.jpg")
#captura("img/faq-4.jpg")
#captura("img/faq-5.jpg")

= Página 8 · Contacto

Reúne todas las formas de comunicarse con la clínica: WhatsApp, teléfono, correo, horarios,
ubicación en el mapa y redes sociales.

#captura("img/contacto-1.jpg")
#captura("img/contacto-2.jpg")
#captura("img/contacto-3.jpg")
#captura("img/contacto-4.jpg")

= Siguientes pasos

#nota[
  Este resumen refleja el alcance acordado: *25 páginas por \$27,500 MXN*, sin incluir dominio ni
  hosting.
]

Para avanzar hacen falta tres cosas de parte de la clínica:

+ *Confirmar el alcance* de estas 25 páginas y la lista definitiva de tratamientos y especialistas.
+ *Reunir los contenidos*: textos de cada tratamiento, fotografías de la clínica, datos y fotos de
  cada especialista, casos de antes y después, y el texto del aviso de privacidad.
+ *Contratar el dominio y el hosting* antes de la fase de publicación, para no retrasar la salida
  del sitio.

Cualquier duda sobre un punto específico está desarrollada en la propuesta y en la cotización.
