// Modelo de contenido del sitio. Las colecciones marcadas con [panel] las edita la
// clínica desde Strapi (RNF-05); el resto es contenido fijo que vive en ./seed.

/** Los 12 iconos propios de la marca (Figma › Iconografía propia). */
export type IconoEspecialidad =
  | 'enfermedad-periodontal'
  | 'endodoncia'
  | 'implantologia'
  | 'valoracion-diagnostico'
  | 'ortodoncia'
  | 'odontopediatria'
  | 'rehabilitacion-oral'
  | 'manejo-dolor'
  | 'cirugia-terceros-molares'
  | 'blanqueamiento-dental'
  | 'prevencion-dental'
  | 'correccion-mordidas';

export interface Imagen {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

/** [panel] Colección `tratamientos`: listado (EP-03) y página de detalle (EP-15 a EP-17). */
export interface Tratamiento {
  slug: string;
  nombre: string;
  /** Texto corto de la tarjeta del listado. */
  resumen: string;
  icono: IconoEspecialidad;
  /** Diseño de sonrisa y ortodoncia van antes que el resto del listado (EP-03, EP-20). */
  prioritario: boolean;
  /** Se muestra en la sección de tratamientos del inicio. */
  destacado: boolean;
  orden: number;
  detalle?: DetalleTratamiento;
}

export interface DatoRapido {
  etiqueta: string;
  valor: string;
}

export interface Paso {
  titulo: string;
  descripcion: string;
  /** Tratamiento propio al que lleva este paso o fase, si existe (US-10). */
  tratamiento?: string;
}

export interface Cuidado {
  titulo: string;
  descripcion: string;
  icono: IconoEspecialidad;
}

export interface Pregunta {
  pregunta: string;
  respuesta: string;
}

export interface Video {
  /** Archivo en S3/CloudFront o enlace de YouTube. */
  src: string;
  poster?: string;
}

export interface DetalleTratamiento {
  /** Último tramo de la ruta; por defecto, el nombre del tratamiento. */
  etiquetaRuta?: string;
  /** Para el cierre "¿Te animas a empezar tu …?" — p. ej. "ortodoncia". */
  nombreEnFrase: string;
  descripcion: string;
  datos: DatoRapido[];
  consiste: string[];
  paraTi: string[];
  /** "Lo que incluye": servicios que abarca el tratamiento (p. ej. brackets, alineadores…). */
  servicios?: string[];
  /** Integral = el proceso se presenta como fases encadenadas (diseño de sonrisa, EP-20). */
  integral: boolean;
  pasos: Paso[];
  videoDescripcion?: string;
  video?: Video;
  cuidados: Cuidado[];
  reelsDescripcion?: string;
  preguntas: Pregunta[];
}

/** [panel] Colección `reels`: contenido educativo de Instagram (EP-14). */
export interface Reel {
  tema: string;
  /** slug del tratamiento al que pertenece. */
  tratamiento: string;
  /**
   * Dónde se muestra: 'educativo' (qué es, datos curiosos) va en "Conoce sobre los
   * tratamientos" del apartado Tratamientos; 'cuidados' (tips) va en el detalle del tratamiento.
   */
  tipo: TipoReel;
  url?: string;
}

export type TipoReel = 'educativo' | 'cuidados';

/** [panel] Colección `odontologos`: tarjeta del equipo (EP-06) y perfil individual (EP-10). */
export interface Odontologo {
  slug: string;
  nombre: string;
  /** Especialidad corta para la tarjeta. */
  especialidad: string;
  cedula: string;
  /** URL del panel o, en el contenido local, retrato importado de src/assets/img/equipo. */
  foto?: Imagen | ImagenLocal;
  /** Recorte cuadrado para la página de perfil; si falta, el perfil usa `foto`. */
  fotoPerfil?: Imagen | ImagenLocal;
  /** Descripción profesional del perfil, p. ej. "Cirujana Dentista especialista en ortodoncia". */
  titulo: string;
  /** Para el botón y el mensaje: "la Dra. Moreno", "el Dr. López". */
  tratamientoCorto: string;
  cedulaEspecialidad?: string;
  universidad?: string;
  experiencia?: string;
  /** Párrafos de trayectoria; si `trayectoriaEnLista`, se muestran como viñetas. */
  trayectoria: string[];
  trayectoriaEnLista: boolean;
  /** slugs de los tratamientos que realiza. */
  tratamientos: string[];
  /** Reel de presentación que acompaña su tarjeta (Figma › Card · Especialista con reel). */
  reel?: ReelPresentacion;
}

/**
 * Reel con su enlace de Instagram y, opcional, el mismo vídeo en MP4 propio. Con el MP4 el
 * reel se reproduce solo y se puede pausar desde la página; sin él se usa el reproductor de
 * Instagram, que no lo permite.
 */
export interface ReelPresentacion {
  url: string;
  titulo: string;
  /** Archivo MP4 en la carpeta de medios (p. ej. "reel-abi-moreno.mp4") o URL completa. */
  video?: string;
  /** Portada del MP4 mientras carga (archivo en la carpeta de medios o URL). */
  poster?: string;
}

/** Imagen importada de src/assets: Astro conoce sus medidas y la optimiza al construir. */
export interface ImagenLocal {
  src: ImageMetadata;
  alt: string;
}

/** [panel] Colección `casos`. Toda foto publicada requiere consentimiento (RN-02). */
export interface Caso {
  id: string;
  titulo: string;
  categoria: CategoriaCaso['slug'];
  antes?: Imagen;
  despues?: Imagen;
}

/** Clasificación de los casos por tipo de tratamiento (EP-08). */
export interface CategoriaCaso {
  slug: string;
  nombre: string;
  /** Tratamiento cuyo detalle enlaza a esta categoría (US-10). */
  tratamiento?: string;
}

export type SeccionFaq = 'inicio' | 'tratamientos' | 'equipo' | 'cuestionario' | 'contacto' | 'casos';

/** [panel] Colección `preguntas-frecuentes`, cada una asignada a un apartado (RN-05).
 *  Las de un tratamiento concreto viven en su detalle, no aquí. */
export interface PreguntaFrecuente extends Pregunta {
  seccion: SeccionFaq;
  orden: number;
}

/** Reseña de Google Maps: se muestra sin editar (RN-04). */
export interface Resena {
  autor: string;
  texto: string;
  estrellas: number;
  /** Perfil de Google del autor: atribución obligatoria de la API de Places. */
  autorUrl?: string;
  /** Fecha relativa tal como la da Google, p. ej. "hace 2 semanas". */
  fecha?: string;
  /** Fecha ISO de publicación, para ordenar por las más recientes. */
  publicadaEn?: string;
  /** Enlace a la reseña en Google Maps. */
  url?: string;
}

export interface Cifra {
  valor: string;
  etiqueta: string;
  icono: IconoEspecialidad;
}

export interface PasoPrimeraVisita {
  titulo: string;
  descripcion: string;
  icono: IconoEspecialidad | 'isotipo';
}

export interface Instalacion {
  tipo: 'video' | 'foto';
  titulo: string;
  subtitulo: string;
  icono?: IconoEspecialidad;
  media?: Imagen | ImagenLocal;
  /** Sólo en tipo 'video': archivo en PUBLIC_MEDIA_URL (p. ej. tour-natural.mp4). `media` es su portada. */
  video?: string;
}

export interface Valor {
  nombre: string;
  descripcion: string;
}
