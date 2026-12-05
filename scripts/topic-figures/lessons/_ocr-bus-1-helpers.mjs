// Local helpers for the OCR A Level Business (H431) revision-notes figure scripts (chunk 1).
import { C, svg, t, arrow, note, rect, line, dot, dash, wrap, box, row, steps, fin, axes, table, pill } from './_aqa-a-business-helpers.mjs';

export { C, svg, t, arrow, note, rect, line, dot, dash, wrap, box, row, steps, fin, axes, table, pill };
export const W = 900;
export const gbp = (n, d = 0) => '£' + Number(n).toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });
export const num = (n) => Number(n).toLocaleString('en-GB');
