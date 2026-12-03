// Cambridge A Level Economics 9708, 1.2 Economic methodology: the method and the three time periods.
import { C, svg, box, arr, cap, panel, t, rect } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-economic-methodology';

function method() {
  const o = [];
  o.push(cap(450, 128, 'The method of a social science', C.tealDark, 20, 'middle'));
  const steps = ['Observe', 'Model', 'Predict', 'Test', 'Revise'];
  steps.forEach((s, i) => {
    const x = 40 + i * 172;
    o.push(box(x, 146, 140, 60, s, { fill: i === 3 ? C.cream : C.tealLight, size: 19 }));
    if (i < 4) o.push(arr(x + 142, 176, x + 170, 176, 'ink'));
  });
  o.push(t(450, 240, 'A model rests on assumptions; a hypothesis is a testable prediction derived from it.', { size: 16, anchor: 'middle', fill: C.muted }));

  o.push(cap(450, 296, 'Time periods are defined by what can change, not by months', C.tealDark, 20, 'middle'));
  // growing bars
  const bars = [
    ['Short run', ['At least one factor', 'of production is fixed'], 270, C.tealLight],
    ['Long run', ['All factors of production are', 'variable; technology is given'], 270, C.cream],
    ['Very long run', ['Technology and the quality', 'of factors can also change'], 270, C.sand],
  ];
  bars.forEach(([head, ls, w, fill], i) => {
    const x = 30 + i * 290;
    o.push(box(x, 318, 270, 52, head, { fill, size: 20 }));
    o.push(panel(x, 376, 270, 84, '#fff', C.panelEdge));
    ls.forEach((s, k) => o.push(t(x + 135, 410 + k * 26, s, { size: 16, anchor: 'middle' })));
    if (i < 2) o.push(arr(x + 272, 344, x + 288, 344, 'ink'));
  });
  o.push(arr(40, 492, 860, 492, 'teal'));
  o.push(t(450, 522, 'More can change as you move to the right; responses are usually larger in the long run', { size: 16, anchor: 'middle', fill: C.tealDark, weight: 700 }));
  o.push(panel(30, 546, 840, 62, '#fff', C.panelEdge));
  o.push(t(450, 573, 'Ceteris paribus: all other influences held constant while one variable changes.', { size: 17, anchor: 'middle', weight: 700 }));
  o.push(t(450, 596, 'In evaluation, relax it: other factors changing could make the effect larger or smaller.', { size: 15, anchor: 'middle', fill: C.muted }));
  return svg(900, 640, 'Method and time periods in economics', o.join('\n'));
}

export const figures = [
  { name: '01-method-and-time', after: '## 1.2.4 The importance of the time period', svg: method(),
    alt: 'Two rows. The method of a social science: observe, model, predict, test, revise. Below, three time periods defined by what can change: short run (at least one factor of production fixed), long run (all factors variable, technology given) and very long run (technology and the quality of factors can also change). A note states ceteris paribus means all other influences are held constant.',
    caption: 'Short run, long run and very long run are defined by what can change, not by a number of months.' },
];
