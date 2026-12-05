// Helpers for the OCR A Level Business (H431) figure scripts: product-life-cycle ... services-production-process (own file).
export * from './_aqa-a-business-helpers.mjs';
export const fmt = (n) => n.toLocaleString('en-GB');
export const pct = (a, b) => ((b / a - 1) * 100);
export const sgn = (v, d = 1) => (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(d);
export function same(a, b, label) { if (Math.abs(a - b) > 1e-9) throw new Error(`Mismatch ${label}: ${a} vs ${b}`); }
