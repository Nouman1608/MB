// Figure for Edexcel IAL Maths YMA01 S1, Mathematical models: the notes' six-step modelling cycle (step 6 returns to step 3).
import { C, W, fig, t, rect, arrow } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-s1-mathematical-models';

function cycle() {
  const steps = [
    'Real-world problem recognised',
    'Assumptions made, model devised',
    'Model used to make predictions',
    'Experimental data collected',
    'Predictions compared with data',
    'Model refined (change an assumption or parameter)',
  ];
  const bx = 70, bw = 620, bh = 70, gap = 26, top = 130;
  const o = [];
  const Y = (i) => top + i * (bh + gap);
  steps.forEach((s, i) => {
    o.push(rect(bx, Y(i), bw, bh, i >= 2 ? C.tealLight : '#ffffff', C.ink, 2.5, 14));
    o.push(`<circle cx="${bx + 40}" cy="${Y(i) + bh / 2}" r="22" fill="${C.mustard}" stroke="${C.ink}" stroke-width="3"/>`);
    o.push(t(bx + 40, Y(i) + bh / 2 + 8, String(i + 1), { size: 24, weight: 700, anchor: 'middle' }));
    o.push(t(bx + 84, Y(i) + bh / 2 + 7, s, { size: 21, weight: 700 }));
    if (i < steps.length - 1) o.push(arrow(bx + bw / 2, Y(i) + bh + 3, bx + bw / 2, Y(i + 1) - 3, { w: 4 }));
  });
  // return from 6 to 3
  const xr = bx + bw + 60;
  const y6 = Y(5) + bh / 2, y3 = Y(2) + bh / 2;
  o.push(`<path d="M${bx + bw + 4},${y6} L${xr},${y6} L${xr},${y3} L${bx + bw + 8},${y3}" fill="none" stroke="${C.rust}" stroke-width="4" stroke-linejoin="round" marker-end="url(#ahR)"/>`);
  o.push(t(xr + 16, (y6 + y3) / 2 - 8, 'back to', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(xr + 16, (y6 + y3) / 2 + 16, 'step 3', { size: 19, weight: 700, fill: C.rust }));
  const yEnd = Y(5) + bh + 56;
  o.push(t(450, yEnd + 8, 'Problem, assume, predict, collect, compare, refine.', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  return fig(yEnd + 44, 'The modelling cycle in S1', o.join('\n'));
}

export const figures = [
  { name: '01-six-step-cycle', after: '## The modelling cycle, step by step', svg: cycle(),
    alt: 'Six numbered boxes joined by arrows: real-world problem recognised; assumptions made and model devised; model used to make predictions; experimental data collected; predictions compared with data; model refined. An arrow leads from step 6 back to step 3.',
    caption: 'The six-step modelling cycle: problem, assume, predict, collect, compare, refine, with refinement returning to step 3.' },
];
