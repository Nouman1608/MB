// Figure for Cambridge A Level Mathematics 9709, 6.2 Linear combinations: A ~ N(30, 4), B ~ N(27, 5), A - B ~ N(3, 9) (the notes' "Difference" example).
import { svg, panel, t, C } from '../style.mjs';
import { dash } from '../shapes.mjs';
import { W, frame, axesAt, curve, area, normPdf, Phi, near, xtick } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-linear-combinations-of-random-variables-cambridge';

function difference() {
  const mu = 30 - 27, varD = 4 + 5, sd = Math.sqrt(varD);       // means subtract, variances add
  near(mu, 3); near(varD, 9); near(sd, 3);
  const z = (0 - mu) / sd; near(z, -1);
  near(Number(Phi(1).toFixed(3)), 0.841);
  const f = normPdf(mu, sd);
  const g = frame(80, 400, 700, 250, -6.5, 12.5, 0, 0.16);
  const o = [];
  o.push(area(g, f, () => 0, 0, 12.5, C.teal, { opacity: 0.8 }));
  o.push(axesAt(g, { cx: -6.5, xl: 'A − B', yl: '', xlOff: [0, 36], ylOff: [0, 0] }));
  o.push(curve(g, f, -6.5, 12.5, { stroke: C.blue, w: 5 }));
  o.push(dash(g.X(mu), g.Y(0), g.X(mu), g.Y(f(mu)), C.olive, 2.5));
  o.push(dash(g.X(0), g.Y(0), g.X(0), g.Y(f(0)) - 40, C.rust, 3));
  o.push(t(g.X(0), g.Y(0) + 26, '0', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(g.X(mu), g.Y(0) + 26, 'mean 3', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(g.X(0) - 10, g.Y(f(0)) - 48, 'z = −1', { size: 17, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(g.X(5.5), g.Y(0.04), 'P(A − B > 0)', { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(g.X(5.5), g.Y(0.04) + 24, '= Φ(1) = 0.841', { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(g.X(11.6), g.Y(0.135), 'A − B ~ N(3, 9)', { size: 19, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(panel(60, 470, 780, 190));
  const L = (y, s, o2 = {}) => t(80, y, s, { size: 17, ...o2 });
  o.push(L(504, 'A ~ N(30, 4) and B ~ N(27, 5), independent.', { weight: 700 }));
  o.push(L(534, 'For a difference the means subtract and the variances add:'));
  o.push(L(562, 'mean 30 − 27 = 3,  variance 4 + 5 = 9, so A − B ~ N(3, 9).'));
  o.push(L(598, 'P(A > B) = P(A − B > 0);  z = (0 − 3) ÷ 3 = −1.', { fill: C.rust, weight: 700 }));
  o.push(L(628, 'P = P(Z > −1) = Φ(1) = 0.841.', { fill: C.tealDark, weight: 700 }));
  return svg(W, 690, 'Comparing two normal variables through their difference', o.join('\n'));
}

export const figures = [
  { name: '01-difference-of-normals', after: '## Normal combinations', svg: difference(),
    alt: 'A normal curve for A minus B with mean 3 and variance 9. The area to the right of 0 is shaded and equals 0.841. The value 0 lies one standard deviation below the mean, so z equals minus 1. Working shows A with distribution N(30, 4) and B with N(27, 5): means subtract and variances add, giving N(3, 9), and P(A greater than B) equals Phi(1) equals 0.841.',
    caption: 'For A ~ N(30, 4) and B ~ N(27, 5), A − B ~ N(3, 9), so P(A > B) = Φ(1) = 0.841.' },
];
