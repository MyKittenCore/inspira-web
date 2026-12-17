// Cliente de lectura para la API REST de Strapi v5. Solo se usa en build: Netlify
// consulta Strapi (EC2) al construir el sitio y el visitante nunca llama al panel.
import { STRAPI_TOKEN, STRAPI_URL } from 'astro:env/server';
import type {
  Caso,
  Cuidado,
  DatoRapido,
  IconoEspecialidad,
  Imagen,
  Odontologo,
  Pregunta,
  PreguntaFrecuente,
  TipoReel,
  Reel,
  Tratamiento,
} from './types';

export const strapiEnabled = Boolean(STRAPI_URL);

interface StrapiMedia {
  url: string;
  alternativeText: string | null;
  width: number | null;
  height: number | null;
}

type StrapiItem<T> = T & { id: number; documentId: string };

async function fetchCollection<T>(path: string, query: Record<string, string> = {}): Promise<StrapiItem<T>[]> {
  const url = new URL(`/api/${path}`, STRAPI_URL);
  url.searchParams.set('pagination[pageSize]', '100');
  for (const [key, value] of Object.entries(query)) url.searchParams.set(key, value);

  const res = await fetch(url, {
    headers: STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {},
  });
  if (!res.ok) {
    throw new Error(`Strapi respondió ${res.status} en ${url.pathname}`);
  }
  const body = (await res.json()) as { data: StrapiItem<T>[] };
  return body.data;
}

function toImagen(media: StrapiMedia | null | undefined, fallbackAlt: string): Imagen | undefined {
  if (!media) return undefined;
  return {
    // Con el proveedor de S3 la URL ya es absoluta (CloudFront); en local es relativa.
    src: media.url.startsWith('http') ? media.url : new URL(media.url, STRAPI_URL).href,
    alt: media.alternativeText || fallbackAlt,
    width: media.width ?? undefined,
    height: media.height ?? undefined,
  };
}

/**
 * Tipo de contenido `tratamiento` en Strapi. Los bloques repetibles (datos, paraTi,
 * pasos, cuidados, preguntas) son componentes; `consiste` es texto largo con un
 * párrafo por línea en blanco; el vídeo puede ser un archivo subido o un enlace.
 */
interface StrapiTratamiento {
  slug: string;
  nombre: string;
  resumen: string;
  icono: IconoEspecialidad;
  prioritario: boolean | null;
  destacado: boolean | null;
  orden: number | null;
  etiquetaRuta: string | null;
  nombreEnFrase: string | null;
  descripcion: string | null;
  datos: DatoRapido[] | null;
  consiste: string | null;
  paraTi: { texto: string }[] | null;
  servicios: { texto: string }[] | null;
  integral: boolean | null;
  pasos: { titulo: string; descripcion: string; tratamiento: string | null }[] | null;
  videoDescripcion: string | null;
  video: StrapiMedia | null;
  videoUrl: string | null;
  cuidados: Cuidado[] | null;
  reelsDescripcion: string | null;
  preguntas: Pregunta[] | null;
}

export async function fetchTratamientos(): Promise<Tratamiento[]> {
  const items = await fetchCollection<StrapiTratamiento>('tratamientos', { populate: '*' });
  return items.map((t) => {
    const videoSrc = t.video ? toImagen(t.video, '')?.src : (t.videoUrl ?? undefined);
    return {
      slug: t.slug,
      nombre: t.nombre,
      resumen: t.resumen,
      icono: t.icono,
      prioritario: Boolean(t.prioritario),
      destacado: Boolean(t.destacado),
      orden: t.orden ?? 999,
      // Sin descripción no hay página de detalle que armar más allá del resumen.
      detalle: t.descripcion
        ? {
            etiquetaRuta: t.etiquetaRuta ?? undefined,
            nombreEnFrase: t.nombreEnFrase || t.nombre.toLowerCase(),
            descripcion: t.descripcion,
            datos: t.datos ?? [],
            consiste: (t.consiste ?? '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
            paraTi: (t.paraTi ?? []).map((p) => p.texto),
            servicios: (t.servicios ?? []).map((s) => s.texto),
            integral: Boolean(t.integral),
            pasos: (t.pasos ?? []).map((p) => ({ ...p, tratamiento: p.tratamiento ?? undefined })),
            videoDescripcion: t.videoDescripcion ?? undefined,
            video: videoSrc ? { src: videoSrc } : undefined,
            cuidados: t.cuidados ?? [],
            reelsDescripcion: t.reelsDescripcion ?? undefined,
            preguntas: t.preguntas ?? [],
          }
        : undefined,
    };
  });
}

export async function fetchReels(): Promise<Reel[]> {
  const items = await fetchCollection<{
    tema: string;
    url: string | null;
    tipo: TipoReel | null;
    tratamiento: { slug: string } | null;
  }>('reels', { 'populate[tratamiento][fields][0]': 'slug', sort: 'publishedAt:desc' });
  // Sin `tipo` se toma como consejo de cuidados, que es lo que mostraban los reels antes.
  return items.map((r) => ({
    tema: r.tema,
    url: r.url ?? undefined,
    tipo: r.tipo ?? 'cuidados',
    tratamiento: r.tratamiento?.slug ?? '',
  }));
}

/**
 * Tipo de contenido `odontologo`. `trayectoria` es texto largo con un párrafo (o una
 * viñeta, si `trayectoriaEnLista`) por línea; `tratamientos` es una relación.
 */
interface StrapiOdontologo {
  slug: string;
  nombre: string;
  especialidad: string;
  cedula: string;
  foto: StrapiMedia | null;
  fotoPerfil?: StrapiMedia | null;
  titulo: string | null;
  tratamientoCorto: string | null;
  cedulaEspecialidad: string | null;
  universidad: string | null;
  experiencia: string | null;
  trayectoria: string | null;
  trayectoriaEnLista: boolean | null;
  tratamientos: { slug: string }[] | null;
  reelUrl: string | null;
  reelTitulo: string | null;
  reelVideo: string | null;
  reelPortada: string | null;
}

export async function fetchOdontologos(): Promise<Odontologo[]> {
  const items = await fetchCollection<StrapiOdontologo>('odontologos', {
    'populate[0]': 'foto',
    'populate[1]': 'fotoPerfil',
    'populate[tratamientos][fields][0]': 'slug',
    sort: 'orden:asc',
  });
  return items.map((o) => ({
    slug: o.slug,
    nombre: o.nombre,
    especialidad: o.especialidad,
    cedula: o.cedula,
    foto: toImagen(o.foto, `Retrato de ${o.nombre}`),
    fotoPerfil: toImagen(o.fotoPerfil ?? null, `Retrato de ${o.nombre}`),
    titulo: o.titulo || o.especialidad,
    tratamientoCorto: o.tratamientoCorto || o.nombre,
    cedulaEspecialidad: o.cedulaEspecialidad ?? undefined,
    universidad: o.universidad ?? undefined,
    experiencia: o.experiencia ?? undefined,
    trayectoria: (o.trayectoria ?? '')
      .split(/\n+/)
      .map((p) => p.replace(/^[•\-–]\s*/, '').trim())
      .filter(Boolean),
    trayectoriaEnLista: Boolean(o.trayectoriaEnLista),
    tratamientos: (o.tratamientos ?? []).map((t) => t.slug),
    reel: o.reelUrl
      ? {
          url: o.reelUrl,
          titulo: o.reelTitulo || `Conoce a ${o.nombre}`,
          video: o.reelVideo || undefined,
          poster: o.reelPortada || undefined,
        }
      : undefined,
  }));
}

export async function fetchCasos(): Promise<Caso[]> {
  const items = await fetchCollection<
    Omit<Caso, 'id' | 'antes' | 'despues'> & { antes: StrapiMedia | null; despues: StrapiMedia | null }
  >('casos', { 'populate[0]': 'antes', 'populate[1]': 'despues', sort: 'publishedAt:desc' });
  return items.map(({ documentId, titulo, categoria, antes, despues }) => ({
    id: documentId,
    titulo,
    categoria,
    antes: toImagen(antes, `${titulo}, antes del tratamiento`),
    despues: toImagen(despues, `${titulo}, después del tratamiento`),
  }));
}

export async function fetchPreguntasFrecuentes(): Promise<PreguntaFrecuente[]> {
  const items = await fetchCollection<PreguntaFrecuente>('preguntas-frecuentes', { sort: 'orden:asc' });
  return items.map(({ pregunta, respuesta, seccion, orden }) => ({ pregunta, respuesta, seccion, orden }));
}
