// Edexcel IGCSE Business 4BS1, Government objectives and policies: from policy to effect on a business (1.6).
import { C, svg, t, card, text, pill, body, right } from '../edexcel-igcse-business-helpers.mjs';
import { line } from '../shapes.mjs';

export const slug = 'edexcel-igcse-business-4bs1-government-objectives-and-policies';

function channels() {
  const o = [];
  o.push(t(30, 128, 'Government policy (1.6)', { size: 19, weight: 700, fill: C.muted }));
  o.push(t(590, 128, 'Effect on a business', { size: 19, weight: 700, fill: C.muted }));
  o.push(card(30, 145, 470, 140, '1.6.1 Spending and taxation', ['Public services; taxation and', 'constraints on public spending'], { color: 'teal', size: 17, lh: 26 }));
  o.push(card(30, 305, 470, 140, '1.6.2 Affecting business activity', ['Infrastructure provision; legislation;', 'trade policy (trading blocs, tariffs)'], { color: 'blue', size: 17, lh: 26 }));
  o.push(card(30, 465, 470, 130, '1.6.3 Interest rates', ['Effect on businesses and on', 'consumer spending'], { color: 'sand', size: 17, lh: 26 }));
  const ch = ['Costs', 'Revenue or demand', 'Prices', 'Plans'];
  const sub = ['', '', '', 'investment, location, hiring'];
  ch.forEach((c, i) => {
    o.push(pill(590, 150 + i * 110, 280, 56, c, { color: 'rust', size: 19 }));
    if (sub[i]) o.push(t(730, 150 + i * 110 + 80, sub[i], { size: 15, anchor: 'middle', fill: C.muted }));
  });
  [215, 375, 530].forEach((y) => o.push(line(500, y, 530, y, C.ink, 3))); o.push(line(530, 215, 530, 530, C.ink, 3)); o.push(right(530, 584, 375, C.ink));
  o.push(text(30, 640, ['Every answer should land on at least one of the four channels: costs, revenue or demand, prices, plans.'], { size: 16, fill: C.muted, maxw: 840 }));
  return svg(900, 680, 'How government policy reaches a business', body(o));
}

export const figures = [
  { name: '01-policy-channels', after: '## 6. Interest rates (1.6.3)', svg: channels(),
    alt: 'Diagram linking government policy to its effect on a business. Policy: 1.6.1 public services, taxation and constraints on public spending; 1.6.2 infrastructure provision, legislation and trade policy including trading blocs and tariffs; 1.6.3 interest rates and their effect on businesses and consumer spending. An arrow leads to four channels through which a business is affected: costs, revenue or demand, prices, and plans such as investment, location and hiring.',
    caption: 'Government policies in 1.6 reach a business through its costs, its revenue or demand, its prices or its plans.' },
];
