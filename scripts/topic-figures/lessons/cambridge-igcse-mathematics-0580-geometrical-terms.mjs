// Cambridge IGCSE Mathematics 0580 geometrical terms: the notes' quadrilateral family (square, rectangle, rhombus, parallelogram; trapezium, kite).
import { C, S, fig, t, poly, conn, dist, near, ck, key, panel, fits, angAt } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-geometrical-terms';
export const needles = ['Every square is a rectangle', 'Kite'];
// shapes in a 76 x 60 box (points relative to the box centre)
const sq = [[-28, -28], [28, -28], [28, 28], [-28, 28]];
const rect = [[-36, -22], [36, -22], [36, 22], [-36, 22]];
const rh = [[0, -30], [36, 0], [0, 30], [-36, 0]];
const par = [[-30, 22], [18, 22], [38, -22], [-10, -22]];
const trap = [[-38, 22], [38, 22], [20, -22], [-12, -22]];
const kite = [[0, -32], [24, -6], [0, 32], [-24, -6]];
// verify defining features
const len = (a, b) => dist(a, b);
near(len(sq[0], sq[1]), len(sq[1], sq[2]), 1e-9); near(angAt(sq[0], sq[3], sq[1]), 90, 1e-9);
near(len(rect[0], rect[1]), len(rect[2], rect[3]), 1e-9); ck(len(rect[0], rect[1]) !== len(rect[1], rect[2]) ? 1 : 0, 1);
[0, 1, 2, 3].forEach((i) => near(len(rh[i], rh[(i + 1) % 4]), len(rh[0], rh[1]), 1e-9));
near(len(par[0], par[1]), len(par[2], par[3]), 1e-9); near(len(par[1], par[2]), len(par[3], par[0]), 1e-9);
near(par[1][1] - par[0][1], 0, 1e-9); near(par[2][1] - par[3][1], 0, 1e-9); // 1st pair parallel (horizontal); 2nd pair equal slope:
near((par[2][0] - par[1][0]) / (par[2][1] - par[1][1]), (par[3][0] - par[0][0]) / (par[3][1] - par[0][1]), 1e-9);
near(trap[0][1], trap[1][1], 1e-9); near(trap[2][1], trap[3][1], 1e-9); ck(len(trap[0], trap[3]) !== len(trap[1], trap[2]) ? 1 : 0, 0 + (Math.abs(len(trap[0], trap[3]) - len(trap[1], trap[2])) > 1e-9 ? 1 : 0));
near(len(kite[0], kite[1]), len(kite[0], kite[3]), 1e-9); near(len(kite[2], kite[1]), len(kite[2], kite[3]), 1e-9);
ck(len(kite[0], kite[1]) !== len(kite[2], kite[1]) ? 1 : 0, 1);
const W2 = 280, H2 = 112;
const o = [];
const node = (cx, cy, name, pts, lines, fill) => {
  let s = `<rect x="${cx - W2 / 2}" y="${cy - H2 / 2}" width="${W2}" height="${H2}" rx="14" fill="${fill}" stroke="${C.tealDark}" stroke-width="2.5"/>`;
  s += poly(pts.map((p) => [cx - W2 / 2 + 44 + p[0], cy + p[1]]), '#ffffff', C.ink, 3);
  s += t(cx - W2 / 2 + 90, cy - 22, name, { size: 21, weight: 700, fill: C.tealDark });
  lines.forEach((l, i) => { s += t(cx - W2 / 2 + 90, cy + 2 + i * 22, fits(l, 15, W2 - 96), { size: 15 }); });
  return s;
};
const R1 = 190, R2 = 335, R3 = 480, R4 = 640;
o.push(node(450, R1, 'Square', sq, ['4 equal sides,', '4 right angles'], C.tealLight));
o.push(node(270, R2, 'Rectangle', rect, ['4 right angles,', 'opposite sides equal'], C.tealLight));
o.push(node(630, R2, 'Rhombus', rh, ['4 equal sides,', 'opposite sides parallel'], C.tealLight));
o.push(node(450, R3, 'Parallelogram', par, ['2 pairs of parallel', 'sides, opposite', 'sides equal'], C.tealLight));
o.push(node(290, R4, 'Trapezium', trap, ['1 pair of', 'parallel sides'], C.cream));
o.push(node(610, R4, 'Kite', kite, ['2 pairs of equal', 'adjacent sides'], C.cream));
const dn = (x1, y1, x2, y2) => conn([x1, y1 + H2 / 2], [x2, y2 - H2 / 2], { col: C.tealDark, w: 3, marker: 'ahT', r1: 2 });
o.push(dn(450, R1, 270, R2), dn(450, R1, 630, R2), dn(270, R2, 450, R3), dn(630, R2, 450, R3));
o.push(key(40, 112, [[C.tealLight, 'one family: an arrow means "is also a"'], [C.cream, 'other special quadrilaterals']], { size: 16 }));
o.push(t(450, 746, 'Every square is a rectangle and a rhombus; every rectangle and rhombus is a parallelogram.', { size: 16, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-quadrilateral-family', '## Quadrilaterals: families and the most precise name',
  S(780, 'The special quadrilaterals and their family', o.join('\n')),
  'A family diagram of special quadrilaterals. A square has arrows to a rectangle and a rhombus, and each of those has an arrow to a parallelogram. A trapezium and a kite are shown separately. Each shape is drawn with its defining features from the notes.',
  'Every square is a rectangle and a rhombus; every rectangle and rhombus is a parallelogram. The trapezium and kite are also special quadrilaterals. Always give the most precise name.')];
