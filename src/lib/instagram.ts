// Enlaces de Instagram que llegan del panel: se aceptan publicaciones (/p/) y reels (/reel/ o /reels/).

const PUBLICACION = /^https?:\/\/(?:www\.)?instagram\.com\/(?:[\w.]+\/)?(p|reels?|tv)\/([\w-]+)/i;

/** URL del reproductor embebido de Instagram, o `undefined` si el enlace no es de una publicación. */
export function instagramEmbedUrl(url: string | undefined): string | undefined {
  const match = url?.trim().match(PUBLICACION);
  if (!match) return undefined;
  const tipo = match[1].toLowerCase() === 'p' ? 'p' : 'reel';
  return `https://www.instagram.com/${tipo}/${match[2]}/embed/`;
}
