// Figure for AQA GCSE Economics 8136, The role and importance of the financial sector (3.2.1). Financial intermediation as in the lesson; no numbers.
import { C, svg } from '../style.mjs';
import { card, label, arrow, W } from '../aqa-gcse-economics-helpers.mjs';

export const slug = 'aqa-gcse-economics-8136-the-role-and-importance-of-the-financial-sector-for-the-economy';

function intermediation() {
  const o = [];
  const y0 = 110;
  const mid = card(340, y0, 220, { title: 'Banks and building societies', body: ['Collect many small deposits and lend them in larger amounts.', 'Assess whether borrowers are likely to repay.', 'Spread risk: one unpaid loan is a small loss across thousands of deposits.', 'Pay interest to savers and charge interest to borrowers; the gap covers costs and profit.'], fill: C.cream, edge: C.olive, tsize: 20, bsize: 15, pgap: 10 });
  const sv = card(20, 0, 220, { title: 'Savers', body: ['Have money they do not need now.'], fill: C.tealLight, edge: C.tealDark, tsize: 22, bsize: 16 });
  const bo = card(660, 0, 220, { title: 'Borrowers', body: ['Households and firms that need money now and will repay later.'], fill: '#dfe9f6', edge: C.blue, tsize: 22, bsize: 16 });
  const cy = y0 + mid.h / 2;
  o.push(mid.svg);
  o.push(card(20, cy - sv.h / 2, 220, { title: 'Savers', body: ['Have money they do not need now.'], fill: C.tealLight, edge: C.tealDark, tsize: 22, bsize: 16 }).svg);
  o.push(card(660, cy - bo.h / 2, 220, { title: 'Borrowers', body: ['Households and firms that need money now and will repay later.'], fill: '#dfe9f6', edge: C.blue, tsize: 22, bsize: 16 }).svg);
  const a = (x1, x2, yy, text, col, mk) => {
    o.push(arrow(x1, yy, x2, yy, { color: col, marker: mk, w: 4 }));
    o.push(label((x1 + x2) / 2, yy - 10, text, { size: 14, width: 96, fill: col }));
  };
  a(244, 336, cy - 30, 'deposits', C.tealDark, 'ahT');
  a(336, 244, cy + 50, 'interest', C.olive, 'ahO');
  a(564, 656, cy - 30, 'loans', C.blue, 'ah');
  a(656, 564, cy + 50, 'interest', C.rust, 'ahR');
  const by = y0 + mid.h + 30;
  o.push(card(20, by, 860, { title: 'Why it matters', body: ['Without intermediaries, savings would sit idle and many worthwhile investments would never happen.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 16 }).svg);
  return svg(W, by + 100 + 30, 'Financial intermediation', o.join('\n'));
}

export const figures = [{
  name: '01-intermediation',
  after: '## Financial intermediation: the core idea',
  svg: intermediation(),
  alt: 'Diagram: savers pass deposits to banks and building societies, which lend to borrowers. The institutions collect deposits, assess borrowers, spread risk, and pay and charge interest.',
  caption: 'Banks and building societies sit between savers and borrowers: they collect, assess, lend, spread risk and charge more interest than they pay.',
}];
