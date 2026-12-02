// Edexcel IGCSE Mathematics A (4MA1) 1.8 C: error intervals from the notes' bounds table (4.6 kg to 1 d.p.; 70 cm to the nearest 10 cm).
import { assert, C, svg, t, line, panel, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-degree-of-accuracy';

const o = [];
function numberLine(top, head, lo, mid, hi, unit, ticks, fmt, ineq) {
  assert.ok(Math.abs(lo - (mid - unit / 2)) < 1e-9 && Math.abs(hi - (mid + unit / 2)) < 1e-9);
  o.push(panel(40, top, 820, 225));
  o.push(t(450, top + 38, head, { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const x0 = 110, x1 = 790, y = top + 135;
  const span = ticks[ticks.length - 1] - ticks[0];
  const X = (v) => x0 + ((v - ticks[0]) / span) * (x1 - x0);
  o.push(line(x0 - 20, y, x1 + 20, y, C.ink, 3));
  for (const v of ticks) { o.push(line(X(v), y - 8, X(v), y + 8, C.ink, 3)); o.push(t(X(v), y + 34, fmt(v), { size: 17, anchor: 'middle', fill: C.muted })); }
  o.push(line(X(lo), y, X(hi), y, C.rust, 8));
  o.push(`<circle cx="${X(lo)}" cy="${y}" r="10" fill="${C.rust}" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(`<circle cx="${X(hi)}" cy="${y}" r="10" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<circle cx="${X(mid)}" cy="${y}" r="6" fill="${C.ink}"/>`);
  o.push(t(X(lo), y - 26, fmt(lo), { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(X(hi), y - 26, fmt(hi), { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(X(mid), y - 26, fmt(mid), { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(X(lo), y + 62, 'lower bound (included)', { size: 15, anchor: 'end', fill: C.muted }));
  o.push(t(X(hi), y + 62, 'upper bound (not included)', { size: 15, anchor: 'start', fill: C.muted }));
  o.push(t(450, top + 74, ineq, { size: 24, weight: 700, anchor: 'middle' }));
}
const r2 = (v) => String(+v.toFixed(2));
numberLine(115, '4.6 kg to 1 d.p.: unit 0.1, half-unit 0.05', 4.55, 4.6, 4.65, 0.1, [4.5, 4.55, 4.6, 4.65, 4.7], r2, '4.55 ≤ m &lt; 4.65');
numberLine(355, '70 cm to the nearest 10 cm: unit 10, half-unit 5', 65, 70, 75, 10, [60, 65, 70, 75, 80], (v) => String(v), '65 ≤ l &lt; 75');
o.push(t(450, 612, 'Bounds = rounded value ± half the rounding unit. The upper bound is written 4.65, not 4.649.', { size: 16, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-error-intervals', '## Upper and lower bounds (1.8 C)',
  svg(W, 640, 'Bounds and error intervals', o.join('\n')),
  'Two number lines. The first shows 4.6 kg to 1 decimal place with a filled dot at 4.55 and an open dot at 4.65, so 4.55 ≤ m < 4.65. The second shows 70 cm to the nearest 10 cm with a filled dot at 65 and an open dot at 75, so 65 ≤ l < 75.',
  'Error intervals LB ≤ x < UB: 4.6 kg to 1 d.p. lies in 4.55 ≤ m < 4.65, and 70 cm to the nearest 10 cm lies in 65 ≤ l < 75.')];
