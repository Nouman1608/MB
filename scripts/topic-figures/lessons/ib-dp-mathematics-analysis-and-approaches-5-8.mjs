// IB AA 5.8: the three kinds of stationary point and the first derivative test (notes, Core recall). x^4 is the notes' own example of f'' = 0 at a minimum.
import { C, S, ibfig, t, halo, ck, ok, curve, dot, fits, panel } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-5-8';
// sign of the gradient just left / right of x = 0, from derivatives written independently of the drawn shapes
const kinds = [
  { name: 'Local maximum', f: (u) => -u * u, d: (u) => -2 * u, left: '+', right: '−', line2: 'f′ goes + to −', oy: 52 },
  { name: 'Local minimum', f: (u) => u ** 4, d: (u) => 4 * u ** 3, left: '−', right: '+', line2: 'f′ goes − to +', oy: 138, extra: 'f(x) = x⁴: f″(0) = 0, yet (0, 0) is a minimum' },
  { name: 'Stationary inflexion', f: (u) => u ** 3, d: (u) => 3 * u * u, left: '+', right: '+', line2: 'f′ = 0, no change of sign', oy: 112 },
];
const sg = (v) => (v > 0 ? '+' : v < 0 ? '−' : '0');
for (const k of kinds) { ck(k.d(0), 0); ck(sg(k.d(-0.5)), k.left); ck(sg(k.d(0.5)), k.right); }
const pw = 270, gap = 15, x00 = 30, top = 120;
let o = '';
kinds.forEach((k, i) => {
  const x = x00 + i * (pw + gap), cx = x + pw / 2, cy = top + k.oy + 26;
  const X = (u) => cx + u * 100, Y = (v) => cy - v * 80;
  o += panel(x, top, pw, 400, '#ffffff', C.panelEdge);
  o += t(cx, top + 32, fits(k.name, 18, pw - 16, 700), { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
  o += `<line x1="${x + 20}" y1="${Y(0)}" x2="${x + pw - 20}" y2="${Y(0)}" stroke="${C.muted}" stroke-width="2" stroke-dasharray="6 6"/>`;
  o += curve(k.f, -1, 1, X, Y, C.rust, { w: 4.5, step: 0.01 });
  o += dot(X(0), Y(0), C.mustard, 8);
  const sy = top + 262;
  o += `<line x1="${cx}" y1="${top + 215}" x2="${cx}" y2="${sy - 24}" stroke="${C.muted}" stroke-width="2" stroke-dasharray="4 5"/>`;
  o += t(cx - 62, sy, 'f′ ' + (k.left === '+' ? '> 0' : '< 0').replace('<', '&lt;'), { size: 17, weight: 700, anchor: 'middle', fill: k.left === '+' ? C.tealDark : C.rust });
  o += t(cx, sy, 'f′ = 0', { size: 17, weight: 700, anchor: 'middle' });
  o += t(cx + 62, sy, 'f′ ' + (k.right === '+' ? '> 0' : '&lt; 0'), { size: 17, weight: 700, anchor: 'middle', fill: k.right === '+' ? C.tealDark : C.rust });
  o += t(cx, top + 306, fits(k.line2, 17, pw - 24), { size: 17, anchor: 'middle' });
  if (k.extra) { o += t(cx, top + 346, 'f(x) = x⁴:', { size: 15, anchor: 'middle', fill: C.muted }) + t(cx, top + 368, 'f″(0) = 0, yet (0, 0) is a minimum', { size: 15, anchor: 'middle', fill: C.muted }); }
});
export const figures = [ibfig('01-stationary-points', '## Two tests for a stationary point',
  S(540, 'Three kinds of stationary point', o),
  'Three sketches of a stationary point with a horizontal tangent. A local maximum where f′ goes from positive to negative; a local minimum where f′ goes from negative to positive, with the note that for f(x) = x⁴ the second derivative is zero at the minimum; and a stationary point of inflexion where f′ is zero but does not change sign.',
  'The first derivative test: f′ going + to − is a maximum, − to + a minimum, and no sign change a stationary point of inflexion.')];
