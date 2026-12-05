// Cambridge IGCSE Mathematics 0580 functions: the notes' mapping diagram for f(x) = 4x - 1, domain {-1, 0, 1, 2}.
import { C, S, fig, t, conn, ck, steps, line } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'igcse-mathematics-0580-functions';
export const needles = ['f(x) = 4x - 1', '−1 → −5'];
const f = (x) => 4 * x - 1;
const dom = [-1, 0, 1, 2], ran = dom.map(f);
ck(ran.join(','), [-5, -1, 3, 7].join(','));
const o = [];
const ys = [190, 270, 350, 430], xl = 190, xr = 560;
const el = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#ffffff" stroke="${C.tealDark}" stroke-width="3"/>`;
o.push(el(xl, 310, 90, 190), el(xr, 310, 90, 190));
o.push(t(xl, 112, 'domain', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(xr, 112, 'range', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t((xl + xr) / 2, 150, 'f(x) = 4x − 1', { size: 21, weight: 700, anchor: 'middle', fill: C.rust }));
dom.forEach((d, i) => {
  o.push(conn([xl + 28, ys[i]], [xr - 28, ys[i]], { col: C.rust, w: 3.5, marker: 'ahR', r1: 8 }));
  o.push(t(xl, ys[i] + 8, String(d).replace('-', '−'), { size: 24, weight: 700, anchor: 'middle' }));
  o.push(t(xr, ys[i] + 8, String(ran[i]).replace('-', '−'), { size: 24, weight: 700, anchor: 'middle' }));
});
o.push(steps(690, 200, 190, 'Arrows', [['−1 → −5', {}], ['0 → −1', {}], ['1 → 3', {}], ['2 → 7', {}]], { size: 19 }).svg);
o.push(t(450, 548, 'Each input has exactly one arrow leaving it: that is what makes the rule a function.', { size: 16, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-mapping-diagram', '### Mapping diagrams, domain and range',
  S(580, 'A mapping diagram for f(x) = 4x − 1', o.join('\n')),
  'A mapping diagram for f(x) = 4x − 1. The domain {−1, 0, 1, 2} on the left maps by arrows to the range {−5, −1, 3, 7} on the right: −1 to −5, 0 to −1, 1 to 3 and 2 to 7.',
  'Mapping diagram for f(x) = 4x − 1 with domain {−1, 0, 1, 2}: the arrows go −1 → −5, 0 → −1, 1 → 3 and 2 → 7.')];
