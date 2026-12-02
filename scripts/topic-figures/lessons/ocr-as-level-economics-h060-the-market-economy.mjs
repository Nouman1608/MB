// OCR AS Economics H060, The market economy: how it answers the three questions, with strengths and weaknesses (no numbers).
import { C, svg, t, card } from '../_ocr-as-economics-helpers.mjs';
import { table3 } from '../_ocr-as-economics-tables.mjs';

export const slug = 'ocr-as-level-economics-h060-the-market-economy';

function diagram() {
  const o = [];
  const tab = table3([
    ['What to produce', 'Consumer spending and the prices it creates; firms follow profit', 'Consumer sovereignty'],
    ['How to produce', 'Cost-minimising methods, because lower costs mean higher profit', 'Profit motive'],
    ['For whom', 'Those able to pay, which depends on income and wealth', 'Income and wealth'],
  ], ['Question', 'Mechanism', 'Key idea'], { xs: [20, 330, 680], ws: [290, 330, 200], bsize: 16 });
  o.push(tab.svg);
  const y = tab.bottom + 14, cw = 420;
  const st = card(20, y, cw, { title: 'Strengths', body: ['Information: prices summarise the wants of millions.', 'Incentives: profit rewards efficiency and innovation.', 'Choice: competition gives variety and the power to switch.', 'Responsiveness: prices change quickly when tastes or technology change.'], fill: C.tealLight, edge: C.tealDark, tsize: 20, bsize: 15 });
  const wk = card(20 + cw + 20, y, cw, { title: 'Weaknesses', body: ['Missing goods: non-payers cannot be excluded.', 'Externalities: third-party costs and benefits are ignored.', 'Information: consumers may misjudge benefits or harms.', 'Inequality: output goes to those who can pay.', 'Market power: dominant firms restrict output and raise prices.', 'Instability: recessions leave labour and capital unused.'], fill: '#f3d9c8', edge: C.rust, tsize: 20, bsize: 15 });
  const h = Math.max(st.h, wk.h);
  o.push(card(20, y, cw, { title: 'Strengths', body: ['Information: prices summarise the wants of millions.', 'Incentives: profit rewards efficiency and innovation.', 'Choice: competition gives variety and the power to switch.', 'Responsiveness: prices change quickly when tastes or technology change.'], fill: C.tealLight, edge: C.tealDark, tsize: 20, bsize: 15, h }).svg);
  o.push(card(20 + cw + 20, y, cw, { title: 'Weaknesses', body: ['Missing goods: non-payers cannot be excluded.', 'Externalities: third-party costs and benefits are ignored.', 'Information: consumers may misjudge benefits or harms.', 'Inequality: output goes to those who can pay.', 'Market power: dominant firms restrict output and raise prices.', 'Instability: recessions leave labour and capital unused.'], fill: '#f3d9c8', edge: C.rust, tsize: 20, bsize: 15, h }).svg);
  o.push(t(450, y + h + 28, 'Every market needs law and property rights, so a market economy still has a role for government.', { size: 15, fill: C.muted, anchor: 'middle' }));
  return svg(900, Math.ceil(y + h + 50), 'How a market economy works', o.join('\n'));
}

export const figures = [{
  name: '01-market-economy-questions',
  after: '## What makes an economy a market economy',
  svg: diagram(),
  alt: 'A table showing how a market economy answers the three questions: what to produce is decided by consumer spending and the profit motive, how to produce by cost-minimising methods, and for whom by ability to pay. Two cards list the strengths (information, incentives, choice, responsiveness) and weaknesses (missing goods, externalities, information, inequality, market power, instability) of a market economy.',
  caption: 'A market economy answers what, how and for whom through prices and profit; its strengths come with six weaknesses.',
}];
