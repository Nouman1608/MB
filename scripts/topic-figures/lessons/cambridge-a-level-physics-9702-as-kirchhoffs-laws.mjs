import { C, svg, panel, t, rt, ray, dash, line, make, rect, resV, cellV, jn, wire } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-kirchhoffs-laws');
export { slug, figures };
{
  let b = panel(30, 100, 840, 430);
  b += t(450, 138, 'Three resistors in parallel', { size: 19, weight: 700, anchor: 'middle' });
  const top = 200, bot = 410, xs = [420, 560, 700];
  b += wire([[140, top], [700, top]]) + wire([[140, bot], [700, bot]]) + wire([[140, top], [140, 270]]) + wire([[140, 340], [140, bot]]);
  b += cellV(140, 305);
  for (const x of xs) b += wire([[x, top], [x, 275]]) + wire([[x, 335], [x, bot]]) + resV(x, 305, 60, 28) + jn(x, top) + jn(x, bot);
  const labs = ['10 Ω', '20 Ω', '20 Ω'];
  xs.forEach((x, i) => { b += rt(x + 26, 311, ['R_{1} = 10 Ω', 'R_{2} = 20 Ω', 'R_{3} = 20 Ω'][i], { size: 15, weight: 700 }); });
  b += ray(250, top, 330, top, C.rust, 4) + rt(290, top - 14, 'I', { size: 17, weight: 700, anchor: 'middle', fill: C.rust });
  b += rt(450, 462, '1/R = 1/10 + 1/20 + 1/20 = 0.10 + 0.05 + 0.05 = 0.20,   so R = 5.0 Ω', { size: 17, weight: 700, anchor: 'middle' });
  b += rt(450, 492, 'the total is less than the smallest branch (first law: I = I_{1} + I_{2} + I_{3})', { size: 15, anchor: 'middle', fill: C.muted });
  add('01-parallel-resistors-example',
    svg(900, 560, 'Parallel resistors', b),
    'A cell connected across three parallel branches containing resistors of 10, 20 and 20 ohms, with the supply current I entering the top rail. The working shows the combined resistance is 5.0 ohms.',
    '10 Ω, 20 Ω and 20 Ω in parallel: 1/R = 0.10 + 0.05 + 0.05 = 0.20, so R = 5.0 Ω, smaller than the smallest branch.',
    '## Deriving the parallel formula');
}
