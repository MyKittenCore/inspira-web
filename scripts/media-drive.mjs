// Descarga de Google Drive los archivos multimedia que lista media.drive.json.
//
//   npm run media            descarga sólo los que faltan
//   npm run media -- --force vuelve a descargarlos todos (p. ej. tras cambiar uno en Drive)
//
// Corre solo antes de `npm run dev` y `npm run build` (predev / prebuild), así que en Netlify
// cada build toma la versión vigente de Drive. Los archivos deben estar compartidos como
// "Cualquier persona con el enlace": la descarga es pública, sin credenciales.
// Los .mp4 se reordenan para que el índice (moov) vaya al inicio y empiecen a reproducirse
// sin descargarse completos. Si PUBLIC_MEDIA_URL apunta a un CDN, no se descargan los vídeos.
import { createWriteStream } from 'node:fs';
import { mkdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const raiz = resolve(import.meta.dirname, '..');
const { archivos } = JSON.parse(await readFile(resolve(raiz, 'media.drive.json'), 'utf8'));
const forzar = process.argv.includes('--force');
const videosEnCdn = /^https?:\/\//.test(process.env.PUBLIC_MEDIA_URL ?? '');

const existe = (p) => stat(p).then((s) => s.size > 0, () => false);
const mb = (n) => `${(n / 1048576).toFixed(1)} MB`;

async function descargar({ drive, id, destino }) {
  const ruta = resolve(raiz, destino);
  if (videosEnCdn && destino.startsWith('public/videos/')) return `omitido (PUBLIC_MEDIA_URL)  ${destino}`;
  if (!forzar && (await existe(ruta))) return `ya estaba  ${destino}`;

  const url = `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`;
  const res = await fetch(url, { redirect: 'follow' });
  const tipo = res.headers.get('content-type') ?? '';
  if (!res.ok || tipo.startsWith('text/html')) {
    throw new Error(
      `Drive no entregó "${drive}" (HTTP ${res.status}). Revisa que siga compartido como ` +
        `"Cualquier persona con el enlace" y que el id de media.drive.json sea el correcto.`,
    );
  }
  await mkdir(dirname(ruta), { recursive: true });
  const temporal = `${ruta}.descarga`;
  await pipeline(Readable.fromWeb(res.body), createWriteStream(temporal));
  if (ruta.endsWith('.mp4')) await writeFile(temporal, indiceAlInicio(await readFile(temporal)));
  await rm(ruta, { force: true });
  await rename(temporal, ruta);
  return `descargado ${mb((await stat(ruta)).size)}  ${destino}`;
}

/** Mueve la caja moov delante de mdat y corrige los offsets (stco/co64). No recodifica. */
function indiceAlInicio(b) {
  const cajas = [];
  for (let o = 0; o < b.length; ) {
    let tam = b.readUInt32BE(o);
    if (tam === 1) tam = Number(b.readBigUInt64BE(o + 8));
    else if (tam === 0) tam = b.length - o;
    cajas.push({ tipo: b.toString('latin1', o + 4, o + 8), inicio: o, tam });
    o += tam;
  }
  const moov = cajas.find((c) => c.tipo === 'moov');
  const iMdat = cajas.findIndex((c) => c.tipo === 'mdat');
  if (!moov || iMdat < 0 || cajas.indexOf(moov) < iMdat) return b;

  const m = Buffer.from(b.subarray(moov.inicio, moov.inicio + moov.tam));
  const desplazamiento = moov.tam;
  const contenedores = new Set(['moov', 'trak', 'mdia', 'minf', 'stbl', 'edts', 'dinf']);
  (function recorrer(inicio, fin) {
    for (let o = inicio; o < fin; ) {
      const tam = m.readUInt32BE(o);
      const tipo = m.toString('latin1', o + 4, o + 8);
      if (tam < 8) throw new Error(`MP4 inválido (caja ${tipo})`);
      if (contenedores.has(tipo)) recorrer(o + 8, o + tam);
      else if (tipo === 'stco') {
        for (let i = 0, n = m.readUInt32BE(o + 12); i < n; i++) {
          const p = o + 16 + i * 4;
          m.writeUInt32BE(m.readUInt32BE(p) + desplazamiento, p);
        }
      } else if (tipo === 'co64') {
        for (let i = 0, n = m.readUInt32BE(o + 12); i < n; i++) {
          const p = o + 16 + i * 8;
          m.writeBigUInt64BE(m.readBigUInt64BE(p) + BigInt(desplazamiento), p);
        }
      }
      o += tam;
    }
  })(8, m.length);

  const partes = [];
  for (const c of cajas) {
    if (c.tipo === 'moov') continue;
    partes.push(b.subarray(c.inicio, c.inicio + c.tam));
    if (c.tipo === 'ftyp') partes.push(m);
  }
  if (cajas[0].tipo !== 'ftyp') partes.unshift(m);
  return Buffer.concat(partes);
}

// Imágenes primero (son las que necesita el build), vídeos después, de dos en dos.
const pendientes = [...archivos].sort((a, b) => a.destino.endsWith('.mp4') - b.destino.endsWith('.mp4'));
let fallos = 0;
for (let i = 0; i < pendientes.length; i += 2) {
  const lote = await Promise.allSettled(pendientes.slice(i, i + 2).map(descargar));
  for (const r of lote) {
    if (r.status === 'fulfilled') console.log(`[media] ${r.value}`);
    else {
      fallos++;
      console.error(`[media] ${r.reason.message}`);
    }
  }
}
if (fallos) process.exit(1);
