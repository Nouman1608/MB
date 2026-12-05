// Extra helpers for the c03 chunk of AQA A-level Chemistry figures.
export * from './_aqa-chem-c01-helpers.mjs';
import { C, t, tc, circ, line, rect } from './_aqa-chem-c01-helpers.mjs';
// Horizontal energy level (short thick bar) with label above/below. Returns svg string.
export const level = (x1, x2, y, col = C.ink, w = 5) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
export { circ, line, rect, t, tc, C };
