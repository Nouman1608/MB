// Figure for Edexcel IAL Maths YMA01 M1, Statics of a particle: the notes' range-of-P example (5 kg, tan a = 3/4, mu = 0.5).
import { C, W, fig, eq, t, arrow, line, poly, rect, halo } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-m1-statics-of-a-particle';

function holding() {
  const g = 9.8, m = 5, mu = 0.5, sinA = 3 / 5, cosA = 4 / 5;
  eq(3 / 4, sinA / cosA);
  const R = m * g * cosA, Fmax = mu * R, w = m * g * sinA;
  eq(+R.toFixed(6), 39.2); eq(+Fmax.toFixed(6), 19.6); eq(+w.toFixed(6), 29.4);
  eq(+(w - Fmax).toFixed(6), 9.8); eq(+(w + Fmax).toFixed(6), 49);
  const u = [cosA, -sinA], n = [-sinA, -cosA]; // up the slope, away from the slope (SVG axes)
  const add = (p, v, k) => [p[0] + v[0] * k, p[1] + v[1] * k];
  const o = [];
  const panel = (top, head, sign, lines) => {
    o.push(rect(30, top, 840, 320, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(t(60, top + 38, head, { size: 21, weight: 700 }));
    const O = [90, top + 292];
    const A = add(O, u, 330);
    o.push(poly([O, [A[0], O[1]], A], C.rockDark, 3, C.sand));
    o.push(t(O[0] + 52, O[1] - 8, 'α', { size: 22, weight: 700 }));
    const P0 = add(O, u, 190), Cc = add(P0, n, 26);
    const corners = [add(add(P0, u, -26), n, 0), add(add(P0, u, 26), n, 0), add(add(P0, u, 26), n, 52), add(add(P0, u, -26), n, 52)];
    o.push(poly(corners, C.ink, 3, '#ffffff'));
    const arr = (p, v, k, col, mk) => { const q = add(p, v, k); o.push(arrow(p[0], p[1], q[0], q[1], { w: 4, color: col, marker: mk })); return q; };
    const qw = arr(Cc, [0, 1], 80, C.ink, 'ah');
    o.push(t(qw[0], qw[1] + 26, '5g', { size: 20, weight: 700, anchor: 'middle' }));
    const qR = arr(Cc, n, 80, C.tealDark, 'ahT');
    o.push(t(qR[0] - 14, qR[1] - 6, 'R', { size: 22, weight: 700, anchor: 'end', fill: C.tealDark }));
    const qP = arr(Cc, u, 110, C.rust, 'ahR');
    o.push(t(qP[0] + 8, qP[1] - 12, 'P', { size: 22, weight: 700, fill: C.rust }));
    const start = add(add(O, u, sign > 0 ? 222 : 120), n, 8);
    const qF = arr(start, u, 45 * sign, C.olive, 'ahO');
    o.push(t(sign > 0 ? qF[0] + 8 : qF[0] - 8, sign > 0 ? qF[1] + 28 : qF[1] - 12, 'F', { anchor: sign > 0 ? 'start' : 'end', size: 22, weight: 700, fill: C.olive }));
    lines.forEach((l, i) => o.push(t(500, top + 100 + i * 40, l[0], { size: l[1] ? 21 : 19, weight: l[1] ? 700 : 400, fill: l[1] ? C.tealDark : C.ink })));
  };
  panel(110, 'Least P: about to slide down, friction up the slope', 1, [['5g sin α = 29.4 N,  μR = 19.6 N'], ['P + F = 5g sin α'], ['P = 29.4 − 19.6 = 9.8 N', 1]]);
  panel(450, 'Greatest P: about to slide up, friction down the slope', -1, [['5g sin α = 29.4 N,  μR = 19.6 N'], ['P = 5g sin α + F'], ['P = 29.4 + 19.6 = 49 N', 1]]);
  o.push(t(450, 806, 'Holding force: 9.8 N ≤ P ≤ 49 N.   Diagrams are not to scale.', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  return fig(840, 'Range of a holding force P on a rough slope', o.join('\n'), '5 kg on a slope with tan α = 3/4 and μ = 0.5; P parallel to the slope');
}

export const figures = [
  { name: '01-holding-force-range', after: '## Worked example 3: the range of a holding force', svg: holding(),
    alt: 'Two force diagrams of a 5 kg block on a rough slope with tan α = 3/4, held by a force P up the slope. For the least P the block is about to slide down and friction acts up the slope: P = 29.4 − 19.6 = 9.8 N. For the greatest P it is about to slide up and friction acts down the slope: P = 29.4 + 19.6 = 49 N.',
    caption: 'A 5 kg block on a slope with tan α = 3/4 and μ = 0.5 is held by P parallel to the slope: the least P is 9.8 N (friction up) and the greatest is 49 N (friction down).' },
];
