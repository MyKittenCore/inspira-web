import { PUBLIC_MEDIA_URL } from 'astro:env/client';
import { secciones } from './version';

// Datos institucionales de la clínica. Cambian muy poco, por eso viven en el código
// y no en el panel; todo lo editable por la clínica pasa por src/lib/cms.

export const clinic = {
  name: 'Inspira Estudio Dental',
  /** Número de la documentación sanitaria ante COFEPRIS; se muestra en el inicio y en el pie. */
  cofepris: '2509142002A00564',
  slogan: 'Nuestra inspiración es verte sonreír',
  hashtag: '#InspiraEstudioDental',
  phone: { display: '55 9714 3149', tel: '+525597143149' },
  whatsapp: { display: '55 2708 8421', number: '525527088421' },
  email: 'inspira.estudiodental@gmail.com',
  address: {
    street: 'Calle Amores 1618, int. 502',
    neighborhood: 'Col. Del Valle Centro, 03100',
    city: 'Benito Juárez, Ciudad de México',
    references: 'Entre calle Parroquia y calle José María Rico',
    postalCode: '03100',
    locality: 'Ciudad de México',
  },
  hours: {
    long: ['Lunes a sábado · 10:00 a 19:00', 'Domingo · 10:00 a 13:00'],
    short: ['Lun a sáb · 10:00 a 19:00', 'Dom · 10:00 a 13:00'],
  },
  maps: {
    url: 'https://www.google.com/maps/search/?api=1&query=Inspira+Estudio+Dental&query_place_id=ChIJZ807BgT_0YUR3SrdPkclBCM',
    // "Ver todas las reseñas" (inicio y contacto): abre directo la pestaña de opiniones.
    reviewsUrl:
      'https://www.google.com/maps/place/Inspira+Estudio+Dental+-+Dentistas+en+Ciudad+de+M%C3%A9xico/@19.3687054,-99.1698903,17z/data=!4m8!3m7!1s0x85d1ff04063bcd67:0x230425473edd2add!8m2!3d19.3687054!4d-99.1698903!9m1!1b1!16s%2Fg%2F11sbycfrvb?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
    // "Dejar mi reseña" (inicio) y "Dejar mi reseña en Google" (contacto): enlace que dio la clínica.
    writeReviewUrl:
      'https://www.google.com/maps/place//@19.3687054,-99.1698903,17z/data=!3m1!4b1!4m3!3m2!1s0x85d1ff04063bcd67:0x230425473edd2add!12e1?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
    // URL oficial de inserción (Compartir › Insertar un mapa) con la ficha de la clínica; la
    // antigua maps?q=…&output=embed se dibujaba diminuta en algunos teléfonos.
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1882!2d-99.1698903!3d19.3687054!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1ff04063bcd67%3A0x230425473edd2add!2sInspira%20Estudio%20Dental!5e0!3m2!1ses-419!2smx!4v1766000000000!5m2!1ses-419!2smx',
  },
  social: {
    instagram: 'https://www.instagram.com/inspira_estudiodental/',
    instagramHandle: '@inspira_estudiodental',
    facebook: 'https://www.facebook.com/profile.php?id=100089793495461',
  },
} as const;

/** URL de un vídeo del sitio: public/videos/ (descargado de Drive con `npm run media`) o el CDN de PUBLIC_MEDIA_URL. */
export function mediaUrl(archivo: string): string {
  return `${PUBLIC_MEDIA_URL.replace(/\/$/, '')}/${archivo}`;
}

/** Destino de "Equipo": el apartado propio o, en la activación, la sección del inicio. */
export const equipoHref = secciones.equipo ? '/equipo' : '/#equipo';

export const nav = [
  { label: 'Inicio', href: '/' },
  { label: 'Tratamientos', href: '/tratamientos' },
  { label: 'Equipo', href: equipoHref },
  ...(secciones.casos ? [{ label: 'Casos', href: '/casos' }] : []),
  { label: 'Contacto', href: '/contacto' },
];
