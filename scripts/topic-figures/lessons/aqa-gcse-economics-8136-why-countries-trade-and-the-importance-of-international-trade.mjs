// Figure for AQA GCSE Economics 8136, Why countries trade (3.2.4.1). The method for showing gains from specialisation; no numbers, so it fits the lesson and the notes examples.
import { C, svg } from '../style.mjs';
import { card, arrow, W } from '../aqa-gcse-economics-helpers.mjs';

export const slug = 'aqa-gcse-economics-8136-why-countries-trade-and-the-importance-of-international-trade';

function method() {
  const o = [];
  const x = 20, w = 520, h = 96, gap = 34, y0 = 100;
  const steps = [
    ['1. Output without trade', 'Put the workers evenly on the two goods, then add up the total of each good across both countries.', C.cream, C.olive],
    ['2. Output with specialisation', 'Each country puts all its workers on the good it is better at making.', C.tealLight, C.tealDark],
    ['3. Compare the totals', 'Specialisation gives more of both goods, or more of one and no less of the other.', '#dfe9f6', C.blue],
    ['4. Show a swap', 'Trade so that both countries end with more of at least one good and less of none.', '#f3d9c8', C.rust],
  ];
  steps.forEach(([ti, b, fill, edge], i) => {
    const y = y0 + i * (h + gap);
    o.push(card(x, y, w, { title: ti, body: [b], fill, edge, tsize: 20, bsize: 16, h }).svg);
    if (i < 3) o.push(arrow(x + w / 2, y + h + 4, x + w / 2, y + h + gap - 4, { w: 4 }));
  });
  const px = 580, pw = 300;
  const c1 = card(px, y0, pw, { title: 'Why gains arise', body: ['Countries differ in climate, natural resources, skills, capital and technology. Each is better at producing some things than others.', 'If each specialises in what it does best and trades for the rest, total output rises.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 15 });
  o.push(c1.svg);
  const c2 = card(px, y0 + c1.h + 20, pw, { title: 'Wider benefits of trade', body: ['Goods and resources not available at home; lower prices; more choice; larger markets and economies of scale; competition; spread of ideas and technology.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 15 });
  o.push(c2.svg);
  return svg(W, y0 + 4 * h + 3 * gap + 40, 'Showing the gains from specialisation', o.join('\n'));
}

export const figures = [{
  name: '01-gains-method',
  after: '## Why trade at all? Specialisation with numbers',
  svg: method(),
  alt: 'Four-step method: work out output without trade, work out output with specialisation, compare the totals, then show a swap that leaves both countries better off.',
  caption: 'The four steps for showing that specialisation and trade raise output and leave both countries better off.',
}];
