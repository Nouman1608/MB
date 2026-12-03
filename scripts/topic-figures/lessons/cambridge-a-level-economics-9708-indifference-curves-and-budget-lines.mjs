// Cambridge A Level Economics 9708, 7.2 Indifference curves and budget lines: substitution and income effects of a price rise.
// Numbers are the lesson's Worked example 2: income 200, Py = 2, Px rises from 4 to 5, half of income spent on each good (U = XY).
import { C, svg, axes, poly, sample, line, dash, dot, cap, t, panel, arr } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-indifference-curves-and-budget-lines';

function effects() {
  const o = [];
  const x0 = 90, y0 = 540, sx = 10.5, sy = 3.4;
  const X = (v) => x0 + v * sx, Y = (v) => y0 - v * sy;
  o.push(axes(x0, y0, 580, 410, 'Good X', 'Good Y'));
  o.push(t(x0 - 10, Y(100) + 6, '100', { size: 15, anchor: 'end' }));
  o.push(t(X(40), y0 + 18, '40', { size: 14, anchor: 'middle' }));
  o.push(t(X(50), y0 + 18, '50', { size: 14, anchor: 'middle' }));
  // indifference curves U = XY
  o.push(poly(sample((x) => Y(1250 / x), 12, 50, 50).map(([x, y]) => [X(x), y]), C.tealDark, 4.5));
  o.push(poly(sample((x) => Y(1000 / x), 10, 45, 50).map(([x, y]) => [X(x), y]), C.olive, 4.5));
  o.push(cap(X(50) + 6, Y(25) + 6, 'IC1', C.tealDark, 18));
  o.push(cap(X(45) + 6, Y(22.2) + 6, 'IC2', C.olive, 18));
  // budget lines
  o.push(line(X(0), Y(100), X(50), Y(0), C.blue, 4));
  o.push(cap(X(50) + 6, Y(0) - 8, 'BL1', C.blue, 18));
  o.push(line(X(0), Y(100), X(40), Y(0), C.rust, 4));
  o.push(cap(X(35), Y(10) + 6, 'BL2', C.rust, 18, 'end'));
  o.push(dash(X(0), Y(111.8), X(44.72), Y(0), C.ink, 2.5));
  o.push(cap(X(2), Y(111.8) + 4, 'BLc', C.ink, 18));
  // points
  const pts = [['A', 25, 50, 12, -12, 'start'], ['B', 22.36, 55.9, 8, -22, 'start'], ['C', 20, 50, -14, 26, 'end']];
  pts.forEach(([n, x, y, dx, dy, an]) => {
    o.push(dot(X(x), Y(y), C.mustard, 8));
    o.push(t(X(x) + dx, Y(y) + dy, n, { size: 20, weight: 700, anchor: an }));
  });
  // side panel
  o.push(panel(690, 150, 190, 330, '#fff', C.panelEdge));
  const L = [
    ['Price of X rises', C.ink, 700], ['BL1 pivots in to BL2.', C.ink, 400], ['', C.ink, 400],
    ['BLc: parallel to BL2,', C.ink, 400], ['tangent to IC1 at B.', C.ink, 400], ['', C.ink, 400],
    ['A to B: substitution', C.tealDark, 700], ['effect, -2.64', C.tealDark, 700], ['', C.ink, 400],
    ['B to C: income', C.olive, 700], ['effect, -2.36', C.olive, 700], ['', C.ink, 400],
    ['A to C: price effect,', C.rust, 700], ['-5 units of X', C.rust, 700],
  ];
  L.forEach(([s, f, w], i) => s && o.push(t(704, 180 + i * 22.5, s, { size: 14.5, weight: w, fill: f })));
  o.push(t(450, 604, 'X is a normal good: both effects reduce the quantity of X (A = 25, B = 22.36, C = 20).', { size: 16, anchor: 'middle', fill: C.muted }));
  return svg(900, 630, 'Splitting a price rise into two effects', o.join('\n'));
}

export const figures = [
  { name: '01-price-rise-effects', after: '### Worked example 2: a normal good', svg: effects(),
    alt: 'Indifference curve diagram. Budget line BL1 touches IC1 at A (25 of X). After the price of X rises the budget line pivots in to BL2, touching lower curve IC2 at C (20 of X). A dashed line BLc, parallel to BL2 and tangent to IC1, touches at B (22.36 of X). A to B is the substitution effect of minus 2.64, B to C the income effect of minus 2.36, and A to C the price effect of minus 5.',
    caption: 'BLc is parallel to BL2 and tangent to IC1: A to B is the substitution effect, B to C the income effect.' },
];
