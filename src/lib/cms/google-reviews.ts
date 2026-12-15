// Traducción de la respuesta de Places API (New) › Place Details al modelo del sitio.
// Separado de la llamada para poder probarlo sin red ni credenciales.
import type { Resena } from './types';

interface PlacesText {
  text?: string;
  languageCode?: string;
}

export interface PlacesReview {
  rating?: number;
  text?: PlacesText;
  originalText?: PlacesText;
  relativePublishTimeDescription?: string;
  publishTime?: string;
  googleMapsUri?: string;
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
}

export interface PlacesDetails {
  reviews?: PlacesReview[];
}

/**
 * Reseñas con texto, de la más reciente a la más antigua. Se usa el texto original y
 * no la traducción de Google, para mostrarlas tal como las escribió el paciente (RN-04).
 */
export function mapPlacesReviews(details: PlacesDetails): Resena[] {
  return (details.reviews ?? [])
    .map((r) => ({
      autor: r.authorAttribution?.displayName?.trim() || 'Paciente de Google',
      autorUrl: r.authorAttribution?.uri,
      texto: (r.originalText?.text ?? r.text?.text ?? '').trim(),
      estrellas: Math.max(0, Math.min(5, Math.round(r.rating ?? 0))),
      fecha: r.relativePublishTimeDescription,
      publicadaEn: r.publishTime,
      url: r.googleMapsUri,
    }))
    .filter((r) => r.texto.length > 0)
    .sort((a, b) => (b.publicadaEn ?? '').localeCompare(a.publicadaEn ?? ''));
}
