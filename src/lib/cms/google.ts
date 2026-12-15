// Reseñas reales de Google Maps (EP-09, RN-04) con Places API (New). Se consultan una
// vez por build: el visitante nunca llama a Google y la API key no sale del servidor.
// Places devuelve como máximo 5 reseñas, elegidas por relevancia; aquí se ordenan por fecha.
import { GOOGLE_PLACE_ID, GOOGLE_PLACES_API_KEY } from 'astro:env/server';
import { mapPlacesReviews, type PlacesDetails } from './google-reviews';
import type { Resena } from './types';

export const googleReviewsEnabled = Boolean(GOOGLE_PLACES_API_KEY);

export async function fetchGoogleReviews(): Promise<Resena[]> {
  const url = new URL(`https://places.googleapis.com/v1/places/${GOOGLE_PLACE_ID}`);
  url.searchParams.set('languageCode', 'es');

  const res = await fetch(url, {
    headers: {
      'X-Goog-Api-Key': GOOGLE_PLACES_API_KEY!,
      // Sólo las reseñas: cada campo de más cambia el SKU que se cobra.
      'X-Goog-FieldMask': 'reviews',
    },
  });
  if (!res.ok) {
    const cuerpo = (await res.json().catch(() => null)) as { error?: { status?: string; message?: string } } | null;
    const detalle = cuerpo?.error ? `${cuerpo.error.status}: ${cuerpo.error.message}` : res.statusText;
    throw new Error(`Places API respondió ${res.status} (${detalle})`);
  }
  return mapPlacesReviews((await res.json()) as PlacesDetails);
}
