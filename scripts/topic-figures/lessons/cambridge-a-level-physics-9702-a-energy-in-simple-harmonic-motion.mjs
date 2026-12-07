import { C, svg, panel, t, rt, poly, dash, dot, make, ax, P, fcurve, line } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-energy-in-simple-harmonic-motion');
export { slug, figures };
{
  const ox = 450, oy = 480, m = P(ox, oy, 300, 300);
  let b = panel(30, 96, 840, 520);
  b += ax(ox - 340, oy, 680, 340, 'displacement x', 'energy');
  b += fcurve((x) => x * x, -1, 1, m, C.rust, 4.5);
  b += fcurve((x) => 1 - x * x, -1, 1, m, C.blue, 4.5);
  b += poly([m(-1, 1), m(1, 1)], C.ink, 3.5);
  const r2 = 1 / Math.SQRT2;
  for (const s of [-1, 1]) { const [px, py] = m(s * r2, 0.5); b += dash(px, oy, px, py, C.muted, 2) + dot(px, py, C.mustard, 9); }
  b += rt(m(-r2, 0)[0], oy + 28, '−x_{0}/√2', { size: 16, weight: 700, anchor: 'middle' }) + rt(m(r2, 0)[0], oy + 28, 'x_{0}/√2', { size: 16, weight: 700, anchor: 'middle' });
  b += rt(m(-1, 0)[0], oy + 28, '−x_{0}', { size: 17, weight: 700, anchor: 'middle' }) + rt(m(1, 0)[0], oy + 28, 'x_{0}', { size: 17, weight: 700, anchor: 'middle' });
  b += t(ox, oy + 28, '0', { size: 17, weight: 700, anchor: 'middle' });
  b += t(ox - 350, m(0, 1)[1] + 6, 'E', { size: 18, weight: 700, anchor: 'end' }) + t(ox - 350, m(0, 0.5)[1] + 6, 'E/2', { size: 16, weight: 700, anchor: 'end' });
  b += dash(ox - 340, m(0, 0.5)[1], m(-r2, 0.5)[0], m(0, 0.5)[1], C.muted, 2);
  // legend in the clear space between the curves
  const lx = ox - 105;
  for (const [yy, col, txt] of [[0.74, C.blue, 'E_{K} = ½mω^{2}(x_{0}^{2} − x^{2})'], [0.58, C.rust, 'E_{P} = ½mω^{2}x^{2}'], [0.42, C.ink, 'E = E_{K} + E_{P}']]) {
    b += line(lx, m(0, yy)[1], lx + 24, m(0, yy)[1], col, 5) + rt(lx + 32, m(0, yy)[1] + 5, txt, { size: 15, weight: 700 });
  }
  b += rt(450, 575, 'E_{K} and E_{P} are equal (E/2 each) at x = ±x_{0}/√2.', { size: 16, fill: C.muted, anchor: 'middle' });
  add('01-energy-against-displacement',
    svg(900, 650, 'Energy in SHM against displacement', b),
    'Graph of energy against displacement from minus x0 to plus x0. The total energy E is a horizontal line. Potential energy E_P is an upward parabola with minimum zero at x equals 0 reaching E at plus and minus x0. Kinetic energy E_K is an inverted parabola with maximum E at x equals 0 and zero at the extremes. The curves cross at plus and minus x0 over root 2 where each equals E over 2.',
    'Against displacement, E_P is a parabola, E_K an inverted parabola and the total is a horizontal line at E; E_K and E_P cross at x = ±x₀/√2 where each is E/2.',
    '## Energy against displacement');
}
