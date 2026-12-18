// Tratamientos tomados de la propuesta en Figma (listado, detalle de ortodoncia y
// detalle de diseño de sonrisa). Los demás aún no tienen contenido de detalle: su
// página muestra el resumen y el cierre a WhatsApp hasta que la clínica lo entregue.
import { secciones } from '../../version';
import type { Reel, Tratamiento } from '../types';

const COMO_SABER_QUE_NECESITO =
  'En la valoración inicial revisamos tu caso y te entregamos un plan por escrito, con tiempos y costos.';

export const tratamientos: Tratamiento[] = [
  {
    slug: 'diseno-de-sonrisa',
    nombre: 'Diseño de sonrisa digital',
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
    resumen: 'Brackets, alineadores invisibles y ortopedia infantil para corregir la posición de los dientes y la mordida.',
    icono: 'ortodoncia',
    prioritario: true,
    destacado: true,
    orden: 2,
    detalle: {
      nombreEnFrase: 'ortodoncia',
      // Cada oración va en su propia línea (el hero respeta los saltos de línea).
      descripcion: [
        'La ortodoncia corrige la posición de tus dientes y tu mordida.',
        'Se realiza mediante brackets o alineadores transparentes.',
        'Mejora la masticación, la salud bucal y la estética facial.',
        'El objetivo es lograr una sonrisa saludable, funcional y armónica.',
      ].join('\n'),
      datos: [
        { etiqueta: 'Duración', valor: '12 a 24 meses' },
        { etiqueta: 'Sesiones', valor: 'Cada 2 a 4 semanas' },
      ],
      consiste: [
        'La ortodoncia corrige la posición de los dientes y la forma en que muerdes. Con una fuerza suave y constante, los dientes se van desplazando hasta llegar a la posición correcta.',
        'No es sólo estética: una mordida bien alineada reparte mejor la fuerza al masticar, facilita la limpieza y previene desgastes y dolores de mandíbula a largo plazo.',
        'Atendemos a niños y adultos: desde la ortopedia maxilar infantil, que guía el crecimiento de los maxilares, hasta la ortodoncia que prepara y acompaña una cirugía ortognática. También tratamos el dolor articular de la mandíbula (ATM) con guardas oclusales, contamos con terapia láser y fotobiomodulación, y damos segundas opiniones y retratamientos si ya tuviste ortodoncia antes.',
      ],
      paraTi: [
        'Tus dientes están apiñados o separados',
        'Sientes que muerdes de forma despareja',
        'Te cuesta limpiar bien entre los dientes',
        'Quieres mejorar la estética de tu sonrisa',
        'Sientes dolor o chasquidos en la mandíbula',
        'Tu hijo o hija necesita guiar el crecimiento de sus maxilares',
        'Ya usaste ortodoncia y tus dientes se movieron, o quieres una segunda opinión',
      ],
      // Lo que abarca la ortodoncia en la clínica, según la Dra. Abi Moreno.
      servicios: [
        'Brackets metálicos y estéticos',
        'Alineadores invisibles',
        'Valoración y diagnóstico dental',
        'Ortodoncia para cirugía ortognática',
        'Ortopedia maxilar infantil',
        'Ortodoncia infantil y para adultos',
        'Guardas oclusales',
        'Tratamiento de dolor articular (ATM)',
        'Terapia láser y fotobiomodulación',
        'Segunda opinión y retratamientos',
      ],
      integral: false,
      pasos: [
        {
          titulo: 'Valoración y diagnóstico',
          descripcion:
            'Revisamos tu boca, tu mordida y tu mandíbula, tomamos radiografías y definimos el tratamiento: brackets, alineadores u ortopedia.',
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
          descripcion: 'Citas cada 2 a 4 semanas, según tu avance, para ajustar y revisar tu tratamiento hasta terminar.',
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
          pregunta: '¿Tengo que usar brackets toda mi vida?',
          respuesta:
            'No. Los brackets se utilizan durante el tiempo necesario para corregir tu sonrisa. Al finalizar, deberás utilizar retenedores para mantener los resultados.',
        },
        {
          pregunta: '¿Puedo realizarme un tratamiento de ortodoncia después de los 30 o 40 años?',
          respuesta:
            '¡Por supuesto! La ortodoncia puede realizarse a cualquier edad, siempre que las condiciones de salud dental y periodontal sean adecuadas.',
        },
        {
          pregunta: '¿Los alineadores pueden corregir dientes encimados?',
          respuesta:
            'Sí. Los alineadores transparentes pueden corregir diferentes grados de apiñamiento, dependiendo de cada diagnóstico.',
        },
        {
          pregunta: '¿Puedo cerrar los espacios entre mis dientes?',
          respuesta:
            'Sí. Tanto los brackets como los alineadores pueden ayudar a cerrar espacios y mejorar la armonía de tu sonrisa.',
        },
        {
          pregunta: '¿Necesito extraerme dientes para realizar ortodoncia?',
          respuesta:
            'No siempre. Las extracciones dependen del espacio disponible, la posición dental y las características de tu rostro y mordida.',
        },
        {
          pregunta: '¿Puedo realizarme un blanqueamiento durante la ortodoncia?',
          respuesta:
            'Depende del sistema utilizado. Generalmente recomendamos realizar el blanqueamiento al finalizar el tratamiento con brackets para conseguir resultados uniformes.',
        },
        {
          pregunta: '¿Qué pasa si ya tuve brackets y mis dientes volvieron a moverse?',
          respuesta:
            'Es posible corregir nuevamente su posición mediante un tratamiento de ortodoncia. Los alineadores pueden ser una alternativa en determinados casos.',
        },
        {
          pregunta: '¿Puedo realizar ortodoncia si tengo coronas o implantes?',
          respuesta:
            'En muchos casos sí. Es necesario evaluar las restauraciones existentes y planificar cuidadosamente los movimientos dentales.',
        },
        {
          pregunta: '¿La ortodoncia puede cambiar mi perfil facial?',
          respuesta:
            'Algunos movimientos dentales pueden modificar el perfil facial. Por eso, realizamos una valoración integral para buscar armonía entre dientes, labios y rostro.',
        },
        {
          pregunta: '¿Cómo sé si necesito ortodoncia?',
          respuesta:
            'Si tienes dientes encimados, espacios, problemas de mordida o dificultades para masticar, es recomendable acudir con un especialista para una valoración.',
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
    nombre: 'Endodoncia microscópica',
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

// Reels de Instagram. `educativo`: "Conoce sobre los tratamientos" (apartado Tratamientos);
// `cuidados`: consejos en el detalle de cada tratamiento. Los de ortodoncia son los de la
// clínica; los demás, sin URL todavía, se ven con el relleno del diseño (sólo versión completa).
export const reels: Reel[] = [
  // "Conoce sobre los tratamientos" (apartado Tratamientos). Los de tratamientos anunciados
  // como "Próximamente" también se muestran ahí (ver getReels).
  {
    tema: 'No dejes que una molestia dental escale',
    tratamiento: 'endodoncia',
    tipo: 'educativo',
    url: 'https://www.instagram.com/reel/DeZ2fEopj2f/',
  },
  {
    tema: 'Diseño digital de sonrisa: visualiza tu nueva sonrisa',
    tratamiento: 'diseno-de-sonrisa',
    tipo: 'educativo',
    url: 'https://www.instagram.com/reel/DdrorL_vWB8/',
  },
  {
    tema: 'Alineadores invisibles: sonríe sin brackets',
    tratamiento: 'ortodoncia',
    tipo: 'educativo',
    url: 'https://www.instagram.com/reel/Dc31_HYv3Db/',
  },
  // "Consejos para este tratamiento" (detalle de Ortodoncia).
  {
    tema: 'Usa tus retenedores con constancia',
    tratamiento: 'ortodoncia',
    tipo: 'cuidados',
    url: 'https://www.instagram.com/reels/Dee5CHStOSI/',
  },
  {
    tema: 'Cómo limpiar tus brackets',
    tratamiento: 'ortodoncia',
    tipo: 'cuidados',
    url: 'https://www.instagram.com/reels/DbENGQKpQhQ/',
  },
  {
    tema: '5 tips para cuidar tus alineadores',
    tratamiento: 'ortodoncia',
    tipo: 'cuidados',
    url: 'https://www.instagram.com/reels/DbKHk55Bra3/',
  },
  {
    tema: '¿Brackets o alineadores?',
    tratamiento: 'ortodoncia',
    tipo: 'cuidados',
    url: 'https://www.instagram.com/reel/DbWOWmVh7cr/',
  },
  {
    tema: 'Tu primera semana con alineadores',
    tratamiento: 'ortodoncia',
    tipo: 'cuidados',
    url: 'https://www.instagram.com/reel/DbcJJd0Bd9q/',
  },
  { tema: 'Mantén tu blanqueamiento por más tiempo', tratamiento: 'blanqueamiento-dental', tipo: 'cuidados' },
  { tema: 'La técnica correcta de cepillado', tratamiento: 'prevencion-dental', tipo: 'cuidados' },
  { tema: 'Cuidados después de un implante', tratamiento: 'implantologia', tipo: 'cuidados' },
];

export const preguntasTratamientos = [
  {
    pregunta: '¿Cómo sé cuál es el tratamiento que necesito?',
    // Sin cuestionario publicado (activación) no se menciona.
    respuesta: secciones.cuestionario
      ? `${COMO_SABER_QUE_NECESITO} Si quieres una idea antes de venir, responde el cuestionario de orientación y te decimos qué podría ayudarte.`
      : COMO_SABER_QUE_NECESITO,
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
