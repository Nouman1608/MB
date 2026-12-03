import { svg } from '../style.mjs';
import { C, W, card, arrow, pill } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-software-development-methods';

let b = pill(20, 108, 560, 32, 'Situation', { fill: C.tealLight });
b += pill(620, 108, 260, 32, 'Method that suits it', { fill: C.cream });
const rows = [
  ['Requirements clear and fixed; errors very costly (such as medical device control)', 'Waterfall'],
  ['Requirements unclear and likely to change; customer available', 'Agile or iterative'],
  ['System can be split into independent modules; some features needed first', 'Incremental'],
  ['Needed quickly; users free for workshops; not too large or critical', 'RAD'],
];
const H = 80, P = 98;
rows.forEach(([s, m], i) => {
  const y = 156 + i * P;
  b += card(20, y, 560, '', s, { h: H, size: 18, fill: C.tealLight, edge: C.tealDark, align: 'center' }).svg;
  b += arrow(582, y + H / 2, 618, y + H / 2, { w: 3 });
  b += card(620, y, 260, '', m, { h: H, size: 22, fill: C.cream, edge: C.olive, align: 'center' }).svg;
});
const y2 = 156 + 4 * P + 6;
b += card(20, y2, 860, 'Iterative versus incremental', 'Iterative: repeat and refine the whole system. Incremental: add finished parts. They can be combined: each increment is built iteratively.', { h: 112, size: 17, padTop: 14, fill: C.panel }).svg;

export const figures = [{
  name: '01-method-for-situation',
  after: '## Choosing a method',
  svg: svg(W, y2 + 112 + 28, 'Which method suits which situation?', b),
  alt: 'Four situations matched to methods. Requirements clear and fixed with very costly errors, such as medical device control: waterfall. Requirements unclear and likely to change with a customer available: agile or iterative. A system that can be split into independent modules with some features needed first: incremental. Needed quickly with users free for workshops and not too large or critical: RAD. A note says iterative repeats and refines the whole system while incremental adds finished parts.',
  caption: 'Matching situations to development methods, and the difference between iterative and incremental.',
}];
