# Inspira Estudio Dental — sitio web

Sitio estático en [Astro](https://astro.build) con TypeScript, HTML, CSS y JavaScript sin frameworks de UI.
Diseño aprobado: [Figma](https://www.figma.com/design/r2DFnJliX10qMd4b2mLmjb) (páginas `02 · Desktop` y `03 · Mobile`).
Requerimientos: [docs/requirements/requerimientos_software.md](docs/requirements/requerimientos_software.md).

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check + build a dist/
```

## Arquitectura

- **Netlify** construye y publica el sitio. **Strapi** (EC2, detrás de Nginx) es el panel donde la clínica
  edita tratamientos, equipo, casos y preguntas frecuentes; al publicar dispara el build hook de Netlify.
- Las imágenes del panel viven en **S3** y se sirven por **CloudFront**.
- El contenido se lee **en build** desde `src/lib/cms`. Sin `STRAPI_URL` se usa el contenido local de
  `src/lib/cms/seed` (el de la propuesta en Figma), así el sitio se desarrolla sin depender del panel.
  Ver `.env.example`.

## Versión de activación

El sitio se publica primero en una versión reducida (Figma › página **04 · Activación**). La controla
la variable `SITIO_VERSION` (`src/lib/version.ts`):

| | `activacion` (por defecto) | `completa` |
|---|---|---|
| Tratamientos | Sólo ortodoncia (listado, detalle, inicio, perfiles y reels) | Todos los del panel |
| Casos antes y después | Sin página `/casos`, sin sección en el inicio ni enlaces | Publicados |
| Cuestionario de orientación | Sin banners ni menciones | Banners activos |
| Apartado de Equipo | Sin página `/equipo`: el menú lleva a la sección del inicio (`/#equipo`) y `/equipo` redirige ahí. Los perfiles sí se publican | Página `/equipo` |

Nada se borra: el contenido sigue en el panel y los componentes en el código. Para publicar el sitio
completo basta con `SITIO_VERSION=completa` en Netlify y reconstruir. Las páginas de casos y de
equipo viven en `src/secciones/` y `astro.config.mjs` las registra sólo en la versión completa.

## Reseñas de Google

Se leen en build con Places API (New) (`src/lib/cms/google.ts`) cuando existe `GOOGLE_PLACES_API_KEY`.
Google devuelve como máximo 5 reseñas elegidas por relevancia; el sitio las ordena de la más reciente a
la más antigua y muestra el texto original, sin editar (RN-04), con el nombre del autor enlazado a su
perfil (atribución obligatoria). Sin clave, o si Google responde con error, el build continúa con las
reseñas copiadas a mano en `seed/index.ts` y deja un aviso `[reseñas]` en el log.

Las reseñas sólo se actualizan cuando el sitio se reconstruye: conviene disparar el build hook de
Netlify de forma periódica (por ejemplo, una vez al día).

## Multimedia (Google Drive)

Las fotos y los vídeos del sitio viven en la carpeta compartida de Google Drive `src`
(acceso "Cualquier persona con el enlace") y **no se versionan**. [media.drive.json](media.drive.json)
dice qué archivo de Drive va a qué ruta del proyecto, y `npm run media` los descarga. Corre solo
antes de `npm run dev` y `npm run build`, así que cada build de Netlify toma la versión vigente.

| En Drive | En el proyecto | Dónde se usa |
|---|---|---|
| `src/inicio-desktop.jpg`, `src/inicio-mobile.jpg` | `src/assets/img/` | Portada del hero mientras carga el vídeo |
| `src/tour-poster.jpg` | `src/assets/img/` | Portada del recorrido |
| `src/equipo/*.jpg` | `src/assets/img/equipo/` | Retratos (tarjeta) y recortes cuadrados `-perfil` (perfil) |
| `src/videos/inicio-desktop.mp4` | `public/videos/` | Hero del inicio, desktop (horizontal) |
| `src/videos/inicio-mobile.mp4` | `public/videos/` | Hero del inicio, mobile (vertical) |
| `src/videos/tour-natural.mp4` | `public/videos/` | Recorrido por la clínica; se reproduce al llegar a la sección |

- **Cambiar un archivo:** en Drive, clic derecho → *Administrar versiones* → *Subir nueva versión*.
  Así conserva su id y basta con reconstruir (en local, `npm run media -- --force`). Si en cambio
  se sube como archivo nuevo, hay que poner su id en `media.drive.json`.
- **Agregar uno:** súbelo a la carpeta y agrega su id y su destino a `media.drive.json`.
- Los `.mp4` se reordenan al descargarse para que empiecen a reproducirse sin bajarse completos.
- Si `PUBLIC_MEDIA_URL` apunta a un CDN, los vídeos se piden ahí y el script ya no los descarga.
- Si un vídeo no carga, el hero se queda con su portada, sin romper la página.

## Modelo de contenido (panel)

Definido en `src/lib/cms/types.ts`; el cliente de Strapi (`src/lib/cms/strapi.ts`) espera estas colecciones:

| Colección | Qué edita la clínica |
|---|---|
| `tratamientos` | Tarjeta (nombre, resumen, icono, prioritario, destacado en inicio, orden) y detalle: descripción, datos rápidos, en qué consiste, "para ti si…", lo que incluye (servicios, componente repetible `servicios` con `texto`), pasos o fases (integral), vídeo, cuidados y preguntas propias. Sin descripción, la página muestra sólo el resumen y el cierre a WhatsApp. |
| `reels` | Reels de Instagram (tema, URL, tratamiento relacionado y `tipo`: `educativo` para "Conoce sobre los tratamientos" del apartado Tratamientos, `cuidados` para los consejos del detalle; si falta, se toma `cuidados`). |
| `odontologos` | Tarjeta (nombre, especialidad, cédula, foto) y perfil (usa `fotoPerfil`, un recorte cuadrado opcional; si falta, la misma foto): descripción profesional, cédula de especialidad, universidad, experiencia, trayectoria (párrafos o viñetas) y tratamientos que realiza. Para su tarjeta con reel: `reelUrl` (reel de presentación en Instagram), `reelTitulo` (p. ej. "Conoce a la Dra. Abi Moreno") y, opcionales, `reelVideo` y `reelPortada`: el mismo reel en MP4 (nombre del archivo en la carpeta de medios o URL) y su portada. Con el MP4 el reel se reproduce solo al voltear la tarjeta y se detiene al volver; sin él se usa el reproductor de Instagram, que no permite reproducirlo ni pausarlo desde la página. |
| `casos` | Título, fotos de antes y después y categoría (con consentimiento por escrito, RN-02). Las categorías (diseño de sonrisa, ortodoncia, blanqueamiento, implantes, rehabilitación, odontopediatría) están en `seed/index.ts` y cada una se enlaza desde el detalle de su tratamiento con `/casos?categoria=…`. |
| `preguntas-frecuentes` | Preguntas de cada apartado (inicio, tratamientos, equipo, cuestionario, contacto, casos). |

Las rutas `/tratamientos/[slug]` se generan en build a partir de la colección: publicar un tratamiento
en el panel dispara el build hook y la página aparece sin tocar código.

## Estructura

```
src/
  assets/         marca (logotipo, isotipo), iconos de especialidades e interfaz, fotos
  components/
    ui/           piezas base: Button, Icon, EspecialidadIcon, Logo, SectionHeading…
    layout/       Header (con menú mobile) y Footer
    cards/        tarjetas de tratamiento, odontólogo, caso y reseña
    sections/     bloques que se repiten entre páginas: FAQ, banner del cuestionario, reels, encabezado de página
    home/         secciones de la página de inicio
    tratamiento/  secciones del detalle de tratamiento
  layouts/        BaseLayout (SEO, datos estructurados de la clínica)
  lib/
    cms/          tipos de contenido, cliente de Strapi y contenido local
    site.ts       datos institucionales (teléfonos, dirección, horarios, redes)
    whatsapp.ts   enlaces wa.me con mensaje (identifica el tratamiento de origen)
  styles/         tokens de diseño y estilos globales
```

Breakpoints: mobile hasta 767 px, tablet 768–1023 px, desktop desde 1024 px (lienzo de Figma: 390 y 1440).
