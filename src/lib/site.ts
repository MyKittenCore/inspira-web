import { PUBLIC_MEDIA_URL } from 'astro:env/client';

// Datos institucionales de la clínica. Cambian muy poco, por eso viven en el código
// y no en el panel; todo lo editable por la clínica pasa por src/lib/cms.

export const clinic = {
  name: 'Inspira Estudio Dental',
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
    reviewsUrl: 'https://maps.app.goo.gl/VGspmcsUAWbyBTPR9',
    writeReviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJZ807BgT_0YUR3SrdPkclBCM',
    embedUrl:
      'https://www.google.com/maps?q=Inspira+Estudio+Dental,+Calle+Amores+1618,+Del+Valle+Centro,+Ciudad+de+M%C3%A9xico&output=embed',
  },
  social: {
    instagram: 'https://www.instagram.com/inspira_estudiodental/',
    instagramHandle: '@inspira_estudiodental',
    facebook: 'https://www.facebook.com/profile.php?id=100089793495461',
  },
} as const;

/** URL de un vídeo del sitio: CloudFront en producción, public/videos/ en desarrollo. */
export function mediaUrl(archivo: string): string {
  return `${PUBLIC_MEDIA_URL.replace(/\/$/, '')}/${archivo}`;
}

export const nav = [
  { label: 'Inicio', href: '/' },
  { label: 'Tratamientos', href: '/tratamientos' },
  { label: 'Equipo', href: '/equipo' },
  { label: 'Casos', href: '/casos' },
  { label: 'Contacto', href: '/contacto' },
] as const;
