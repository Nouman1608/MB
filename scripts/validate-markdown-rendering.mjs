#!/usr/bin/env node
/**
 * Study-guide audit (29 Nov 2026): Markdown that renders differently from how it reads.
 * Every content file is rendered with the site's own Markdown library (satteri, as used by
 * @astrojs/markdown-satteri) and the output is checked for the five ways the audit found
 * content being silently broken on the live site:
 *
 *   1. Asterisk notation read as emphasis. z*, t*, A*, xᵢ* pair up with a later * and
 *      italicise the wrong span ("p̂ ± z √[…]*"). Write the star as \*.
 *   2. Bracket notation read as a link. [A](t) or [(−3)(−4)/2](2x) becomes a link to "t"
 *      and the bracketed part disappears. Write the bracket as \[.
 *   3. A pipe inside a table cell. |x|, ln|x|, P(A|B) end the cell, and GFM silently drops
 *      the cells beyond the header's width. Write the pipe as \|.
 *   4. An HTML block (a <figure>, a diagram marker comment) followed by Markdown with no
 *      blank line. An HTML block runs to the next blank line, so the Markdown after it is
 *      shown raw: literal ** and [text](url), tables as pipe text. Add a blank line.
 *   5. Any other literal ** or ](url) left in the output, e.g. bold opened straight after a
 *      letter (Zn**(s)**), which Markdown cannot treat as bold. Use <strong> there.
 *
 * It also checks that every local image address points at a file in public/ (a
 * "/public/..." prefix renders in the source folder but is a 404 on the live site).
 *
 * Code spans and fenced code are excluded: Markdown is meant to show literally there.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { markdownToHtml } from 'satteri';

const ROOT = 'src/content';
const files = [];
(function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (p.endsWith('.md')) files.push(p);
  }
})(ROOT);

const errors = [];
const strip = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const noCode = (h) => h.replace(/<pre[\s\S]*?<\/pre>/g, '').replace(/<code[\s\S]*?<\/code>/g, '');
// cells in a table row, splitting on pipes that are not escaped and not inside `code`
const cellCount = (row) => {
  const t = row.trim().replace(/^\|/, '').replace(/\|$/, '');
  let n = 0, tick = false;
  for (let i = 0; i < t.length; i++) {
    if (t[i] === '`') tick = !tick;
    else if (t[i] === '\\') i++;
    else if (t[i] === '|' && !tick) n++;
  }
  return n + 1;
};
const HTML_CLOSE = /^\s*(<\/(figure|div|svg|table|details|aside|section|figcaption|p|blockquote|ul|ol)>|<!--.*-->(\\n)?)\s*$/;

for (const file of files) {
  const rel = relative(ROOT, file).replace(/\\/g, '/');
  const src = readFileSync(file, 'utf8').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
  const html = noCode(markdownToHtml(src, { features: { smartPunctuation: true } }).html);
  const fail = (what, ctx) => errors.push(`${rel}: ${what}${ctx ? ` -- "${ctx.slice(0, 120)}"` : ''}`);

  for (const m of html.matchAll(/<img\b[^>]*?\ssrc="(\/(?!\/)[^"?#]*)/g))
    if (!existsSync(join('public', decodeURIComponent(m[1])))) fail('image not found in public/', m[1]);
  for (const m of html.matchAll(/<em><em>[\s\S]*?<\/em>[^<]*<\/em>\**|<\/(?:em|strong)>\*+/g))
    fail('asterisk read as emphasis (escape it as \\*)', strip(html.slice(Math.max(0, m.index - 60), m.index + m[0].length + 30)));
  for (const m of html.matchAll(/<a href="(?!https?:|mailto:|tel:|\/|#)([^"]*)"[^>]*>([\s\S]*?)<\/a>/g))
    fail('bracket notation read as a link (escape the [ as \\[)', `[${strip(m[2])}](${decodeURI(m[1])})`);

  const lines = src.split(/\r?\n/);
  let fence = false, tableWidth = 0;
  lines.forEach((line, i) => {
    if (/^\s*(```|~~~)/.test(line)) { fence = !fence; return; }
    if (fence) return;
    const next = lines[i + 1];
    if (/^\s*\|.*\|/.test(line) && /^\s*\|?\s*:?-{2,}/.test(next ?? '')) tableWidth = cellCount(line);
    else if (!/^\s*\|/.test(line)) tableWidth = 0;
    else if (tableWidth && !/^\s*\|?\s*:?-{2,}/.test(line) && cellCount(line.replace(/<\/details>\s*$/, '')) > tableWidth)
      fail(`line ${i + 1}: table row has more cells than its header, so the extra cells are dropped (escape a | inside a cell as \\|)`, line.trim());
    if (/^\s*<!--.*?-->(\\n)?\s*[^\s<]/.test(line))
      fail(`line ${i + 1}: text on the same line as an HTML comment is not processed as Markdown (move it to its own paragraph)`, line.trim());
    else if (HTML_CLOSE.test(line) && next?.trim() && !/^\s*(<|```|~~~)/.test(next))
      fail(`line ${i + 2}: Markdown straight after an HTML block is shown raw (add a blank line before it)`, next.trim());
  });

  const text = html.replace(/<[^>]+>/g, ' ');
  const raw = text.match(/.{0,50}(?:\*\*\S|\]\((?:\/|https?:)).{0,50}/);
  if (raw) fail('literal Markdown in the rendered page (** or ](url) that did not render)', raw[0].trim());
}

if (errors.length) {
  console.error(`\nMarkdown rendering validation FAILED — ${errors.length} problem(s):\n`);
  for (const e of errors) console.error(`  • ${e}`);
  console.error('');
  process.exit(1);
}
console.log(`Markdown rendering OK — ${files.length} content files render without stray emphasis, accidental links, truncated table rows or raw Markdown.`);
