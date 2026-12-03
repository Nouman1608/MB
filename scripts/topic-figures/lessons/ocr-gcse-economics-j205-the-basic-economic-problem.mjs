// Figure for OCR GCSE Economics J205, The basic economic problem (1.1). Scarcity, the three questions and opportunity cost; no numbers.
import { C, svg, t, card, arrow, W } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-the-basic-economic-problem';

function fig() {
  const o = [];
  const a = card(20, 100, 420, { title: 'Scarce resources', body: ['Limited relative to the wants they could satisfy.'], fill: C.cream, edge: C.olive, tsize: 20, bsize: 16, h: 100 });
  const b = card(460, 100, 420, { title: 'Unlimited wants', body: ['People always want more; new wants replace satisfied ones.'], fill: C.cream, edge: C.olive, tsize: 20, bsize: 16, h: 100 });
  o.push(a.svg, b.svg);
  o.push(arrow(230, 204, 330, 244, { w: 4 }), arrow(670, 204, 570, 244, { w: 4 }));
  const c = card(180, 248, 540, { title: 'The economic problem: choices must be made', body: ['How should resources be allocated?'], fill: C.tealLight, edge: C.tealDark, tsize: 20, bsize: 16, h: 100 });
  o.push(c.svg);
  const qy = 348 + 34;
  o.push(arrow(450, 352, 450, 378, { w: 4 }));
  const qs = [['What to produce?', 'Which goods and services to make.'], ['How to produce?', 'Which factors and methods to use.'], ['For whom?', 'Allocated by price, to those able and willing to pay, or by need.']];
  qs.forEach(([h, s], i) => o.push(card(20 + i * 293, qy, 274, { title: h, body: [s], fill: C.tealLight, edge: C.tealDark, tsize: 19, bsize: 15, h: 112 }).svg));
  const oy = qy + 112 + 34;
  o.push(arrow(450, qy + 116, 450, oy - 4, { w: 4 }));
  const d = card(150, oy, 600, { title: 'Every choice has an opportunity cost', body: ['The next best alternative given up.'], fill: '#f3d9c8', edge: C.rust, tsize: 20, bsize: 17, h: 100 });
  o.push(d.svg);
  return svg(W, oy + 100 + 24, 'Scarcity, choice and opportunity cost', o.join('\n'));
}

export const figures = [{
  name: '01-scarcity-to-opportunity-cost',
  after: '## The economic problem: who answers the questions?',
  svg: fig(),
  alt: 'Flow diagram: scarce resources and unlimited wants create the economic problem, which forces choices about what to produce, how to produce and for whom, and every choice has an opportunity cost, the next best alternative given up.',
  caption: 'Scarce resources and unlimited wants force choices, and each choice has an opportunity cost.',
}];
