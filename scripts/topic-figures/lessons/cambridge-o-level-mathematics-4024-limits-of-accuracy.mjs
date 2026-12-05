// Cambridge O Level Mathematics 4024 limits of accuracy: bounds of 7 m (nearest metre) and 4.3 kg (1 d.p.) on number lines (notes table).
import { assert, C, svg, panel, t, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-limits-of-accuracy';
export const notesAfter = '## Bounds of a rounded value';
export const needles = ['6.5', '7.5', '4.25', '4.35'];

const bounds = (v, unit) => [v - unit / 2, v + unit / 2];
const [l1, u1] = bounds(7, 1), [l2, u2] = bounds(4.3, 0.1);
assert.ok(near(l1, 6.5) && near(u1, 7.5) && near(l2, 4.25) && near(u2, 4.35));
const o = [];
const line = (y, lo, hi, ticks, val, label, lowB, upB, unitTxt) => {
  const x0 = 110, x1 = 790, X = (v) => x0 + ((v - lo) / (hi - lo)) * (x1 - x0);
  o.push(t(60, y - 92, label, { size: 22, weight: 700 }));
  o.push(`<line x1="${x0 - 20}" y1="${y}" x2="${x1 + 20}" y2="${y}" stroke="${C.ink}" stroke-width="3"/>`);
  ticks.forEach((v) => { o.push(`<line x1="${X(v)}" y1="${y - 8}" x2="${X(v)}" y2="${y + 8}" stroke="${C.ink}" stroke-width="2.5"/>`); o.push(t(X(v), y + 34, String(v), { size: 17, anchor: 'middle', fill: C.muted })); });
  // shaded interval, included lower bound (filled), excluded upper bound (open)
  o.push(`<rect x="${X(lowB)}" y="${y - 7}" width="${X(upB) - X(lowB)}" height="14" fill="${C.mustard}" stroke="none"/>`);
  o.push(`<circle cx="${X(lowB)}" cy="${y}" r="10" fill="${C.ink}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<circle cx="${X(upB)}" cy="${y}" r="10" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<line x1="${X(val)}" y1="${y - 40}" x2="${X(val)}" y2="${y - 12}" stroke="${C.rust}" stroke-width="3.5"/>`);
  o.push(t(X(val), y - 48, String(val), { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(X(lowB), y - 22 - 0, '', {}));
  o.push(t(X(lowB), y + 64, `lower bound ${lowB}`, { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(X(upB), y + 64, `upper bound ${upB}`, { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t((X(lowB) + X(upB)) / 2 - 0, y + 94, unitTxt, { size: 19, weight: 700, anchor: 'middle', fill: C.olive }));
};
line(240, 6, 8, [6, 6.5, 7, 7.5, 8], 7, '7 m, to the nearest metre', 6.5, 7.5, '6.5 ≤ x &lt; 7.5');
line(500, 4.2, 4.4, [4.2, 4.25, 4.3, 4.35, 4.4], 4.3, '4.3 kg, to 1 decimal place', 4.25, 4.35, '4.25 ≤ x &lt; 4.35');
o.push(`<circle cx="100" cy="640" r="9" fill="${C.ink}"/>` + t(120, 646, 'included (lower bound)', { size: 17 }));
o.push(`<circle cx="400" cy="640" r="9" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>` + t(420, 646, 'not included (upper bound)', { size: 17 }));
export const figures = [fig('01-bounds-of-a-rounded-value', '## Bounds of a rounded value',
  svg(W, 700, 'Bounds of a rounded value', o.join('\n'), 'Subtract and add half the rounding unit'),
  'Two number lines. For 7 m to the nearest metre the interval runs from the lower bound 6.5, included, to the upper bound 7.5, not included. For 4.3 kg to 1 decimal place it runs from 4.25, included, to 4.35, not included.',
  '7 m to the nearest metre lies in 6.5 ≤ x < 7.5, and 4.3 kg to 1 decimal place lies in 4.25 ≤ x < 4.35: subtract and add half the rounding unit.')];
