// Local helpers for the OCR A Level Business (H431) revision-notes figure scripts (chunk 12).
import { C, svg, t, arrow, note, rect, line, dot, dash, wrap, box, row, steps, fin, axes, table, pill } from './_aqa-a-business-helpers.mjs';

export { C, svg, t, arrow, note, rect, line, dot, dash, wrap, box, row, steps, fin, axes, table, pill };

export const W = 900;
export const money = (n) => '£' + Math.round(n).toLocaleString('en-GB');
export const fmt = (n) => Math.round(n).toLocaleString('en-GB');
export const eq = (a, b, msg) => { if (Math.abs(a - b) > 1e-6) throw new Error(`check failed: ${msg} (${a} vs ${b})`); };

// Lines of text, left/middle aligned, line height lh.
export const lines = (x, y, arr, { size = 15, lh = size + 5, anchor = 'start', weight = 400, fill = C.ink } = {}) =>
  arr.map((s, i) => t(x, y + i * lh, s, { size, anchor, weight, fill })).join('');
