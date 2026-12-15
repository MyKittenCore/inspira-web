// Punto único de acceso al contenido. Los componentes nunca saben si el dato viene
// de Strapi o del contenido local: así el panel se conecta sin tocar las páginas.
import * as seed from './seed';
import {
  fetchCasos,
  fetchOdontologos,
  fetchPreguntasFrecuentes,
  fetchReels,
  fetchTratamientos,
  strapiEnabled,
} from './strapi';
import { fetchGoogleReviews, googleReviewsEnabled } from './google';
import type { Odontologo, PreguntaFrecuente, Reel, Resena, SeccionFaq, Tratamiento } from './types';

export type * from './types';

/** Prioritarios primero (diseño de sonrisa y ortodoncia, EP-20) y luego por orden. */
function byPriority(a: Tratamiento, b: Tratamiento) {
  return Number(b.prioritario) - Number(a.prioritario) || a.orden - b.orden;
}

// El listado, el inicio y cada detalle leen la misma colección: se consulta una vez por build.
let tratamientosCache: Promise<Tratamiento[]> | undefined;

export async function getTratamientos() {
  tratamientosCache ??= (strapiEnabled ? fetchTratamientos() : Promise.resolve(seed.tratamientos)).then((items) =>
    [...items].sort(byPriority),
  );
  return tratamientosCache;
}

/** Tratamientos del inicio: los prioritarios y los marcados como destacados. */
export async function getTratamientosDestacados() {
  return (await getTratamientos()).filter((t) => t.prioritario || t.destacado);
}

export async function getTratamiento(slug: string) {
  return (await getTratamientos()).find((t) => t.slug === slug);
}

let reelsCache: Promise<Reel[]> | undefined;

export async function getReels(options: { tratamiento?: string } = {}) {
  reelsCache ??= strapiEnabled ? fetchReels() : Promise.resolve(seed.reels);
  const all = await reelsCache;
  return options.tratamiento ? all.filter((r) => r.tratamiento === options.tratamiento) : all;
}

/** Un reel por tratamiento, para la sección general de contenido educativo (EP-14). */
export async function getReelsVariados(max: number) {
  const seen = new Set<string>();
  return (await getReels()).filter((r) => !seen.has(r.tratamiento) && seen.add(r.tratamiento)).slice(0, max);
}

let odontologosCache: Promise<Odontologo[]> | undefined;

export async function getOdontologos() {
  odontologosCache ??= strapiEnabled ? fetchOdontologos() : Promise.resolve(seed.odontologos);
  return odontologosCache;
}

export async function getOdontologo(slug: string) {
  return (await getOdontologos()).find((o) => o.slug === slug);
}

export function getFilosofia() {
  return seed.filosofia;
}

export async function getCasos() {
  return strapiEnabled ? fetchCasos() : seed.casos;
}

export function getCategoriasCaso() {
  return seed.categoriasCaso;
}

let faqCache: Promise<PreguntaFrecuente[]> | undefined;

export async function getPreguntasFrecuentes(seccion: SeccionFaq) {
  faqCache ??= strapiEnabled ? fetchPreguntasFrecuentes() : Promise.resolve(seed.preguntasFrecuentes);
  const all = await faqCache;
  return all.filter((p) => p.seccion === seccion).sort((a, b) => a.orden - b.orden);
}

let resenasCache: Promise<Resena[]> | undefined;

/**
 * Reseñas de Google Maps, las más recientes primero. Sin API key, o si Google falla,
 * el build no se detiene: se usan los textos de ejemplo y queda un aviso en el log.
 */
export async function getResenas() {
  resenasCache ??= (async () => {
    if (!googleReviewsEnabled) return seed.resenas;
    try {
      const resenas = await fetchGoogleReviews();
      if (resenas.length) return resenas;
      console.warn('[reseñas] Google no devolvió reseñas con texto; se usan las guardadas en el sitio.');
    } catch (error) {
      console.warn(`[reseñas] No se pudieron leer de Google; se usan las guardadas en el sitio. ${error}`);
    }
    return seed.resenas;
  })();
  return resenasCache;
}

export function getContenidoInicio() {
  return {
    cifras: seed.cifras,
    pasosPrimeraVisita: seed.pasosPrimeraVisita,
    reelPrimeraVisita: seed.reelPrimeraVisita,
    instalaciones: seed.instalaciones,
    mision: seed.mision,
    vision: seed.vision,
    valores: seed.valores,
  };
}
