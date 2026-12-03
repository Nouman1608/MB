// OCR AS Economics H060, Specialisation and trade: from specialisation to exchange and money (no numbers).
import { C, svg, t, card, arrow } from '../_ocr-as-economics-helpers.mjs';

export const slug = 'ocr-as-level-economics-h060-specialisation-and-trade';

function diagram() {
  const o = [];
  const chain = [
    ['Specialisation', 'Concentrating on producing a limited range of goods or services.', C.cream, C.olive],
    ['Higher productivity', 'Practice, less switching, specialist equipment, matching skills to tasks, shorter training.', C.tealLight, C.tealDark],
    ['Surplus of one good', 'Specialists have surpluses of one good and none of others, so they must exchange.', C.tealLight, C.tealDark],
    ['Exchange', 'Barter needs a double coincidence of wants. Money removes this problem and allows more specialisation.', '#f3d9c8', C.rust],
  ];
  const cw = 196, gap = 26, y = 110;
  const cs = chain.map(([a, b], i) => card(20 + i * (cw + gap), y, cw, { title: a, body: [b], tsize: 19, bsize: 15 }));
  const h = Math.max(...cs.map((c) => c.h));
  chain.forEach(([a, b, f, e], i) => {
    const x = 20 + i * (cw + gap);
    o.push(card(x, y, cw, { title: a, body: [b], fill: f, edge: e, tsize: 19, bsize: 15, h }).svg);
    if (i < 3) o.push(arrow(x + cw + 3, y + h / 2, x + cw + gap - 3, y + h / 2, { w: 4 }));
  });
  const my = y + h + 36;
  o.push(t(20, my, 'Four functions of money', { size: 22, weight: 700 }));
  const fn = [
    ['Medium of exchange', 'Money is accepted in payment.'],
    ['Measure of value', 'A common unit for pricing goods (unit of account).'],
    ['Store of value', 'Holds purchasing power over time.'],
    ['Standard of deferred payment', 'The unit for settling future debts.'],
  ];
  const cy = my + 14;
  const fs = fn.map(([a, b], i) => card(20 + i * (cw + gap), cy, cw, { title: a, body: [b], tsize: 17, bsize: 15 }));
  const fh = Math.max(...fs.map((c) => c.h));
  fn.forEach(([a, b], i) => o.push(card(20 + i * (cw + gap), cy, cw, { title: a, body: [b], fill: '#ffffff', edge: C.panelEdge, tsize: 17, bsize: 15, h: fh }).svg));
  o.push(t(450, cy + fh + 30, 'Costs of specialisation: monotony, dependence on every stage, narrow skills, less variety.', { size: 15, fill: C.muted, anchor: 'middle' }));
  return svg(900, Math.ceil(cy + fh + 52), 'From specialisation to exchange and money', o.join('\n'));
}

export const figures = [{
  name: '01-specialisation-to-money',
  after: '## Barter and money',
  svg: diagram(),
  alt: 'Chain of four boxes: specialisation, higher productivity, a surplus of one good, and exchange (barter needs a double coincidence of wants; money removes this problem). Below, four cards give the functions of money: medium of exchange, measure of value, store of value and standard of deferred payment.',
  caption: 'Specialisation raises productivity but means people must exchange; money overcomes the double coincidence of wants.',
}];
