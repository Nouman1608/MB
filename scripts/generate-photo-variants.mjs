#!/usr/bin/env node
/**
 * Lighter photographs for the study pages.
 *
 * The photographs in public/images/learning/ (micrographs and specimen
 * photos) were saved straight from the camera or the source archive: up to
 * 3,956 px wide and 2.8 MB each, one gas-exchange page loading 4.9 MB of
 * them. The notes column is under 600 CSS px wide, so 1,600 px is enough for
 * a sharp picture on a high-density screen and for the "open full size" link.
 *
 * This script, for every JPEG under public/images/learning/:
 *   1. re-encodes the original in place (same name, same format) when it is
 *      wider than MAX_WIDTH or heavier than MAX_BYTES: resized to MAX_WIDTH
 *      at most, never enlarged, no crop, no retouching;
 *   2. writes smaller copies beside it for phones, `<name>-800.jpg` and
 *      `<name>-1200.jpg`, each only when it is at least a quarter narrower
 *      than the original.
 *
 * The study notes are not edited. src/utils/markdown/hast-responsive-photos.mjs
 * adds `srcset` and `sizes` to an <img> at build time when its copies exist,
 * so a phone downloads the 800 or 1,200 px copy and a photograph without
 * copies simply renders as before.
 *
 * Usage:
 *   node scripts/generate-photo-variants.mjs           re-encode heavy originals, write missing copies
 *   node scripts/generate-photo-variants.mjs --check   write nothing; exit 1 if an original is too
 *                                                      heavy or a copy is missing or the wrong size
 *
 * Run it after adding a photograph to public/images/learning/.
 * Keep WIDTHS in step with PHOTO_WIDTHS in hast-responsive-photos.mjs.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const ROOT = 'public/images/learning';
const MAX_WIDTH = 1600;
const MAX_BYTES = 500 * 1024;
const WIDTHS = [800, 1200];
const QUALITY = 80;
/** A copy is made only when it is at least a quarter narrower than the original. */
const MIN_SAVING = 0.75;
const check = process.argv.includes('--check');

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else if (/\.jpe?g$/i.test(entry.name)) out.push(full);
  }
  return out.sort();
}

const encode = (input, width) =>
  sharp(input).resize({ width, withoutEnlargement: true }).jpeg({ quality: QUALITY, mozjpeg: true }).toBuffer();

const all = await walk(ROOT);
const COPY = new RegExp(`-(${WIDTHS.join('|')})\\.jpe?g$`, 'i');
const copyPaths = new Set(all.filter((f) => COPY.test(f)));
const originals = all.filter((f) => !copyPaths.has(f));
const problems = [];
let before = 0;
let after = 0;
let reencoded = 0;
let written = 0;

for (const file of originals) {
  let input = await readFile(file);
  // Copies are made from the file as it was before any re-encode in this run.
  const source = input;
  before += input.length;
  let meta = await sharp(input).metadata();
  if (meta.width > MAX_WIDTH || input.length > MAX_BYTES) {
    if (check) {
      problems.push(`${file}: ${meta.width}px wide, ${(input.length / 1024).toFixed(0)} KB (limit ${MAX_WIDTH}px, ${MAX_BYTES / 1024} KB); run node scripts/generate-photo-variants.mjs`);
    } else {
      const smaller = await encode(input, MAX_WIDTH);
      if (smaller.length < input.length) {
        await writeFile(file, smaller);
        input = smaller;
        meta = await sharp(input).metadata();
        reencoded++;
      }
    }
  }
  after += input.length;
  for (const width of WIDTHS) {
    const out = file.replace(/\.jpe?g$/i, `-${width}.jpg`);
    copyPaths.delete(out);
    if (width > meta.width * MIN_SAVING) {
      if (existsSync(out)) problems.push(`${out}: exists, but ${file} is only ${meta.width}px wide`);
      continue;
    }
    const expectedHeight = Math.round((meta.height * width) / meta.width);
    if (existsSync(out)) {
      const m = await sharp(out).metadata();
      if (m.format === 'jpeg' && m.width === width && Math.abs(m.height - expectedHeight) <= 1) continue;
      if (check) { problems.push(`${out}: is ${m.format} ${m.width}x${m.height}, expected jpeg ${width}x${expectedHeight}`); continue; }
    } else if (check) {
      problems.push(`${out}: missing; run node scripts/generate-photo-variants.mjs`);
      continue;
    }
    await writeFile(out, await encode(source, width));
    written++;
  }
}
// Copies left over have no original beside them (or one too narrow, reported above).
for (const orphan of copyPaths) {
  const base = orphan.replace(COPY, '');
  if (!existsSync(`${base}.jpg`) && !existsSync(`${base}.jpeg`)) problems.push(`${orphan}: a copy with no original beside it`);
}

const kb = (n) => `${(n / 1024).toFixed(0)} KB`;
console.log(`Study photographs -- ${originals.length} originals under ${ROOT}.`);
if (!check) console.log(`  ${kb(before)} before, ${kb(after)} after; ${reencoded} re-encoded, ${written} phone copies written.`);
if (problems.length > 0) {
  console.error(`FAIL: ${problems.length} problem(s):`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(check ? `PASS: every original is at most ${MAX_WIDTH}px and ${MAX_BYTES / 1024} KB, with its phone copies.` : 'Done.');
