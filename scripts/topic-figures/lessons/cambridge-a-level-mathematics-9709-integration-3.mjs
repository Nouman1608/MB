// Figure for Cambridge A Level Mathematics 9709, 3.5 Integration: "Spotting the method fast" from the notes.
import { svg, panel, t, C, arrow } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { W } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-integration-3';

function spot() {
  const rows = [
    [['Is the numerator (a multiple of) the', 'derivative of the denominator?'], ['Logarithm', 'ln |f(x)|'], C.blue],
    [['Is there a square of', 'sin, cos or tan?'], ['Use an identity first', 'for example sin²x = ½(1 − cos 2x)'], C.tealDark],
    [['A product with a polynomial, or does it', 'contain ln x or tan⁻¹ x?'], ['Integration by parts', '∫ u (dv/dx) dx = uv − ∫ v (du/dx) dx'], C.rust],
    [['Does the denominator factorise', 'into the 3.1 types?'], ['Partial fractions', 'split, then integrate each term'], C.olive],
    [['Does the question name', 'a substitution?'], ['Use it and change the limits', 'integrate in u; no need to return to x'], C.blue],
  ];
  const o = [];
  const y0 = 120, rh = 100;
  rows.forEach(([q, [m1, m2], col], i) => {
    const y = y0 + i * rh;
    o.push(rect(50, y, 400, 80, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(t(70, y + 34, q[0], { size: 17, weight: 700 }));
    o.push(t(70, y + 58, q[1], { size: 17, weight: 700 }));
    o.push(arrow(458, y + 40, 498, y + 40, { color: col, marker: 'ah' }));
    o.push(rect(504, y, 346, 80, C.tealLight, col, 3, 14));
    o.push(t(522, y + 34, m1, { size: 19, weight: 700, fill: col }));
    o.push(t(522, y + 60, m2, { size: 15, fill: C.ink }));
  });
  o.push(t(450, y0 + 5 * rh + 24, 'Take the first question you can answer yes to.', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(450, y0 + 5 * rh + 50, 'Differentiate your answer to check it.', { size: 16, anchor: 'middle', fill: C.muted }));
  return svg(W, y0 + 5 * rh + 80, 'Spotting the integration method fast', o.join('\n'));
}

export const figures = [
  { name: '01-spot-the-method', after: '## Choosing a method', svg: spot(),
    alt: 'Five questions each pointing to a method. Numerator is the derivative of the denominator: logarithm. A square of sin, cos or tan: use an identity. A product with a polynomial, or ln x or inverse tan: integration by parts. Denominator factorises into the 3.1 types: partial fractions. Question names a substitution: use it and change the limits.',
    caption: 'Ask these five questions in turn to choose the integration method.' },
];
