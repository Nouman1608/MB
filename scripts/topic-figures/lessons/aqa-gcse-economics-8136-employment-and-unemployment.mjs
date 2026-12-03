// Figure for AQA GCSE Economics 8136, Employment and unemployment (3.2.2.3). Tests, causes and policies are the lesson's own.
import { C, svg } from '../style.mjs';
import { card, W } from '../aqa-gcse-economics-helpers.mjs';

export const slug = 'aqa-gcse-economics-8136-employment-and-unemployment';

function types() {
  const o = [];
  const w = 420, h = 252, xs = [20, 460], ys = [100, 100 + h + 20];
  const data = [
    ['Structural', 'Test: one industry in decline for good?', ['Skills or locations no longer match the jobs: new technology, cheaper imports, a fall in demand for a product. Workers are occupationally or geographically immobile.', 'Policy: education, training and apprenticeships; help moving to areas with jobs.'], C.cream, C.olive],
    ['Seasonal', 'Test: same months every year?', ['Demand for labour rises and falls with the season: agriculture, seaside tourism, retail around Christmas. Predictable and usually short-term.', 'Policy: year-round attractions; training for winter jobs.'], C.tealLight, C.tealDark],
    ['Frictional', 'Test: is the worker simply between jobs?', ['Searching for the right next job, or just left education. Finding and matching takes time and information is imperfect.', 'Policy: better information about vacancies; help with job search.'], '#dfe9f6', C.blue],
    ['Cyclical', 'Test: whole economy in a downturn?', ['Total spending falls, so firms sell less and need fewer workers across many industries at once.', 'Policy: expansionary fiscal policy (more spending, lower taxes); lower interest rates.'], '#f3d9c8', C.rust],
  ];
  data.forEach(([ti, test, body, fill, edge], i) => {
    const x = xs[i % 2], y = ys[Math.floor(i / 2)];
    o.push(card(x, y, w, { title: ti, body: [test, ...body], fill, edge, h, tsize: 24, bsize: 16 }).svg);
  });
  return svg(W, ys[1] + h + 36, 'Four types of unemployment and their policies', o.join('\n'));
}

export const figures = [{
  name: '01-four-types',
  after: '## The four types of unemployment and their causes',
  svg: types(),
  alt: 'Four cards for structural, seasonal, frictional and cyclical unemployment, each with a quick classification test, its cause and the best-fit policy.',
  caption: 'Classify the unemployment with the quick test, then match the policy to the type.',
}];
