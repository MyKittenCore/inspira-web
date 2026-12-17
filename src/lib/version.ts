// Versión publicada del sitio (variable SITIO_VERSION, ver astro.config.mjs).
// - "activacion": lanzamiento reducido de Figma › 04 · Activación. Sólo se publica
//   ortodoncia y se omiten los casos antes y después, el cuestionario de orientación y el
//   apartado de Equipo (el menú lleva a la sección del inicio; los perfiles sí se publican).
// - "completa": todo el sitio.
// El contenido y los componentes de lo omitido se conservan: basta cambiar la variable.
import { SITIO_VERSION } from 'astro:env/client';

export const esActivacion = SITIO_VERSION === 'activacion';

/** Secciones que sólo existen en la versión completa. */
export const secciones = {
  casos: !esActivacion,
  cuestionario: !esActivacion,
  equipo: !esActivacion,
} as const;

/** Slugs de los tratamientos publicados; `undefined` publica todos los del panel. */
export const tratamientosPublicados: readonly string[] | undefined = esActivacion ? ['ortodoncia'] : undefined;

/**
 * Tratamientos que se anuncian con la tarjeta "Próximamente habilitado" (Figma 775:4049):
 * se ven en el listado y en el inicio, pero sin enlace ni página de detalle.
 */
export const tratamientosProximamente: readonly string[] = esActivacion ? ['diseno-de-sonrisa', 'endodoncia'] : [];
