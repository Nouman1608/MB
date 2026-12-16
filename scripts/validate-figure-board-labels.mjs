#!/usr/bin/env node
/**
 * Figures labelled with another exam board's name.
 *
 * A figure drawn for one board's page can carry that board's name ("Edexcel
 * only", "AQA Paper 1") and then be placed on another board's page, where the
 * label is wrong. This reports every figure on a resource page whose
 *
 *   text    words drawn in the image, read from its recorded SVG source
 *           (docs/reports/topic-images/generated/<lesson>/svg/<name>.svg),
 *   alt     alt text on the page, or
 *   source  source label: the file name the figure was drawn under
 *           (an "edexcel-..." figure placed on an AQA page)
 *
 * names a board that is not one of the page's own `boards`. Drawn text and alt
 * text count as a label; a file name alone is reported separately, because a
 * figure drawn for one board's lesson is often reused correctly elsewhere.
 * Drawn text is only available for figures whose SVG source is recorded in the
 * repository.
 *
 * WARNING MODE: it reports and exits 0, so it does not fail the build yet.
 * Pass --strict to exit 1 when a labelled figure is found, --list to print
 * the labelled figures, --list-all to add the file-name-only ones, --json for
 * machine-readable output.
 *
 *   node scripts/validate-figure-board-labels.mjs [--list | --list-all] [--json] [--strict]
 */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';

const RESOURCES = 'src/content/resources';
const GENERATED = 'docs/reports/topic-images/generated';
const args = new Set(process.argv.slice(2));

// How each board is named in running text. "AQA" inside "OxfordAQA" is not a
// word on its own, and "Oxford AQA" is excluded by the look-behind. "Pearson"
// alone is left out (Pearson's correlation coefficient), as is "Cambridge" in
// "University of Cambridge", "Cambridge Analytica" and the tort case Cambridge
// Water v Eastern Counties Leather.
export const BOARD_NAMES = {
  aqa: /(?<!Oxford\s?)\bAQA\b/,
  oxfordaqa: /\bOxford\s?AQA\b/i,
  edexcel: /\bEdexcel\b/i,
  ocr: /\bOCR\b/,
  cambridge: /(?<!University of )\bCambridge\b(?! (?:Analytica|Water))|\bCAIE\b/,
  ib: /\bIB\b|International Baccalaureate/,
};
// In ICT and computing, OCR is optical character recognition, listed beside
// these devices and terms; such text is not read as naming the OCR board.
const OCR_DEVICE_CONTEXT = /\bOMR\b|\bMICR\b|\bRFID\b|character recognition|optical|scanner/i;
// Board tokens in a figure's file name (hyphen-separated).
const NAME_TOKENS = { aqa: 'aqa', oxfordaqa: 'oxfordaqa', edexcel: 'edexcel', ocr: 'ocr', cambridge: 'cambridge', ib: 'ib' };

/** Boards named in a piece of text. */
export function boardsNamed(text) {
  return Object.entries(BOARD_NAMES)
    .filter(([slug, re]) => re.test(text) && !(slug === 'ocr' && OCR_DEVICE_CONTEXT.test(text)))
    .map(([slug]) => slug);
}

/** Boards named by a figure's file name, e.g. "edexcel-ial-chemistry-...--02-x" -> ['edexcel']. */
export function boardsInFileName(name) {
  const stem = name.split('--')[0];
  const tokens = new Set(stem.split('-'));
  return Object.entries(NAME_TOKENS).filter(([, t]) => tokens.has(t)).map(([slug]) => slug);
}

const decode = (s) => s
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&amp;/g, '&');

/** The words drawn in an SVG: the content of its <text> elements. */
function svgText(svg) {
  const parts = [];
  for (const m of svg.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)) parts.push(decode(m[1].replace(/<[^>]+>/g, ' ')));
  return parts.join(' ').replace(/\s+/g, ' ');
}

// Index of recorded SVG sources by figure name.
const svgByName = new Map();
if (existsSync(GENERATED)) {
  for (const lesson of readdirSync(GENERATED)) {
    const dir = join(GENERATED, lesson, 'svg');
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir)) if (f.endsWith('.svg')) svgByName.set(f.slice(0, -4), join(dir, f));
  }
}
const svgTextCache = new Map();
const textOf = (name) => {
  if (!svgByName.has(name)) return null;
  if (!svgTextCache.has(name)) svgTextCache.set(name, svgText(readFileSync(svgByName.get(name), 'utf8')));
  return svgTextCache.get(name);
};

const findings = [];
let figuresChecked = 0;
let withSvg = 0;
for (const file of readdirSync(RESOURCES).filter((f) => f.endsWith('.md')).sort()) {
  const raw = readFileSync(join(RESOURCES, file), 'utf8');
  const fm = raw.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  const pageBoards = (fm.match(/^boards:\s*\[([^\]]*)\]/m)?.[1] ?? '').split(',').map((b) => b.trim().replace(/"/g, '')).filter(Boolean);
  if (pageBoards.length === 0) continue;
  for (const m of raw.matchAll(/<img\b[^>]*\bsrc="https:\/\/img\.marlbridge\.com\/([^"]+?)\.(?:webp|png|jpe?g|svg)"[^>]*>/g)) {
    figuresChecked++;
    const name = basename(m[1]);
    const alt = decode(m[0].match(/\balt="([^"]*)"/)?.[1] ?? '');
    const other = (list) => [...new Set(list)].filter((b) => !pageBoards.includes(b));
    const channels = {};
    const text = textOf(name);
    if (text !== null) withSvg++;
    const t = other(text ? boardsNamed(text) : []);
    const a = other(boardsNamed(alt));
    const s = other(boardsInFileName(name));
    if (t.length) channels.text = t;
    if (a.length) channels.alt = a;
    if (s.length) channels.source = s;
    if (Object.keys(channels).length) findings.push({ page: file.replace(/\.md$/, ''), pageBoards, figure: name, channels });
  }
}

// A figure is labelled with another board when its drawn text or its alt text
// names one. A file name alone (a figure drawn for another board's lesson and
// reused) is reported separately, for information: reuse is often correct.
const labelled = findings.filter((f) => f.channels.text || f.channels.alt);
const sourceOnly = findings.filter((f) => !f.channels.text && !f.channels.alt);
const pagesOf = (list) => new Set(list.map((f) => f.page)).size;
const figuresOf = (list) => new Set(list.map((f) => f.figure)).size;
const byChannel = (c) => findings.filter((f) => f.channels[c]).length;
const line = (f) => {
  const why = Object.entries(f.channels).map(([c, b]) => `${c}: ${b.join(', ')}`).join('; ');
  return `  ! ${f.page} [${f.pageBoards.join(', ')}] ${f.figure} -- names ${why}`;
};
if (args.has('--json')) {
  process.stdout.write(JSON.stringify({ figuresChecked, withSvg, labelled, sourceOnly }, null, 2) + '\n');
} else {
  if (args.has('--list') || args.has('--list-all')) for (const f of labelled) console.log(line(f));
  if (args.has('--list-all')) for (const f of sourceOnly) console.log(line(f));
  console.log(`Figure board labels: ${figuresChecked} figure placements checked (${withSvg} with a recorded SVG source).`);
  console.log(`  Labelled with another board (drawn text ${byChannel('text')}, alt text ${byChannel('alt')}): ` +
    `${labelled.length} placement(s) of ${figuresOf(labelled)} figure(s) on ${pagesOf(labelled)} page(s).` +
    (labelled.length && !args.has('--list') && !args.has('--list-all') ? ' Run with --list to see them.' : ''));
  console.log(`  Source label only (file name drawn for another board, for information): ` +
    `${sourceOnly.length} placement(s) of ${figuresOf(sourceOnly)} figure(s) on ${pagesOf(sourceOnly)} page(s); --list-all shows them.`);
  if (labelled.length) console.log('WARNING ONLY: this check does not fail the build yet (pass --strict to make it fail).');
}
process.exit(args.has('--strict') && labelled.length ? 1 : 0);
