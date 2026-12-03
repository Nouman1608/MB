// Edexcel IGCSE Mathematics A (4MA1) 4.7: Z, F and C shapes between parallel lines (notes' "Spotting the shape" table).
import { assert, C, svg, t, line, polyline, wedge, panel, pol, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-geometrical-reasoning';

const TH = 60; // the transversal rises to the right at 60 degrees (illustrative; no value is printed)
const yU = 235, yL = 365;
const run = (yL - yU) / Math.tan((TH * Math.PI) / 180);
const o = [];
const panels = [
  { head: 'Z shape', sub: 'Alternate angles: equal', col: C.tealDark, fill: C.tealLight, kind: 'Z' },
  { head: 'F shape', sub: 'Corresponding angles: equal', col: C.olive, fill: C.cream, kind: 'F' },
  { head: 'C shape', sub: 'Co-interior angles: add to 180°', col: C.rust, fill: '#f6e2d6', kind: 'C' },
];
panels.forEach((p, i) => {
  const px = 20 + i * 295, pw = 280;
  o.push(panel(px, 120, pw, 380));
  o.push(t(px + pw / 2, 156, p.head, { size: 24, weight: 700, anchor: 'middle', fill: p.col }));
  const P1 = [px + 150, yU], P2 = [px + 150 - run, yL];
  // parallel lines with arrow marks
  for (const y of [yU, yL]) {
    o.push(line(px + 18, y, px + pw - 18, y, '#8c99a6', 3));
    const ax = px + pw - 40;
    o.push(polyline([[ax, y - 9], [ax + 12, y], [ax, y + 9]], '#8c99a6', 3));
  }
  const dT = [Math.cos((TH * Math.PI) / 180), -Math.sin((TH * Math.PI) / 180)];
  o.push(line(P2[0] - 40 * dT[0], P2[1] - 40 * dT[1], P1[0] + 55 * dT[0], P1[1] + 55 * dT[1], '#8c99a6', 3));
  const R = 38;
  let a, b;
  if (p.kind === 'Z') {
    o.push(polyline([[P1[0] - 90, yU], P1, P2, [P2[0] + 90, yL]], p.col, 7));
    a = [180, 180 + TH]; b = [0, TH]; // inside angles on opposite sides
  } else if (p.kind === 'F') {
    o.push(polyline([[P1[0] + 90, yU], P1, P2, [P2[0] + 90, yL]], p.col, 7));
    a = [0, TH]; b = [0, TH]; // same position at each crossing
  } else {
    o.push(polyline([[P1[0] + 90, yU], P1, P2, [P2[0] + 90, yL]], p.col, 7));
    a = [360 - (180 - TH), 360]; b = [0, TH]; // inside, same side
  }
  o.push(wedge(P1[0], P1[1], R, a[0], a[1], p.fill, p.col), wedge(P2[0], P2[1], R, b[0], b[1], p.fill, p.col));
  if (p.kind === 'C') assert.equal((a[1] - a[0]) + (b[1] - b[0]), 180);
  else assert.equal(a[1] - a[0], b[1] - b[0]);
  o.push(t(px + pw / 2, 448, p.sub, { size: 17, weight: 700, anchor: 'middle' }));
});
o.push(t(450, 540, 'Use these only when the lines are marked parallel. In an answer write the full reason,', { size: 16, anchor: 'middle', fill: C.muted }));
o.push(t(450, 562, 'such as “Alternate angles are equal”, not “Z angles”.', { size: 16, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-z-f-c-shapes', '## The reason bank',
  svg(W, 600, 'Spotting angle pairs between parallel lines', o.join('\n')),
  'Three pairs of parallel lines crossed by a transversal. In the Z shape the two shaded alternate angles are equal. In the F shape the two shaded corresponding angles are equal. In the C shape the two shaded co-interior angles add up to 180 degrees.',
  'A Z shape marks alternate angles (equal), an F shape marks corresponding angles (equal) and a C shape marks co-interior angles (add to 180°).')];
