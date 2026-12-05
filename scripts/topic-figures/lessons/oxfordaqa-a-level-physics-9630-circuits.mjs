import { C, svg, panel, t, line, poly, arrow, rt, resH, resV, cellV, jn, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-circuits');
export { slug, figures };

{
  const I = (x1, y1, x2, y2) => arrow(x1, y1, x2, y2, { color: C.rust, marker: 'ahR', w: 4 });
  let b = panel(30, 100, 410, 440) + panel(460, 100, 410, 440);
  b += t(235, 140, 'Series', { size: 22, weight: 700, anchor: 'middle' }) + t(665, 140, 'Parallel', { size: 22, weight: 700, anchor: 'middle' });
  // series loop: cell on the left wire (long plate = positive on top)
  const x0 = 90, x1 = 390, y0 = 220, y1 = 390;
  b += poly([[x0, 304], [x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, 318]], C.ink, 3);
  b += cellV(x0, 311);
  b += resH(180, y0, 70, 28) + resH(300, y0, 70, 28);
  b += rt(180, y0 - 26, 'R_{1}', { size: 19, weight: 700, anchor: 'middle' }) + rt(300, y0 - 26, 'R_{2}', { size: 19, weight: 700, anchor: 'middle' });
  b += I(228, y0, 256, y0) + I(x1, 285, x1, 325) + I(240, y1, 200, y1);
  b += t(240, y0 + 30, 'I', { size: 19, weight: 700, anchor: 'middle', fill: C.rust }) + t(x1 - 18, 312, 'I', { size: 19, weight: 700, anchor: 'end', fill: C.rust }) + t(220, y1 + 30, 'I', { size: 19, weight: 700, anchor: 'middle', fill: C.rust });
  b += t(235, 440, 'Same current through each', { size: 18, weight: 700, anchor: 'middle' });
  b += rt(235, 472, 'pds add: V = V_{1} + V_{2}', { size: 18, anchor: 'middle' });
  b += rt(235, 504, 'R_{T} = R_{1} + R_{2}', { size: 18, anchor: 'middle' });
  // parallel: cell on the left wire, two branches
  const a0 = 520, ya = 200, yb = 390, xa = 640, xb = 780;
  b += poly([[a0, 304], [a0, ya], [xb, ya], [xb, yb], [a0, yb], [a0, 318]], C.ink, 3);
  b += line(xa, ya, xa, yb, C.ink, 3);
  b += cellV(a0, 311);
  b += resV(xa, 295, 70, 28) + resV(xb, 295, 70, 28);
  b += jn(xa, ya) + jn(xa, yb);
  b += rt(xa + 24, 301, 'R_{1}', { size: 19, weight: 700 }) + rt(xb - 24, 301, 'R_{2}', { size: 19, weight: 700, anchor: 'end' });
  b += I(556, ya, 596, ya) + I(xa, 225, xa, 255) + I(xb, 225, xb, 255);
  b += rt(576, ya - 14, 'I', { size: 19, weight: 700, anchor: 'middle', fill: C.rust });
  b += rt(xa + 20, 246, 'I_{1}', { size: 19, weight: 700, fill: C.rust }) + rt(xb - 20, 246, 'I_{2}', { size: 19, weight: 700, fill: C.rust, anchor: 'end' });
  b += rt(665, 440, 'Current splits: I = I_{1} + I_{2}', { size: 18, weight: 700, anchor: 'middle' });
  b += t(665, 472, 'Same pd across each branch', { size: 18, anchor: 'middle' });
  b += rt(665, 504, '1/R_{T} = 1/R_{1} + 1/R_{2}', { size: 18, anchor: 'middle' });
  add('01-series-parallel',
    svg(900, 570, 'Series and parallel at a glance', b),
    'Two circuit diagrams, each with a cell and two resistors R1 and R2. Series: one loop, the same current I flows through each resistor, the pds add, and RT equals R1 plus R2. Parallel: the current I from the cell splits into I1 and I2 in the two branches, I equals I1 plus I2, the same pd is across each branch, and 1 over RT equals 1 over R1 plus 1 over R2. Conventional current arrows leave the positive (long plate) side of the cell.',
    'Resistors in series share one current and their pds add; resistors in parallel share the same pd and their branch currents add.',
    '## The two conservation laws');
}
