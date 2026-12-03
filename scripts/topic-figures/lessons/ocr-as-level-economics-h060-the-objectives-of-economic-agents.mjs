// OCR AS Economics H060, The objectives of economic agents: assumed objectives and constraints, and alternative firm objectives (no numbers).
import { C, svg, t, card } from '../_ocr-as-economics-helpers.mjs';
import { table3 } from '../_ocr-as-economics-tables.mjs';

export const slug = 'ocr-as-level-economics-h060-the-objectives-of-economic-agents';

function diagram() {
  const o = [];
  const tab = table3([
    ['Consumer', 'Maximise utility', 'Income and prices'],
    ['Worker', 'Maximise utility from income and leisure', 'Wage rate, hours available'],
    ['Firm', 'Maximise profit', 'Costs and demand'],
    ['Government', 'Maximise social welfare', 'Budget, information, political pressures'],
  ], ['Agent', 'Assumed objective', 'Constraint'], { bsize: 17 });
  o.push(tab.svg);
  const y = tab.bottom + 12;
  const c1 = card(20, y, 430, { title: 'Alternative firm objectives', body: ['Revenue maximisation, sales maximisation (subject to covering costs), growth, survival, satisficing, corporate social responsibility and social aims.', 'A revenue or sales maximiser produces more and charges less than a profit maximiser.'], fill: C.cream, edge: C.olive, tsize: 19, bsize: 15 });
  const c2 = card(470, y, 410, { title: 'Why firms may not maximise profit', body: ['Managers\' interests differ from owners\' (separation of ownership and control), many stakeholders, lack of information, reputation and long-run profit.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 15 });
  const h = Math.max(c1.h, c2.h);
  o.push(card(20, y, 430, { title: 'Alternative firm objectives', body: ['Revenue maximisation, sales maximisation (subject to covering costs), growth, survival, satisficing, corporate social responsibility and social aims.', 'A revenue or sales maximiser produces more and charges less than a profit maximiser.'], fill: C.cream, edge: C.olive, tsize: 19, bsize: 15, h }).svg);
  o.push(card(470, y, 410, { title: 'Why firms may not maximise profit', body: ['Managers\' interests differ from owners\' (separation of ownership and control), many stakeholders, lack of information, reputation and long-run profit.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 15, h }).svg);
  return svg(900, Math.ceil(y + h + 24), 'The assumed objectives of economic agents', o.join('\n'));
}

export const figures = [{
  name: '01-assumed-objectives',
  after: '## What maximisation means',
  svg: diagram(),
  alt: 'Table linking each economic agent to its assumed objective and constraint: consumers maximise utility subject to income and prices, workers maximise utility from income and leisure, firms maximise profit subject to costs and demand, and government maximises social welfare subject to budget, information and political pressures. Two cards list alternative firm objectives and reasons firms may not maximise profit.',
  caption: 'Each agent is assumed to maximise an objective subject to a constraint; firms may pursue alternatives to profit.',
}];
