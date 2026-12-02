// Figure for Edexcel IAL Maths YMA01 M1, Mathematical models in mechanics: the notes' modelling cycle and light v inextensible.
import { C, W, fig, t, rect } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-m1-mathematical-models-in-mechanics';

function cycle() {
  const o = [];
  const steps = [['Simplify', 'choose', 'assumptions'], ['Set up', 'equations'], ['Solve'], ['Interpret', 'check against', 'reality'], ['Refine', 'the', 'assumptions']];
  const bw = 140, bh = 110, gap = 35, x0 = 30, y0 = 130;
  steps.forEach((s, i) => {
    const x = x0 + i * (bw + gap);
    o.push(rect(x, y0, bw, bh, i % 2 ? C.tealLight : C.cream, C.ink, 2.5, 14));
    o.push(t(x + bw / 2, y0 + 40, s[0], { size: 22, weight: 700, anchor: 'middle' }));
    s.slice(1).forEach((l, j) => o.push(t(x + bw / 2, y0 + 70 + j * 24, l, { size: 17, anchor: 'middle', fill: C.muted })));
    if (i < steps.length - 1) o.push(`<line x1="${x + bw + 4}" y1="${y0 + bh / 2}" x2="${x + bw + gap - 4}" y2="${y0 + bh / 2}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`);
  });
  const xe = x0 + 4 * (bw + gap) + bw / 2, xs = x0 + bw / 2, yb = y0 + bh;
  o.push(`<path d="M${xe},${yb + 4} L${xe},${yb + 50} L${xs},${yb + 50} L${xs},${yb + 6}" fill="none" stroke="${C.rust}" stroke-width="3.5" stroke-linejoin="round" marker-end="url(#ahR)"/>`);
  o.push(t(450, yb + 82, 'repeat the cycle with the refined assumptions', { size: 19, weight: 700, anchor: 'middle', fill: C.rust }));
  // light v inextensible
  const py = 330;
  o.push(rect(30, py, 410, 190, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(rect(460, py, 410, 190, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(235, py + 42, 'Light', { size: 26, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(235, py + 82, 'is about mass', { size: 20, anchor: 'middle' }));
  o.push(t(235, py + 122, 'No mass, so the tension', { size: 20, anchor: 'middle', weight: 700 }));
  o.push(t(235, py + 150, 'is the same all along', { size: 20, anchor: 'middle', weight: 700 }));
  o.push(t(665, py + 42, 'Inextensible', { size: 26, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(665, py + 82, 'is about length', { size: 20, anchor: 'middle' }));
  o.push(t(665, py + 122, 'No stretch, so the acceleration', { size: 20, anchor: 'middle', weight: 700 }));
  o.push(t(665, py + 150, 'is the same for both ends', { size: 20, anchor: 'middle', weight: 700 }));
  o.push(t(450, 570, 'A question can give one without the other: an elastic string can be light but still stretch.', { size: 18, anchor: 'middle', fill: C.muted }));
  return fig(610, 'The modelling cycle', o.join('\n'));
}

export const figures = [
  { name: '01-modelling-cycle', after: '## The modelling cycle', svg: cycle(),
    alt: 'The modelling cycle as five boxes joined by arrows: simplify (choose assumptions), set up equations, solve, interpret and check against reality, refine the assumptions, with an arrow returning to the start. Below, two panels: light is about mass so the tension is the same all along; inextensible is about length so the acceleration is the same for both ends.',
    caption: 'The modelling cycle, and the difference between a light string (same tension throughout) and an inextensible string (same acceleration at both ends).' },
];
