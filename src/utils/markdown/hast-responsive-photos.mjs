/**
 * Phones download a smaller copy of each study photograph.
 *
 * The photographs in the study notes are written as HTML in the markdown
 * (`<img src="/images/learning/...jpg" width=... height=...>`), so they reach
 * this plugin as raw HTML. scripts/generate-photo-variants.mjs writes 800 and
 * 1,200 px copies beside the larger originals (`<name>-800.jpg`,
 * `<name>-1200.jpg`). For each such <img> with no srcset of its own, this
 * Sätteri hast plugin adds a `srcset` listing the copies that exist and the
 * original, and a `sizes` matching the notes column, so the browser picks the
 * smallest file that is sharp at the reader's screen width.
 *
 * Nothing else changes: the original stays the `src` (and the target of any
 * "open full size" link), the width, height and alt text are kept, and the
 * content files, and their content hashes, are unchanged. A photograph with
 * no copies renders exactly as before.
 *
 * Keep PHOTO_WIDTHS in step with WIDTHS in the generator script.
 */
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import sharp from 'sharp';

export const PHOTO_WIDTHS = [800, 1200];
/** The notes column: the full width less the page margins on a phone, about 37rem from 40rem up. */
export const PHOTO_SIZES = '(max-width: 40rem) calc(100vw - 2.5rem), 37rem';

const PHOTO_SRC = /^\/images\/learning\/[^"?#]+\.jpe?g$/i;
const IMG_TAG = /<img\b[^>]*>/gi;

const publicPath = (urlPath) => resolve(process.cwd(), 'public', `.${urlPath}`);
const widthCache = new Map();

async function originalWidth(urlPath) {
  if (!widthCache.has(urlPath)) {
    widthCache.set(urlPath, sharp(publicPath(urlPath)).metadata().then((m) => m.width).catch(() => undefined));
  }
  return widthCache.get(urlPath);
}

/**
 * The srcset for one photograph, or undefined when it has no copies.
 * `exists` and `widthOf` are injectable for the unit test.
 */
export async function photoSrcset(src, exists = (p) => existsSync(publicPath(p)), widthOf = originalWidth) {
  if (!PHOTO_SRC.test(src)) return undefined;
  const copies = PHOTO_WIDTHS
    .map((width) => ({ width, path: src.replace(/\.jpe?g$/i, `-${width}.jpg`) }))
    .filter((c) => exists(c.path));
  if (copies.length === 0) return undefined;
  const full = await widthOf(src);
  if (!full) return undefined;
  return [...copies.filter((c) => c.width < full).map((c) => `${c.path} ${c.width}w`), `${src} ${full}w`].join(', ');
}

/** Adds srcset and sizes to every study-photograph <img> in a piece of HTML. */
export async function addPhotoSrcsets(html, opts = {}) {
  if (!html.includes('<img')) return html;
  const tags = [...html.matchAll(IMG_TAG)];
  let out = html;
  for (const [tag] of tags) {
    if (/\ssrcset=/i.test(tag)) continue;
    const src = tag.match(/\ssrc="([^"]+)"/i)?.[1];
    if (!src) continue;
    const srcset = await photoSrcset(src, opts.exists, opts.widthOf);
    if (!srcset) continue;
    const next = tag.replace(/\ssrc="[^"]+"/i, (m) => `${m} srcset="${srcset}" sizes="${PHOTO_SIZES}"`);
    out = out.replace(tag, next);
  }
  return out;
}

export const responsivePhotosPlugin = {
  name: 'marlbridge-responsive-photos',
  // A markdown image, ![alt](/images/learning/...jpg).
  element: {
    filter: ['img'],
    async visit(node, ctx) {
      const props = node.properties ?? {};
      if (props.srcSet || props.srcset || typeof props.src !== 'string') return;
      const srcset = await photoSrcset(props.src);
      if (!srcset) return;
      ctx.setProperty(node, 'srcset', srcset);
      ctx.setProperty(node, 'sizes', PHOTO_SIZES);
    },
  },
  // An <img> written as HTML in the markdown (every photograph today).
  async raw(node) {
    const value = node.value ?? '';
    if (!value.includes('/images/learning/')) return;
    const next = await addPhotoSrcsets(value);
    if (next !== value) return { type: 'raw', value: next };
  },
};
