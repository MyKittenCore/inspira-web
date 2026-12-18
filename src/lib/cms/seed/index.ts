// Contenido inicial tomado de la propuesta aprobada en Figma. Sirve para construir el
// sitio mientras el panel no está conectado; al conectar Strapi, las colecciones
// marcadas como [panel] en ../types se leen de allá y estas quedan como respaldo.
import type {
  Caso,
  CategoriaCaso,
  Cifra,
  Instalacion,
  Odontologo,
  PasoPrimeraVisita,
  PreguntaFrecuente,
  ReelPresentacion,
  Resena,
  Valor,
} from '../types';
import { preguntasTratamientos } from './tratamientos';
import retratoAbi from '@/assets/img/equipo/dra-abigail-moreno.jpg';
import retratoAzul from '@/assets/img/equipo/dra-azul-gomez.jpg';
import retratoJose from '@/assets/img/equipo/dr-jose-lopez.jpg';
import perfilAbi from '@/assets/img/equipo/dra-abigail-moreno-perfil.jpg';
import perfilAzul from '@/assets/img/equipo/dra-azul-gomez-perfil.jpg';
import perfilJose from '@/assets/img/equipo/dr-jose-lopez-perfil.jpg';
import portadaTour from '@/assets/img/tour-poster.jpg';

export { reels, tratamientos } from './tratamientos';

export const odontologos: Odontologo[] = [
  {
    slug: 'abi-moreno',
    nombre: 'Dra. Abi Moreno',
    foto: { src: retratoAbi, alt: 'Retrato de la Dra. Abi Moreno' },
    fotoPerfil: { src: perfilAbi, alt: 'Retrato de la Dra. Abi Moreno' },
    especialidad: 'Ortodoncia',
    cedula: '10413759',
    titulo: 'Cirujana Dentista especialista en ortodoncia',
    tratamientoCorto: 'la Dra. Moreno',
    cedulaEspecialidad: '13641854',
    universidad: 'Universidad Nacional Autónoma de México (UNAM)',
    experiencia: '9 años de experiencia',
    trayectoria: [
      'Egresada de la Universidad Nacional Autónoma de México, donde cursó su licenciatura y especialidad. Transforma sonrisas a través de la ortodoncia y la odontología digital, combinando precisión, tecnología y diseño personalizado para crear resultados armónicos y funcionales. Tiene certificaciones en el uso de ortodoncia invisible, como ortodoncia lingual y alineadores de memoria de forma Graphy y ClearCorrect.',
    ],
    trayectoriaEnLista: false,
    tratamientos: ['ortodoncia'],
    reel: { url: 'https://www.instagram.com/reel/DVZvdpcD0gp/', titulo: 'Conoce a la Dra. Abi Moreno' },
  },
  {
    slug: 'azul-gonzalez-gomez',
    nombre: 'Dra. Azul González Gómez',
    foto: { src: retratoAzul, alt: 'Retrato de la Dra. Azul González Gómez' },
    fotoPerfil: { src: perfilAzul, alt: 'Retrato de la Dra. Azul González Gómez' },
    especialidad: 'Endodoncia microscópica',
    cedula: '10440497',
    titulo: 'Cirujana Dentista especialista en endodoncia microscópica',
    tratamientoCorto: 'la Dra. González',
    cedulaEspecialidad: '15071891',
    universidad: 'Universidad Nacional Autónoma de México (UNAM)',
    experiencia: '10 años de experiencia',
    trayectoria: [
      'La Dra. Azul González Gómez es cirujana dentista egresada de la Facultad de Odontología de la UNAM y especialista en Endodoncia por la División de Estudios de Posgrado e Investigación, UNAM.',
      'Su práctica está enfocada en la conservación de los dientes naturales mediante una odontología precisa, conservadora y personalizada. Integra el uso de microscopio clínico y tecnología especializada en endodoncia, lo que permite trabajar con mayor magnificación, iluminación y detalle durante los procedimientos.',
      'Mantiene una actualización profesional constante mediante la participación en cursos, congresos y programas de educación continua aplicados a la práctica clínica.',
      'Su filosofía se basa en realizar un diagnóstico cuidadoso y ofrecer tratamientos individualizados, priorizando la preservación de la estructura dental.',
      'Precisión, tecnología y atención personalizada son los pilares de su práctica profesional.',
    ],
    trayectoriaEnLista: false,
    tratamientos: ['endodoncia'],
    reel: { url: 'https://www.instagram.com/reel/DVw4jgYjJ8j/', titulo: 'Conoce a la Dra. Azul González' },
  },
  {
    slug: 'jose-lopez',
    nombre: 'Dr. José López',
    foto: { src: retratoJose, alt: 'Retrato del Dr. José López' },
    fotoPerfil: { src: perfilJose, alt: 'Retrato del Dr. José López' },
    especialidad: 'Odontología Restauradora Avanzada',
    cedula: '10640339',
    titulo:
      'Cirujano Dentista especializado en Odontología Restauradora y práctica clínica en áreas de Implantología y rehabilitación oral',
    tratamientoCorto: 'el Dr. López',
    universidad: 'Universidad Nacional Autónoma de México (UNAM)',
    experiencia: '10 años de experiencia',
    trayectoria: [
      'Egresado de la Facultad de Odontología de la UNAM.',
      'Egresado de la especialidad de Odontología Restauradora Avanzada del DEPeI de la Facultad de Odontología de la UNAM.',
      'Ganador del segundo lugar en el concurso de casos clínicos “Review and Research” de MIS Implants de México en 2020.',
      'Miembro de International Team for Implantology desde 2021.',
      'Key Opinion Leader de Vamasa Ultradent.',
      'Conferencista nacional.',
      'Práctica clínica enfocada en las áreas de Implantología y rehabilitación oral.',
    ],
    trayectoriaEnLista: true,
    tratamientos: ['diseno-de-sonrisa', 'implantologia', 'rehabilitacion-oral'],
    reel: { url: 'https://www.instagram.com/reel/DVe1stmAdAA/', titulo: 'Conoce al Dr. José López' },
  },
];

export const filosofia = 'Yo te atiendo como me gustaría ser atendido.';

// Diseño de sonrisa y ortodoncia van primero: sus casos se destacan (US-03, EP-20).
export const categoriasCaso: CategoriaCaso[] = [
  { slug: 'diseno-de-sonrisa', nombre: 'Diseño de sonrisa', tratamiento: 'diseno-de-sonrisa' },
  { slug: 'ortodoncia', nombre: 'Ortodoncia', tratamiento: 'ortodoncia' },
  { slug: 'blanqueamiento', nombre: 'Blanqueamiento', tratamiento: 'blanqueamiento-dental' },
  { slug: 'implantes', nombre: 'Implantes', tratamiento: 'implantologia' },
  { slug: 'rehabilitacion', nombre: 'Rehabilitación', tratamiento: 'rehabilitacion-oral' },
  { slug: 'odontopediatria', nombre: 'Odontopediatría', tratamiento: 'odontopediatria' },
];

// Casos de muestra de la propuesta, sin fotografías: se reemplazan por los reales
// (con consentimiento por escrito, RN-02) desde el panel.
export const casos: Caso[] = [
  { id: 'ortodoncia-01', titulo: 'Ortodoncia · caso 01', categoria: 'ortodoncia' },
  { id: 'blanqueamiento-02', titulo: 'Blanqueamiento · caso 02', categoria: 'blanqueamiento' },
  { id: 'implantes-03', titulo: 'Implantes · caso 03', categoria: 'implantes' },
  { id: 'rehabilitacion-04', titulo: 'Rehabilitación oral · caso 04', categoria: 'rehabilitacion' },
];

export const preguntasFrecuentes: PreguntaFrecuente[] = [
  {
    seccion: 'inicio',
    orden: 1,
    pregunta: '¿Qué incluye la primera valoración?',
    respuesta:
      'Una revisión completa de tu boca, las radiografías que hagan falta y un plan de tratamiento con tiempos y costos por escrito.',
  },
  {
    seccion: 'inicio',
    orden: 2,
    pregunta: '¿Necesito llevar algo?',
    respuesta: 'No es necesario que traigas nada. Si tienes radiografías o estudios previos, tráelos.',
  },
  {
    seccion: 'inicio',
    orden: 3,
    pregunta: '¿Cuánto dura la primera cita?',
    respuesta: 'Entre cuarenta minutos y una hora, dependiendo de lo que encontremos en la revisión.',
  },
  ...preguntasTratamientos.map((p, i) => ({ ...p, seccion: 'tratamientos' as const, orden: i + 1 })),
  {
    seccion: 'contacto',
    orden: 1,
    pregunta: '¿Cuánto cuesta un tratamiento?',
    respuesta:
      'El costo depende del diagnóstico. Te damos el precio cerrado en la valoración, antes de empezar, para que no haya sorpresas.',
  },
  {
    seccion: 'contacto',
    orden: 2,
    pregunta: '¿Manejan pagos a plazos?',
    respuesta:
      'Sí. En tratamientos largos como la ortodoncia, el pago se puede dividir en mensualidades a lo largo del tratamiento.',
  },
  {
    seccion: 'contacto',
    orden: 3,
    pregunta: '¿Qué formas de pago aceptan?',
    respuesta: 'Efectivo, tarjeta de débito, tarjeta de crédito y transferencia bancaria. Si necesitas factura, pídela al momento de pagar.',
  },
  {
    seccion: 'casos',
    orden: 1,
    pregunta: '¿Las fotografías son de pacientes reales de la clínica?',
    respuesta:
      'Sí. Todos los casos son de pacientes atendidos en Inspira y se publican con su consentimiento informado y por escrito. Ninguna imagen permite identificar a la persona más allá de la zona tratada.',
  },
  // Respuestas provisionales: la propuesta sólo traía la pregunta. Validar con la clínica.
  {
    seccion: 'casos',
    orden: 2,
    pregunta: '¿Puedo pedir ver más casos parecidos al mío?',
    respuesta:
      'Sí. En tu valoración el especialista puede mostrarte otros casos similares al tuyo, siempre que el paciente haya autorizado compartirlos.',
  },
  {
    seccion: 'casos',
    orden: 3,
    pregunta: '¿Voy a obtener el mismo resultado que en las fotografías?',
    respuesta:
      'Cada boca es distinta, así que el resultado depende de tu diagnóstico. En la valoración te explicamos qué resultado es realista en tu caso y cómo lo alcanzaríamos.',
  },
  {
    seccion: 'equipo',
    orden: 1,
    pregunta: '¿Quién me va a atender?',
    respuesta:
      'Cada tratamiento lo lleva un especialista del área. En el perfil de cada odontólogo puedes ver su especialidad, su cédula profesional y su trayectoria antes de agendar.',
  },
  // Respuestas provisionales: la propuesta sólo traía la pregunta. Validar con la clínica.
  {
    seccion: 'equipo',
    orden: 2,
    pregunta: '¿Puedo elegir con qué odontólogo me atiendo?',
    respuesta:
      'Sí. Al escribirnos por WhatsApp dinos con quién te gustaría atenderte y te compartimos su disponibilidad. Desde cada perfil puedes agendar directamente con ese especialista.',
  },
  {
    seccion: 'equipo',
    orden: 3,
    pregunta: '¿Dónde consulto la cédula profesional de cada especialista?',
    respuesta:
      'En el perfil de cada odontólogo, junto a su especialidad. También puedes verificarla en el Registro Nacional de Profesionistas de la SEP.',
  },
];

// Reseñas reales copiadas de Google Maps, tal cual (RN-04). Se usan mientras no esté
// configurada GOOGLE_PLACES_API_KEY; con la clave, el sitio las lee de Google en cada build.
// El inicio y contacto muestran las tres primeras.
export const resenas: Resena[] = [
  {
    autor: 'Elsa Isordia',
    estrellas: 5,
    texto:
      'Altamente recomendado. El personal es increíble, muy amable. Llevo 2 años llevando diferentes tratamientos que necesitaba y cada uno de ellos con excelentes resultados.',
  },
  {
    autor: 'Rita Alonso',
    estrellas: 5,
    texto:
      'En lo personal como experiencia dental Dra. Abigail Moreno y su personal trabajan muy profesional y amables, cuál duda o inquietud prácticamente te dan la respuesta, me siento contenta por los buenos resultados obtenidos durante el proceso del tratamiento',
  },
  {
    autor: 'Elisa González Busto',
    estrellas: 5,
    texto:
      'El consultorio es excelente. La doctora Azul es la mejor para urgencias y tratamiento de dolor. El doctor Pepe es también increíble, su trabajo es eficiente además de amigable. Todo el trabajo está detallado en el récord de cada paciente; la comunicación de lo que se hace, así como del presupuesto es transparente y siempre claro. Los recomiendo ampliamente.',
  },
  {
    autor: 'Daniela Rosas',
    estrellas: 5,
    texto:
      'Muy buena atención, los médicos son muy amables y profesionales, te explican a detalle cuál es el problema y la solución. El espacio y el instrumental siempre muy limpio.',
  },
  {
    autor: 'Janet Becerril',
    estrellas: 5,
    texto:
      'Excelente atención! Tecnología al alcance! Super profesionales ! Super recomendado ! 🤩😷🩵🦷🦷🦷😷 Todos los doctores (as) super profesionales!…',
  },
];

export const cifras: Cifra[] = [
  { valor: '+10', etiqueta: 'años de experiencia', icono: 'odontopediatria' },
  { valor: '600', etiqueta: 'pacientes atendidos', icono: 'blanqueamiento-dental' },
];

export const pasosPrimeraVisita: PasoPrimeraVisita[] = [
  {
    titulo: 'Reserva y bienvenida',
    descripcion:
      'Desde recepción agendamos tu cita y te enviamos previamente dos cuestionarios para conocer tus datos, antecedentes y salud dental.',
    icono: 'odontopediatria',
  },
  {
    titulo: 'Valoración clínica integral',
    descripcion:
      'Una valoración completa con radiografías, fotografías y escaneo facial para analizar tu salud bucal y su relación con tu rostro.',
    icono: 'valoracion-diagnostico',
  },
  {
    titulo: 'Escaneo intraoral y diagnóstico',
    descripcion:
      'Escaneamos tu boca para analizar dientes y mordida. Con eso identificamos tus necesidades y te explicamos tu plan de tratamiento.',
    icono: 'rehabilitacion-oral',
  },
  {
    titulo: 'Educación para cuidar tu sonrisa',
    descripcion:
      'Evaluamos tu técnica de cepillado con tinción y te enseñamos cómo mejorarla, con la experiencia del cepillo eléctrico.',
    icono: 'prevencion-dental',
  },
  {
    titulo: 'Limpieza profunda',
    descripcion:
      'Eliminamos cálculo dental con ultrasonido y manchas con aeropulidor, para una limpieza profunda y una sonrisa más fresca.',
    icono: 'blanqueamiento-dental',
  },
  {
    titulo: 'Protección y remineralización',
    descripcion: 'Aplicamos un remineralizante para ayudar a fortalecer y proteger tus dientes.',
    icono: 'manejo-dolor',
  },
  {
    titulo: 'Tu plan y siguientes pasos',
    descripcion:
      'Te entregamos tu plan de tratamiento, presupuesto y formas de pago, más un pequeño detalle de la experiencia Inspira.',
    icono: 'isotipo',
  },
];

// Con `video` (MP4 en la carpeta de medios) el reel arranca solo al llegar a la sección.
export const reelPrimeraVisita: ReelPresentacion & { subtitulo: string } = {
  url: 'https://www.instagram.com/p/DZMJcDMgbOx/',
  titulo: 'Así es tu primera consulta',
  subtitulo: 'Vélo en un minuto · @inspira_estudiodental',
};

export const instalaciones: Instalacion[] = [
  {
    tipo: 'video',
    titulo: 'Recorrido por la clínica',
    subtitulo: 'Conoce nuestras instalaciones',
    video: 'tour-natural.mp4',
    media: { src: portadaTour, alt: 'Recepción de Inspira Estudio Dental' },
  },
  { tipo: 'foto', titulo: 'Microscopio clínico', subtitulo: 'Mayor magnificación y detalle', icono: 'endodoncia' },
  { tipo: 'foto', titulo: 'Escáner intraoral 3D', subtitulo: 'Analiza tus dientes y mordida', icono: 'rehabilitacion-oral' },
  { tipo: 'foto', titulo: 'Radiografías', subtitulo: 'Un diagnóstico más preciso', icono: 'valoracion-diagnostico' },
  { tipo: 'foto', titulo: 'Aeropulidor', subtitulo: 'Elimina manchas en tu limpieza', icono: 'blanqueamiento-dental' },
];

export const mision =
  'Transformar sonrisas y vidas a través de una atención dental humana, profesional y emocionalmente memorable.';

export const vision =
  'Convertirnos en una clínica dental referente por su experiencia, excelencia clínica y servicio humano.';

export const valores: Valor[] = [
  { nombre: 'Empatía', descripcion: 'Escuchamos antes de responder. Entendemos antes de juzgar.' },
  { nombre: 'Excelencia', descripcion: 'Cuidamos cada detalle. Lo ordinario no representa nuestra marca.' },
  { nombre: 'Calidez', descripcion: 'Queremos que cada paciente se sienta visto, escuchado y acompañado.' },
];
