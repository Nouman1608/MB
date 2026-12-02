// Edexcel IGCSE Mathematics A (4MA1) 2.2: turning points read from the completed square (the three forms in the notes' table).
import { assert, C, svg, t, line, panel, polyline, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-algebraic-manipulation';

const specs = [
  { head: 'y = (x − 3)² + 5', f: (x) => (x - 3) ** 2 + 5, xr: [-1, 7], yr: [-2, 22], tp: [3, 5], foot: ['turning point (3, 5)', 'minimum value 5 at x = 3'], col: C.tealDark },
  { head: 'y = 15 − 2(x − 2)²', f: (x) => 15 - 2 * (x - 2) ** 2, xr: [-1, 5], yr: [-5, 17], tp: [2, 15], foot: ['turning point (2, 15)', 'maximum value 15 at x = 2'], col: C.rust },
  { head: 'y = (x + 4)² − 13', f: (x) => (x + 4) ** 2 - 13, xr: [-9, 1], yr: [-16, 16], tp: [-4, -13], foot: ['turning point (−4, −13)', 'minimum value −13 at x = −4'], col: C.blue },
];
const o = [];
const pw = 270, gap = 15, top = 120, ph = 400;
specs.forEach((s, i) => {
  const px = 20 + i * (pw + gap);
  assert.equal(s.f(s.tp[0]), s.tp[1]);
  for (const x of s.xr) assert.ok(s.f(x) > s.yr[0] && s.f(x) < s.yr[1]);
  assert.ok(s.tp[1] > s.yr[0] && s.tp[1] < s.yr[1]);
  o.push(panel(px, top, pw, ph));
  o.push(t(px + pw / 2, top + 36, s.head, { size: 21, weight: 700, anchor: 'middle', fill: s.col }));
  const gx0 = px + 20, gx1 = px + pw - 20, gy0 = top + 62, gy1 = top + 310;
  const X = (x) => gx0 + ((x - s.xr[0]) / (s.xr[1] - s.xr[0])) * (gx1 - gx0);
  const Y = (y) => gy1 - ((y - s.yr[0]) / (s.yr[1] - s.yr[0])) * (gy1 - gy0);
  o.push(line(gx0, Y(0), gx1, Y(0), C.muted, 2), line(X(0), gy0, X(0), gy1, C.muted, 2));
  o.push(t(gx1 + 5, Y(0) + 5, 'x', { size: 16, fill: C.muted }), t(X(0) + 8, gy0 + 8, 'y', { size: 16, fill: C.muted }));
  const pts = [];
  for (let k = 0; k <= 80; k++) { const x = s.xr[0] + ((s.xr[1] - s.xr[0]) * k) / 80; pts.push([X(x), Y(s.f(x))]); }
  o.push(polyline(pts, s.col, 4));
  o.push(`<circle cx="${X(s.tp[0])}" cy="${Y(s.tp[1])}" r="9" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(t(px + pw / 2, top + 345, s.foot[0], { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(px + pw / 2, top + 373, s.foot[1], { size: 17, anchor: 'middle', fill: s.col }));
});
o.push(t(W / 2, 556, 'The sign inside the bracket is the opposite of the x-coordinate: (x + 4)² is smallest when x = −4.', { size: 17, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-completed-square-turning-points', '## Higher tier only',
  svg(W, 590, 'Reading the completed square (Higher)', o.join('\n')),
  'Three parabolas with their turning points marked: y = (x − 3)² + 5 has a minimum at (3, 5), y = 15 − 2(x − 2)² has a maximum at (2, 15) and y = (x + 4)² − 13 has a minimum at (−4, −13).',
  'Higher tier only: the turning point of a completed-square form, read from the bracket and the constant.')];
