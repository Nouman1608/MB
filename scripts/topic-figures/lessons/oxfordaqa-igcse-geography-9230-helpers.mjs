// Shared helpers for the OxfordAQA International GCSE Geography 9230 figures.
import { C, t } from '../style.mjs';

// Wrap text into lines of at most `max` characters.
export function wrap(text, max) {
  const out = []; let ln = '';
  for (const w of text.split(' ')) {
    if ((ln + ' ' + w).trim().length > max) { out.push(ln.trim()); ln = w; } else ln += ' ' + w;
  }
  if (ln.trim()) out.push(ln.trim());
  return out;
}
// Wrapped, centred or left text block. Returns { svg, height }.
export function wt(x, y, text, max, opts = {}, lh) {
  const size = opts.size || 16; lh = lh || Math.round(size * 1.35);
  const lines = wrap(text, max);
  return { svg: lines.map((s, i) => t(x, y + i * lh, s, opts)).join(''), height: lines.length * lh, lines: lines.length };
}
export const FILL = { teal: C.tealLight, cream: C.cream, blue: '#dfe9f6', rust: '#f3d9c8' };
