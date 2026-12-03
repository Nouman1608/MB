// Figure for Edexcel IAL Maths YMA01 M1, Moments: the notes' tilting example (plank, 30 kg, 8 m, man of 75 kg beyond D).
import { C, W, fig, eq, t, arrow, line, dot, rect, poly, halo, dash } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-m1-moments';

function tilting() {
  // Plank 8 m, supports 2 m from each end; weight at midpoint (4 m); D at 6 m; man y beyond D.
  const L = 8, D = 6, mid = 4;
  eq(mid, 4); eq(D - mid, 2);
  const y = (30 * 2) / 75; eq(y, 0.8);
  const x0 = 110, sc = 85, yp = 300; // plank top edge y
  const X = (m) => x0 + m * sc;
  const o = [];
  // plank
  o.push(rect(X(0), yp, L * sc, 22, C.cream, C.ink, 3, 3));
  // supports
  const tri = (m) => poly([[X(m), yp + 22], [X(m) - 22, yp + 70], [X(m) + 22, yp + 70]], C.ink, 3, C.tealLight);
  o.push(tri(2), tri(D));
  o.push(line(X(0) - 20, yp + 70, X(L) + 40, yp + 70, C.rockDark, 3));
  // plank weight
  o.push(arrow(X(mid), yp + 30, X(mid), yp + 130, { w: 4, marker: 'ahR', color: C.rust }));
  o.push(t(X(mid), yp + 160, '30g', { size: 22, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(X(mid), yp + 186, 'plank weight, at the midpoint', { size: 16, anchor: 'middle', fill: C.muted }));
  // man and dimensions
  const xm = D + y;
  const dyy = yp - 150;
  o.push(arrow(X(xm), dyy, X(xm), yp - 4, { w: 4, marker: 'ahR', color: C.rust }));
  o.push(t(X(xm) + 16, yp - 70, '75g', { size: 22, weight: 700, fill: C.rust }));
  o.push(arrow(X(D), yp + 130, X(D), yp + 76, { w: 4, marker: 'ahT', color: C.tealDark }));
  o.push(t(X(D), yp + 156, 'reaction at D', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(X(2), yp + 100, 'other support:', { size: 18, anchor: 'middle', fill: C.tealDark, weight: 700 }));
  o.push(t(X(2), yp + 124, 'reaction = 0', { size: 18, anchor: 'middle', fill: C.tealDark, weight: 700 }));
  const dim = (a, b, lab) => line(X(a), dyy, X(b), dyy, C.muted, 2) + line(X(a), dyy - 8, X(a), dyy + 8, C.muted, 2) + line(X(b), dyy - 8, X(b), dyy + 8, C.muted, 2) + t((X(a) + X(b)) / 2, dyy - 14, lab, { size: 18, anchor: 'middle', weight: 700 });
  o.push(dash(X(mid), dyy, X(mid), yp, C.muted, 1.5), dash(X(D), dyy, X(D), yp, C.muted, 1.5));
  o.push(dim(mid, D, '2 m'), dim(D, xm, '').replace(/<text[^]*<\/text>/, '') + t(X(D) + 8, dyy - 14, 'y = 0.8 m', { size: 18, weight: 700 }));
  o.push(t(60, 570, 'Plank: mass 30 kg, length 8 m, supports 2 m from each end. Man: mass 75 kg.', { size: 18 }));
  o.push(t(60, 604, 'On the point of tilting about D, the other reaction is zero. Moments about D:', { size: 18 }));
  o.push(t(60, 638, '30g(2) = 75g(y), so y = 0.8 m beyond D.', { size: 20, weight: 700, fill: C.tealDark }));
  return fig(670, 'On the point of tilting about D', o.join('\n'));
}

export const figures = [
  { name: '01-tilting-about-d', after: '## Worked example 2: on the point of tilting', svg: tilting(),
    alt: 'A uniform plank of mass 30 kg and length 8 m rests on two supports, each 2 m from an end. A man of mass 75 kg stands a distance y beyond the right-hand support D. On the point of tilting about D the other reaction is zero, and moments about D give 30g times 2 equals 75g times y, so y is 0.8 m.',
    caption: 'On the point of tilting about D the other reaction is zero: 30g(2) = 75g(y), so the man is 0.8 m beyond D.' },
];
