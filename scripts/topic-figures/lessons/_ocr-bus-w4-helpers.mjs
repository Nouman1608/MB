// Local helpers for the OCR A Level Business (H431) figure scripts (worker 4 topics).
export * from './_aqa-a-business-helpers.mjs';
export const stem = 'ocr-a-level-business-h431-';
export const fmt = (n) => n.toLocaleString('en-GB');
// Throws when a computed value differs from the printed one.
export function same(a, b, label) { if (Math.abs(a - b) > 1e-6) throw new Error(`Mismatch ${label}: ${a} vs ${b}`); }
