// Tratamientos tomados de la propuesta en Figma (listado, detalle de ortodoncia y
// detalle de diseño de sonrisa). Los demás aún no tienen contenido de detalle: su
// página muestra el resumen y el cierre a WhatsApp hasta que la clínica lo entregue.
import type { Reel, Tratamiento } from '../types';

const COMO_SABER_QUE_NECESITO =
  'En la valoración inicial revisamos tu caso y te entregamos un plan por escrito, con tiempos y costos.';

export const tratamientos: Tratamiento[] = [
  {
    slug: 'diseno-de-sonrisa',
    nombre: 'Diseño de sonrisa',
    resumen:
      'Tratamiento integral: varias fases de rehabilitación que terminan en ortodoncia. Te acompañamos en todo el proceso.',
    icono: 'rehabilitacion-oral',
    prioritario: true,
    destacado: true,
    orden: 1,
    detalle: {
      etiquetaRuta: 'Tratamiento integral',
      nombreEnFrase: 'diseño de sonrisa',
      descripcion:
        'Un plan completo para transformar tu sonrisa: pasamos por las fases de rehabilitación que tu boca necesite y terminamos en ortodoncia, para que el resultado se vea bien y funcione bien.',
      datos: [
        { etiqueta: 'Duración', valor: '1 a 2 años según el plan' },
        { etiqueta: 'Fases', valor: '5, encadenadas' },
        { etiqueta: 'Valoración', valor: 'Sin costo' },
      ],
      consiste: [
        'El diseño de sonrisa no es un procedimiento suelto: es un tratamiento integral que ordena en fases todo lo que tu boca necesita. Primero la salud, después la función, luego la estética y, al final, la ortodoncia que fija el resultado. Por eso es el tratamiento en el que más tiempo nos acompañas.',
      ],
      paraTi: [
        'Quieres cambiar tu sonrisa completa, no un solo diente',
        'Tienes piezas dañadas, desgastadas o ausentes',
        'Te han hecho tratamientos sueltos y no quedaste conforme',
        'Buscas un plan con fases, tiempos y costos definidos desde el inicio',
      ],
      integral: true,
      pasos: [
        {
          titulo: 'Valoración y plan',
          descripcion:
            'Estudio completo: radiografías, fotografías y escaneo. Diseñamos cómo va a quedar tu sonrisa antes de empezar y te entregamos el plan por escrito, con fases, tiempos y costos.',
        },
        {
          titulo: 'Salud bucal primero',
          descripcion:
            'Antes de la estética resolvemos lo que haga falta: limpieza profunda, encías, caries, endodoncias o extracciones. Sin una boca sana el diseño no se sostiene.',
        },
        {
          titulo: 'Rehabilitación',
          descripcion:
            'Devolvemos función y estructura a las piezas que lo necesiten: resinas, incrustaciones, coronas o implantes.',
          tratamiento: 'rehabilitacion-oral',
        },
        {
          titulo: 'Estética',
          descripcion:
            'Blanqueamiento y carillas para igualar color y forma, siguiendo el diseño que aprobaste en la primera fase.',
          tratamiento: 'blanqueamiento-dental',
        },
        {
          titulo: 'Ortodoncia',
          descripcion:
            'La fase final: alineamos los dientes y la mordida para que el resultado dure. Al terminar entras a retención y seguimiento.',
          tratamiento: 'ortodoncia',
        },
      ],
      videoDescripcion:
        'Un vídeo producido por la clínica donde el especialista explica en qué consiste cada fase y por qué van en ese orden.',
      cuidados: [
        {
          titulo: 'Es un camino por fases',
          descripcion:
            'El resultado se construye etapa por etapa. Saltarse citas no retrasa una fase: retrasa todo el plan.',
          icono: 'prevencion-dental',
        },
        {
          titulo: 'Higiene diaria sin excepciones',
          descripcion:
            'Cada fase depende de que la boca esté sana. Cepillado después de cada comida y limpieza entre los dientes.',
          icono: 'manejo-dolor',
        },
        {
          titulo: 'Retención al terminar',
          descripcion:
            'Al cerrar la ortodoncia usarás retenedores. Es lo que conserva el diseño con el paso del tiempo.',
          icono: 'valoracion-diagnostico',
        },
      ],
      reelsDescripcion: 'Reels de nuestro Instagram sobre cómo se planea y se cuida un diseño de sonrisa.',
      preguntas: [
        {
          pregunta: '¿Cuánto dura un diseño de sonrisa completo?',
          respuesta:
            'Depende de cuántas fases necesite tu caso. En promedio, entre 12 y 24 meses contando la ortodoncia final. En la valoración te damos el rango con el plan por escrito.',
        },
        // Respuestas provisionales: la propuesta sólo traía la pregunta. Validar con la clínica.
        {
          pregunta: '¿Puedo hacer sólo algunas fases?',
          respuesta:
            'Sí. En la valoración vemos qué fases necesita tu caso; si sólo requieres algunas, el plan se ajusta a eso.',
        },
        {
          pregunta: '¿Por qué la ortodoncia va al final y no al principio?',
          respuesta:
            'Porque fija el resultado: primero se dejan sanas y completas las piezas, y después se alinean para que la mordida y la estética se mantengan.',
        },
      ],
    },
  },
  {
    slug: 'ortodoncia',
    nombre: 'Ortodoncia',
    resumen: 'Brackets y alineadores para corregir la posición de los dientes y la mordida.',
    icono: 'ortodoncia',
    prioritario: true,
    destacado: true,
    orden: 2,
    detalle: {
      nombreEnFrase: 'ortodoncia',
      descripcion:
        'Alineamos tus dientes y corregimos la mordida con brackets o alineadores transparentes, según lo que tu caso necesite.',
      datos: [
        { etiqueta: 'Duración', valor: '12 a 24 meses' },
        { etiqueta: 'Sesiones', valor: 'Cada 4 semanas' },
        { etiqueta: 'Valoración', valor: 'Sin costo' },
      ],
      consiste: [
        'La ortodoncia corrige la posición de los dientes y la forma en que muerdes. Con una fuerza suave y constante, los dientes se van desplazando hasta llegar a la posición correcta.',
        'No es sólo estética: una mordida bien alineada reparte mejor la fuerza al masticar, facilita la limpieza y previene desgastes y dolores de mandíbula a largo plazo.',
      ],
      paraTi: [
        'Tus dientes están apiñados o separados',
        'Sientes que muerdes de forma despareja',
        'Te cuesta limpiar bien entre los dientes',
        'Quieres mejorar la estética de tu sonrisa',
      ],
      integral: false,
      pasos: [
        {
          titulo: 'Valoración',
          descripcion: 'Revisamos tu boca, tomamos radiografías y definimos si necesitas brackets o alineadores.',
        },
        {
          titulo: 'Plan de tratamiento',
          descripcion: 'Te explicamos el plan, cuánto dura, cuánto cuesta y qué resultado esperar. Sin sorpresas.',
        },
        {
          titulo: 'Colocación',
          descripcion: 'Colocamos el aparato y te enseñamos cómo cuidarlo y limpiarlo en casa.',
        },
        {
          titulo: 'Seguimiento',
          descripcion: 'Citas cada cuatro semanas para ajustar y revisar el avance hasta terminar.',
        },
      ],
      videoDescripcion:
        'Un vídeo producido por la clínica donde el especialista explica paso a paso cómo es el tratamiento. Se reproduce aquí mismo, sin salir del sitio.',
      cuidados: [
        {
          titulo: 'Higiene reforzada',
          descripcion:
            'Cepillado después de cada comida y uso de cepillo interdental. Con brackets la placa se acumula más rápido.',
          icono: 'prevencion-dental',
        },
        {
          titulo: 'Molestias los primeros días',
          descripcion: 'Es normal sentir presión al inicio y después de cada ajuste. Cede en dos o tres días.',
          icono: 'manejo-dolor',
        },
        {
          titulo: 'Asistir a cada cita',
          descripcion: 'Saltarse los ajustes alarga el tratamiento. La constancia es lo que define el resultado.',
          icono: 'valoracion-diagnostico',
        },
      ],
      reelsDescripcion: 'Reels de nuestro Instagram con los cuidados de la ortodoncia en el día a día.',
      preguntas: [
        {
          pregunta: '¿Cuánto dura un tratamiento de ortodoncia?',
          respuesta:
            'Depende de cada caso. En promedio, entre 12 y 24 meses. En la valoración inicial te damos un rango estimado según tu diagnóstico.',
        },
        {
          pregunta: '¿Duele ponerse brackets?',
          respuesta:
            'La colocación no duele. Los primeros días sientes presión y molestia al masticar, que cede en dos o tres días.',
        },
        {
          pregunta: '¿Puedo comer normal con brackets?',
          respuesta: 'Casi todo, evitando lo muy duro y lo pegajoso: hielo, nueces, caramelos y chicles.',
        },
      ],
    },
  },
  {
    slug: 'correccion-de-mordidas',
    nombre: 'Corrección de mordidas',
    resumen: 'Diagnóstico y corrección de la forma en que cierran tus dientes.',
    icono: 'correccion-mordidas',
    prioritario: false,
    destacado: false,
    orden: 3,
  },
  {
    slug: 'rehabilitacion-oral',
    nombre: 'Rehabilitación oral',
    resumen: 'Devolvemos función y estética a la boca de forma integral.',
    icono: 'rehabilitacion-oral',
    prioritario: false,
    destacado: false,
    orden: 4,
  },
  {
    slug: 'implantologia',
    nombre: 'Implantología',
    resumen: 'Reemplazo de piezas perdidas con implantes que devuelven función y estética.',
    icono: 'implantologia',
    prioritario: false,
    destacado: false,
    orden: 5,
  },
  {
    slug: 'prevencion-dental',
    nombre: 'Prevención dental',
    resumen: 'Limpiezas y revisiones periódicas para evitar tratamientos mayores.',
    icono: 'prevencion-dental',
    prioritario: false,
    destacado: false,
    orden: 6,
  },
  {
    slug: 'odontopediatria',
    nombre: 'Odontopediatría',
    resumen: 'Atención dental para los más pequeños, en un ambiente tranquilo y amable.',
    icono: 'odontopediatria',
    prioritario: false,
    destacado: false,
    orden: 7,
  },
  {
    slug: 'cirugia-de-terceros-molares',
    nombre: 'Cirugía de terceros molares',
    resumen: 'Extracción de muelas del juicio con técnica segura.',
    icono: 'cirugia-terceros-molares',
    prioritario: false,
    destacado: false,
    orden: 8,
  },
  {
    slug: 'enfermedad-periodontal',
    nombre: 'Enfermedad periodontal',
    resumen: 'Tratamiento de encías inflamadas y enfermedad periodontal.',
    icono: 'enfermedad-periodontal',
    prioritario: false,
    destacado: false,
    orden: 9,
  },
  {
    slug: 'manejo-del-dolor',
    nombre: 'Manejo del dolor',
    resumen: 'Atención del dolor de origen dental de forma prioritaria.',
    icono: 'manejo-dolor',
    prioritario: false,
    destacado: false,
    orden: 10,
  },
  {
    slug: 'endodoncia',
    nombre: 'Endodoncia',
    resumen: 'Tratamiento de conductos para conservar la pieza dental y eliminar el dolor.',
    icono: 'endodoncia',
    prioritario: false,
    destacado: true,
    orden: 11,
  },
  {
    slug: 'blanqueamiento-dental',
    nombre: 'Blanqueamiento dental',
    resumen: 'Aclara el tono de tus dientes de forma segura y supervisada por especialistas.',
    icono: 'blanqueamiento-dental',
    prioritario: false,
    destacado: false,
    orden: 12,
  },
  {
    slug: 'valoracion-y-diagnostico',
    nombre: 'Valoración y diagnóstico',
    resumen: 'Primera consulta y plan de tratamiento personalizado.',
    icono: 'valoracion-diagnostico',
    prioritario: false,
    destacado: false,
    orden: 13,
  },
];

// Sin URL todavía: la tarjeta se muestra sin reproductor hasta que se enlace el reel.
export const reels: Reel[] = [
  { tema: 'Cómo cuidar tus brackets', tratamiento: 'ortodoncia' },
  { tema: 'Mantén tu blanqueamiento por más tiempo', tratamiento: 'blanqueamiento-dental' },
  { tema: 'La técnica correcta de cepillado', tratamiento: 'prevencion-dental' },
  { tema: 'Cuidados después de un implante', tratamiento: 'implantologia' },
  { tema: 'Qué comer con brackets nuevos', tratamiento: 'ortodoncia' },
  { tema: 'Limpieza con cepillo interdental', tratamiento: 'ortodoncia' },
  { tema: 'Cómo se planea un diseño de sonrisa', tratamiento: 'diseno-de-sonrisa' },
  { tema: 'Qué son las carillas y cuándo se usan', tratamiento: 'diseno-de-sonrisa' },
  { tema: 'Por qué la ortodoncia va al final', tratamiento: 'diseno-de-sonrisa' },
];

export const preguntasTratamientos = [
  {
    pregunta: '¿Cómo sé cuál es el tratamiento que necesito?',
    respuesta: `${COMO_SABER_QUE_NECESITO} Si quieres una idea antes de venir, responde el cuestionario de orientación y te decimos qué podría ayudarte.`,
  },
  // Respuestas provisionales: la propuesta sólo traía la pregunta. Validar con la clínica.
  {
    pregunta: '¿Puedo llevar dos tratamientos al mismo tiempo?',
    respuesta:
      'En muchos casos sí. Lo definimos en la valoración, según tu diagnóstico, y te lo dejamos ordenado en el plan.',
  },
  {
    pregunta: '¿Qué cuidados necesito después de un tratamiento?',
    respuesta:
      'Depende del tratamiento. Al terminar cada uno te explicamos los cuidados en casa y, en su página, encontrarás la sección "Qué cuidados requiere".',
  },
];
