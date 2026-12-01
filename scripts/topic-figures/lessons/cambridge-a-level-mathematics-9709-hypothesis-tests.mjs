// Figure for Cambridge A Level Mathematics 9709, 6.5 Hypothesis tests: critical z values (the notes' table), one-tailed and two-tailed.
import { svg, panel, t, C } from '../style.mjs';
import { dash, rect } from '../shapes.mjs';
import { W, frame, curve, area, phi, PhiInv, near } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-hypothesis-tests';

const hAxis = (g) => `<line x1="${g.X(-3.5)}" y1="${g.Y(0)}" x2="${g.X(3.5)}" y2="${g.Y(0)}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>` + t(g.X(3.5), g.Y(0) + 40, 'z', { size: 18, weight: 700, anchor: 'end' });

function critical() {
  // the notes' table, recomputed: one-tailed z = PhiInv(1 - a), two-tailed z = PhiInv(1 - a/2)
  const table = [[10, '1.282', '1.645'], [5, '1.645', '1.960'], [2, '2.054', '2.326'], [1, '2.326', '2.576']];
  for (const [a, one, two] of table) {
    if (PhiInv(1 - a / 100).toFixed(3) !== one) throw new Error(`one-tailed ${a}% should be ${one}`);
    if (PhiInv(1 - a / 200).toFixed(3) !== two) throw new Error(`two-tailed ${a}% should be ${two}`);
  }
  const z1 = PhiInv(0.95), z2 = PhiInv(0.975);
  near(z1, 1.645, 5e-4); near(z2, 1.96, 5e-4);
  const o = [];
  const mk = (x0, title) => {
    const g = frame(x0, 330, 340, 170, -3.5, 3.5, 0, 0.42);
    o.push(panel(x0 - 30, 112, 400, 270, '#ffffff'));
    o.push(t(x0 + 170, 146, title, { size: 20, weight: 700, anchor: 'middle' }));
    return g;
  };
  // left: one-tailed 5%
  const gL = mk(60, 'One-tailed test at 5%');
  o.push(area(gL, phi, () => 0, z1, 3.5, C.rust, { opacity: 0.6 }));
  o.push(curve(gL, phi, -3.5, 3.5, { stroke: C.blue, w: 4.5 }));
  o.push(hAxis(gL));
  o.push(dash(gL.X(z1), gL.Y(0), gL.X(z1), gL.Y(phi(z1)) - 16, C.rust, 2.5));
  o.push(t(gL.X(z1), gL.Y(0) + 24, '1.645', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(gL.X(2.45), gL.Y(0.13), '5%', { size: 18, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(gL.X(0), gL.Y(0) + 24, '0', { size: 16, anchor: 'middle' }));
  // right: two-tailed 5%
  const gR = mk(480, 'Two-tailed test at 5%');
  o.push(area(gR, phi, () => 0, z2, 3.5, C.rust, { opacity: 0.6 }));
  o.push(area(gR, phi, () => 0, -3.5, -z2, C.rust, { opacity: 0.6 }));
  o.push(curve(gR, phi, -3.5, 3.5, { stroke: C.blue, w: 4.5 }));
  o.push(hAxis(gR));
  o.push(dash(gR.X(z2), gR.Y(0), gR.X(z2), gR.Y(phi(z2)) - 16, C.rust, 2.5));
  o.push(dash(gR.X(-z2), gR.Y(0), gR.X(-z2), gR.Y(phi(z2)) - 16, C.rust, 2.5));
  o.push(t(gR.X(z2), gR.Y(0) + 24, '1.960', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(gR.X(-z2), gR.Y(0) + 24, '−1.960', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(gR.X(2.75), gR.Y(0.14), '2.5%', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(gR.X(-2.75), gR.Y(0.14), '2.5%', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(gR.X(0), gR.Y(0) + 24, '0', { size: 16, anchor: 'middle' }));
  // table
  const ty = 416, rh = 40, cols = [90, 330, 570];
  o.push(rect(60, ty, 780, rh, C.tealLight, C.panelEdge, 2, 8));
  ['Significance level', 'One-tailed', 'Two-tailed'].forEach((h, i) => o.push(t(cols[i] + (i ? 80 : 0), ty + 27, h, { size: 18, weight: 700, anchor: i ? 'middle' : 'start' })));
  table.forEach(([a, one, two], r) => {
    const y = ty + rh * (r + 1);
    o.push(rect(60, y, 780, rh, '#ffffff', C.panelEdge, 2, 0));
    o.push(t(cols[0], y + 27, `${a}%`, { size: 18, weight: 700 }));
    o.push(t(cols[1] + 80, y + 27, one, { size: 18, anchor: 'middle', fill: a === 5 ? C.rust : C.ink, weight: a === 5 ? 700 : 400 }));
    o.push(t(cols[2] + 80, y + 27, two, { size: 18, anchor: 'middle', fill: a === 5 ? C.rust : C.ink, weight: a === 5 ? 700 : 400 }));
  });
  return svg(W, ty + rh * 5 + 40, 'Critical z values for a test', o.join('\n'));
}

export const figures = [
  { name: '01-critical-z-values', after: '## A large-sample test for a mean', svg: critical(),
    alt: 'Two normal curves. The first shades the upper 5 percent tail beyond z equals 1.645 for a one-tailed test at 5 percent. The second shades 2.5 percent in each tail, beyond minus 1.960 and 1.960, for a two-tailed test at 5 percent. A table gives the one-tailed and two-tailed critical values at 10, 5, 2 and 1 percent: 1.282 and 1.645, 1.645 and 1.960, 2.054 and 2.326, 2.326 and 2.576.',
    caption: 'Critical z values: at 5% the one-tailed value is 1.645 and the two-tailed value is 1.960.' },
];
