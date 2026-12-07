// IB AA 5.11: area between y = x^3 and y = 4x (three crossings); the single signed integral cancels to 0.
import { C, S, ibfig, t, line, dot, halo, steps, ck, near, curve, frame, area, key } from './_ib-aa-helpers.mjs';
import { simpson } from './_ib-aa-c5b.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-5-11';
const cub = (x) => x ** 3, lin = (x) => 4 * x;
for (const r of [-2, 0, 2]) ck(cub(r), lin(r));
ok2(cub(-1) > lin(-1)); ok2(lin(1) > cub(1)); // top on (-2,0) is the cubic, on (0,2) the line
function ok2(c) { if (!c) throw new Error('top/bottom wrong'); }
const A1 = simpson((x) => cub(x) - lin(x), -2, 0), A2 = simpson((x) => lin(x) - cub(x), 0, 2);
near(A1, 4, 1e-9); near(A2, 4, 1e-9);
near(simpson((x) => lin(x) - cub(x), -2, 2), 0, 1e-9); // signed value
const g = frame({ ox: 290, oy: 307, sx: 75, sy: 16, xmin: -3, xmax: 3, ymin: -12, ymax: 12, lx: 1, ly: 4 });
const { X, Y } = g;
const o = [g.base];
o.push(area(cub, -2, 0, g, C.cream, { f2g: lin }), area(lin, 0, 2, g, C.tealLight, { f2g: cub }));
o.push(g.clipped(curve(cub, -3, 3, X, Y, C.rust, { w: 4 }) + curve(lin, -3, 3, X, Y, C.blue, { w: 4 })));
for (const r of [-2, 0, 2]) o.push(dot(X(r), Y(lin(r)), C.mustard, 7));
o.push(g.labels);
o.push(halo(X(2.08), Y(10.5), 'y = x³', { size: 17, weight: 700, anchor: 'end', fill: C.rust }));
o.push(halo(X(2.15), Y(6.5), 'y = 4x', { size: 17, weight: 700, fill: C.blue }));
o.push(key(110, 100, [[C.cream, 'region on (−2, 0): area 4'], [C.tealLight, 'region on (0, 2): area 4']], { size: 15 }));
o.push(steps(565, 130, 315, 'y = x³ and y = 4x', [
  ['Meet at x = −2, 0, 2', { size: 17 }],
  ['(−2, 0): cubic on top', { size: 17 }],
  ['(0, 2): line on top', { size: 17 }],
  ['Each piece has area 4', { size: 17 }],
  ['Area = 4 + 4 = 8', { size: 18, weight: 700, fill: C.tealDark }],
  ['One integral from −2 to 2:', { size: 17 }],
  ['∫(4x − x³) dx = 0', { size: 17, weight: 700, fill: C.rust }],
], { size: 18 }).svg);
export const figures = [ibfig('01-three-crossings', '## Area between two curves',
  S(540, 'Area between curves that cross three times', o.join('\n')),
  'Graphs of y = x³ and y = 4x, meeting at x = −2, 0 and 2. The cubic is on top between −2 and 0 and the line is on top between 0 and 2. The two shaded regions each have area 4, so the total area is 8, although one integral from −2 to 2 gives 0.',
  'y = x³ and y = 4x meet at −2, 0, 2. Each shaded region has area 4, so the area is 8; the single integral from −2 to 2 cancels to 0.')];
