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

## Reseñas de Google

Se leen en build con Places API (New) (`src/lib/cms/google.ts`) cuando existe `GOOGLE_PLACES_API_KEY`.
Google devuelve como máximo 5 reseñas elegidas por relevancia; el sitio las ordena de la más reciente a
la más antigua y muestra el texto original, sin editar (RN-04), con el nombre del autor enlazado a su
perfil (atribución obligatoria). Sin clave, o si Google responde con error, el build continúa con las
reseñas copiadas a mano en `seed/index.ts` y deja un aviso `[reseñas]` en el log.

Las reseñas sólo se actualizan cuando el sitio se reconstruye: conviene disparar el build hook de
Netlify de forma periódica (por ejemplo, una vez al día).

## Vídeos

Los `.mp4` no se versionan (`.gitignore`). Los originales están en `docs/documentos-graficos/videos-inspira/`
y el sitio los pide a `PUBLIC_MEDIA_URL` (CloudFront en producción):

| Archivo publicado | Original | Dónde se usa |
|---|---|---|
| `hero-microscopio.mp4` | `azul-003.mp4` | Hero del inicio, desktop |
| `hero-consulta.mp4` | `abi-001.mp4` | Hero del inicio, mobile |

En desarrollo, copia esos dos archivos a `public/videos/` con los nombres publicados. Si un vídeo no
carga, el hero se queda con su foto (el primer fotograma), sin romper la página.

## Modelo de contenido (panel)

Definido en `src/lib/cms/types.ts`; el cliente de Strapi (`src/lib/cms/strapi.ts`) espera estas colecciones:

| Colección | Qué edita la clínica |
|---|---|
| `tratamientos` | Tarjeta (nombre, resumen, icono, prioritario, destacado en inicio, orden) y detalle: descripción, datos rápidos, en qué consiste, "para ti si…", pasos o fases (integral), vídeo, cuidados y preguntas propias. Sin descripción, la página muestra sólo el resumen y el cierre a WhatsApp. |
| `reels` | Reels de Instagram (tema, URL, tratamiento relacionado). |
| `odontologos` | Tarjeta (nombre, especialidad, cédula, foto) y perfil: descripción profesional, cédula de especialidad, universidad, experiencia, trayectoria (párrafos o viñetas) y tratamientos que realiza. |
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
