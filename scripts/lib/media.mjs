// Image helpers. Images live in static/ and are referenced from the JSON files as "/img/name.jpg".
//   { "src": "/img/hero.jpg", "webp": "/img/hero.webp", "alt": "Players training" }
// width/height are read from the file automatically (add them in JSON only for SVG).
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { esc } from './blocks.mjs';

const staticDir = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', 'static');
const sizeCache = new Map();

export function imageSize(file) {
  if (sizeCache.has(file)) return sizeCache.get(file);
  const b = readFileSync(file);
  let r = null;
  if (b[0] === 0x89 && b.toString('ascii', 1, 4) === 'PNG') r = { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  else if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i < b.length) {
      const m = b[i + 1], len = b.readUInt16BE(i + 2);
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) { r = { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) }; break; }
      i += 2 + len;
    }
  } else if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
    const t = b.toString('ascii', 12, 16);
    if (t === 'VP8X') r = { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
    else if (t === 'VP8 ') r = { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    else if (t === 'VP8L') { const v = b.readUInt32LE(21); r = { width: (v & 0x3fff) + 1, height: ((v >> 14) & 0x3fff) + 1 }; }
  }
  sizeCache.set(file, r);
  return r;
}

/** Validate an image reference from JSON and fill in its size. Throws a readable error. */
export function resolveImage(img, where) {
  if (!img) return null;
  if (!img.src || !String(img.src).startsWith('/')) throw new Error(`${where}: image.src must start with "/" (e.g. "/img/hero.jpg")`);
  if (img.alt === undefined) throw new Error(`${where}: image needs an "alt" (use "" only for purely decorative images)`);
  const out = { ...img };
  for (const key of ['src', 'webp']) {
    if (!img[key]) continue;
    const f = join(staticDir, img[key]);
    if (!existsSync(f)) throw new Error(`${where}: file not found: static${img[key]}`);
    out[key + 'Bytes'] = statSync(f).size;
  }
  if (!out.width || !out.height) {
    const s = imageSize(join(staticDir, img.src));
    if (!s) throw new Error(`${where}: could not read the size of ${img.src}; add "width" and "height" in the JSON`);
    out.width = s.width; out.height = s.height;
  }
  return out;
}

/** <picture> with optional WebP source. `cls` is placed on the <img>. */
export function picture(img, { cls = '', eager = false } = {}) {
  return `<picture>${img.webp ? `<source type="image/webp" srcset="${esc(img.webp)}">` : ''}<img${cls ? ` class="${cls}"` : ''} src="${esc(img.src)}" alt="${esc(img.alt)}"${img.title ? ` title="${esc(img.title)}"` : ''} width="${img.width}" height="${img.height}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;
}

/** Preload tag for the page's main image. */
export const preloadTag = (img) =>
  img ? `<link rel="preload" href="${esc(img.webp || img.src)}" as="image"${img.webp ? ' type="image/webp"' : ''} fetchpriority="high">` : '';
