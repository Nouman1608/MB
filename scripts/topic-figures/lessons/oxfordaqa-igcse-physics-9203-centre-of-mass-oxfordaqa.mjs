import { C, svg, panel, t, tl, line, dot, rect, circ, poly, ray, box, dash, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-centre-of-mass-oxfordaqa');
export { slug, figures };

// 01 lamina method
{
  const P = [[-80, -110], [70, -100], [120, -10], [60, 100], [-60, 110], [-130, 20]];
  const holes = { A: [-60, -88], B: [98, -26], C: [-12, 92] };
  const rot = (p, th) => [p[0] * Math.cos(th) - p[1] * Math.sin(th), p[0] * Math.sin(th) + p[1] * Math.cos(th)];
  const place = (p, cx, cy, th = 0) => { const q = rot(p, th); return [cx + q[0], cy + q[1]]; };
  // left: hang from A so that A is straight above G
  const A = holes.A, th = Math.PI - Math.atan2(A[1], A[0]) - Math.PI / 2 + Math.PI; // rotate A onto (0,-r)
  const target = -Math.PI / 2, cur = Math.atan2(A[1], A[0]);
  const rt = target - cur;
  let L = '';
  const cxL = 235, cyL = 330;
  const pts = P.map((p) => place(p, cxL, cyL, rt));
  const pin = place(A, cxL, cyL, rt);
  L += rect(cxL - 60, 160, 120, 12, '#d9dfe6', C.ink, 2) + line(cxL, 172, cxL, pin[1], C.muted, 2);
  L += poly([...pts, pts[0]], C.ink, 3, C.cream);
  for (const k of ['B', 'C']) { const q = place(holes[k], cxL, cyL, rt); L += circ(q[0], q[1], 6, '#ffffff', C.ink, 2); }
  L += circ(pin[0], pin[1], 7, C.rust, C.ink, 2.5);
  L += dash(cxL, pin[1], cxL, 495, C.tealDark, 3) + circ(cxL, 505, 10, C.tealDark, C.ink, 2) + dot(cxL, cyL, C.mustard, 8);
  L += t(cxL + 14, 190, 'pin', { size: 17, weight: 700, fill: C.rust });
  L += t(cxL + 16, cyL - 2, 'centre', { size: 16, weight: 700 }) + t(cxL + 16, cyL + 17, 'of mass', { size: 16, weight: 700 }) + t(cxL + 22, 470, 'plumb line', { size: 17, weight: 700, fill: C.tealDark });
  // right: three lines crossing at G
  let R = '';
  const cxR = 665, cyR = 330;
  R += poly([...P.map((p) => place(p, cxR, cyR)), place(P[0], cxR, cyR)], C.ink, 3, C.cream);
  const cols = { A: C.rust, B: C.tealDark, C: C.olive };
  for (const k of ['A', 'B', 'C']) {
    const h = holes[k], o = [-0.92 * h[0], -0.92 * h[1]];
    const p1 = place(h, cxR, cyR), p2 = place(o, cxR, cyR);
    R += line(p1[0], p1[1], p2[0], p2[1], cols[k], 3) + circ(p1[0], p1[1], 7, '#ffffff', C.ink, 2.5);
    const off = { A: [-14, 26], B: [-4, 32], C: [-14, -10] }[k];
    R += t(p1[0] + off[0], p1[1] + off[1], k, { size: 18, weight: 700, anchor: 'end', fill: cols[k] });
  }
  R += dot(cxR, cyR, C.mustard, 9) + t(cxR + 22, cyR - 52, 'centre', { size: 16, weight: 700 }) + t(cxR + 22, cyR - 34, 'of mass', { size: 16, weight: 700 });
  add('01-lamina-method',
    svg(900, 620, 'Finding the centre of mass of a lamina',
      panel(30, 110, 410, 420) + t(235, 145, 'Hang from one hole', { size: 20, weight: 700, anchor: 'middle' }) + L +
      panel(460, 110, 410, 420) + t(665, 145, 'Repeat for each hole', { size: 20, weight: 700, anchor: 'middle' }) + R +
      box(30, 545, 840, 55, ['The lines cross at the centre of mass; the third line is a check.'], { size: 18 })),
    'Left: an irregular lamina hangs freely from a pin through one hole, with a plumb line from the same pin passing through the centre of mass. Right: the lines drawn for three holes, A, B and C, cross at one point, the centre of mass.',
    'Hang the lamina from each hole in turn and draw the plumb line; the lines cross at the centre of mass.',
    '## Finding the centre of mass of an irregular lamina');
}
