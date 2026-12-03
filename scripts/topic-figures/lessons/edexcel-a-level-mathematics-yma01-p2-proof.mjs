// Figure for Edexcel IAL Maths YMA01 P2, Proof: the notes' counter-example, x^3 > x fails at x = 1/2.
import { C, W, fig, eq, t, arrow, line, dot, curve, clip, dash, halo, pw } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-p2-proof';

function counter() {
  eq(0.5 ** 3, 1 / 8);
  if (!(0.5 ** 3 < 0.5)) throw new Error('counter-example');
  const x0 = 110, y0 = 560, S = 330;
  const X = (x) => x0 + x * S, Y = (y) => y0 - y * S;
  const o = [];
  o.push(arrow(X(-0.1), Y(0), X(1.45), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-0.08), X(0), Y(1.55), { w: 3 }));
  o.push(t(X(1.45), Y(0) + 34, 'x', { size: 22, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 14, Y(1.55) + 6, 'y', { size: 22, weight: 700 }));
  o.push(clip(60, 110, 520, 470, line(X(0), Y(0), X(1.3), Y(1.3), C.tealDark, 4) + curve((x) => x ** 3, 0, 1.1, X, Y, C.rust, { w: 4 })));
  o.push(t(X(1.3) + 12, Y(1.3) + 6, 'y = x', { size: 21, weight: 700, fill: C.tealDark }));
  o.push(t(X(1.1) - 14, Y(1.1 ** 3) + 4, pw('y = x^3'), { anchor: 'end', size: 21, weight: 700, fill: C.rust }));
  o.push(dash(X(0.5), Y(0), X(0.5), Y(0.5), C.ink, 2));
  o.push(dot(X(0.5), Y(0.5), C.tealDark, 9), dot(X(0.5), Y(0.125), C.rust, 9));
  o.push(t(X(0.5), Y(0) + 32, '½', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(halo(X(0.5) - 16, Y(0.5) - 6, '(½, ½)', { size: 19, weight: 700, anchor: 'end', fill: C.tealDark }));
  o.push(halo(X(0.5) + 16, Y(0.125) + 28, '(½, ⅛)', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(620, 200, 'Claim: x³ > x for all x > 0', { size: 22, weight: 700 }));
  o.push(t(620, 262, 'Try x = ½:', { size: 21 }));
  o.push(t(620, 302, 'x³ = ⅛ and x = ½', { size: 21 }));
  o.push(t(620, 342, '⅛ &lt; ½', { size: 24, weight: 700, fill: C.rust }));
  o.push(t(620, 400, 'So the claim is false.', { size: 22, weight: 700, fill: C.tealDark }));
  o.push(t(620, 436, 'One counter-example is', { size: 19, fill: C.muted }));
  o.push(t(620, 462, 'enough to disprove it.', { size: 19, fill: C.muted }));
  return fig(620, 'Disproof by counter-example', o.join('\n'));
}

export const figures = [
  { name: '01-counter-example', after: '## Disproof by counter-example', svg: counter(),
    alt: 'The graphs of y = x and y = x³ for x > 0. At x = ½ the cube curve is at ⅛, below the line at ½, so the claim x³ > x for all x > 0 is false.',
    caption: 'A counter-example: x³ > x fails at x = ½, since ⅛ < ½.' },
];
