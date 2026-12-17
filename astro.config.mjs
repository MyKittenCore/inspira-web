// @ts-check
import { defineConfig, envField } from 'astro/config';
import { loadEnv } from 'vite';

// Versión publicada: "activacion" es el lanzamiento reducido (Figma › 04 · Activación:
// sólo ortodoncia y sin casos ni cuestionario); "completa" publica todo el sitio.
const { SITIO_VERSION = 'activacion' } = loadEnv('production', '.', '');

/** Páginas que sólo existen en la versión completa: no se generan en la activación. */
const seccionesCompletas = {
  name: 'inspira:secciones-completas',
  hooks: {
    /** @param {{ injectRoute: (route: { pattern: string; entrypoint: string }) => void }} options */
    'astro:config:setup': ({ injectRoute }) => {
      if (SITIO_VERSION !== 'completa') return;
      injectRoute({ pattern: '/casos', entrypoint: './src/secciones/casos.astro' });
      injectRoute({ pattern: '/equipo', entrypoint: './src/secciones/equipo.astro' });
    },
  },
};

// Sitio estático: Netlify lo construye y lo publica. Cuando el panel (Strapi en EC2)
// publica un cambio, dispara el build hook de Netlify y el sitio se regenera con el
// contenido nuevo. Por eso todo el contenido se lee en build, no en el navegador.
export default defineConfig({
  // Dominio por confirmar con la clínica.
  site: 'https://inspiraestudiodental.com',
  output: 'static',
  integrations: [seccionesCompletas],
  // En la activación no hay apartado de Equipo: quien llegue a /equipo va a la sección del inicio.
  redirects: SITIO_VERSION === 'completa' ? {} : { '/equipo': '/#equipo' },
  trailingSlash: 'never',
  image: {
    // Las imágenes que sube el panel viven en S3 y se sirven por CloudFront.
    // Agregar aquí el dominio de la distribución cuando exista.
    remotePatterns: [{ protocol: 'https', hostname: '**.cloudfront.net' }],
  },
  env: {
    schema: {
      SITIO_VERSION: envField.enum({
        context: 'client',
        access: 'public',
        values: ['activacion', 'completa'],
        default: 'activacion',
      }),
      STRAPI_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      STRAPI_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Reseñas reales de Google Maps (Places API New), leídas en build (EP-09).
      GOOGLE_PLACES_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      GOOGLE_PLACE_ID: envField.string({
        context: 'server',
        access: 'public',
        optional: true,
        default: 'ChIJZ807BgT_0YUR3SrdPkclBCM',
      }),
      // Base de los vídeos del sitio (CloudFront). Los .mp4 no van en git; sin esta
      // variable se sirven desde public/videos/, que sólo existe en desarrollo.
      PUBLIC_MEDIA_URL: envField.string({ context: 'client', access: 'public', optional: true, default: '/videos' }),
    },
  },
});
