import { C, svg, tx, rect, pill, para } from './_o-level-business-7115-helpers.mjs';
export const slug = 'cambridge-o-level-business-7115-statement-of-financial-position';
let b = pill(30, 100, 840, 50, 'Assets − liabilities = equity', { fill: C.mustard, edge: C.ink, size: 24, sw: 3 });
b += pill(30, 168, 410, 46, 'Assets: what the business owns', { fill: C.tealLight, edge: C.tealDark, size: 19 });
b += pill(460, 168, 410, 46, 'Liabilities: owed to outsiders', { fill: '#f3d9c8', edge: C.rust, size: 19 });
const bx = (x, y, h, head, d, e, f) => rect(x, y, 410, h, { fill: f, edge: e }) + tx(x + 18, y + 30, head, { size: 18, weight: 700, fill: e }) + para(x + 18, y + 58, d, 370, { size: 16 });
b += bx(30, 226, 149, 'Non-current assets', 'Kept and used for more than a year: land, buildings, machinery, vehicles', C.tealDark, '#ffffff');
b += bx(30, 385, 149, 'Current assets', 'Turned into cash or used up within a year: inventories, receivables, cash', C.tealDark, '#ffffff');
b += bx(460, 226, 96, 'Current liabilities', 'Due within a year: payables, overdraft, tax due', C.rust, '#ffffff');
b += bx(460, 332, 96, 'Non-current liabilities', 'Due after more than a year: long-term loan, mortgage', C.rust, '#ffffff');
b += bx(460, 438, 96, 'Equity: the owners’ stake', 'Share capital plus retained profit', C.olive, C.cream);
b += tx(450, 568, 'Everything owned was paid for by owners (equity) or lenders (liabilities).', { size: 17, anchor: 'middle', fill: C.muted });
export const figures = [{
  name: '01-balancing-idea',
  svg: svg(900, 592, 'The statement of financial position', b),
  alt: 'Assets minus liabilities equals equity. Assets: non-current assets are kept and used for more than a year, such as land, buildings, machinery and vehicles; current assets are turned into cash or used up within a year, such as inventories, receivables and cash. Liabilities: current liabilities are due within a year, such as payables, overdraft and tax due; non-current liabilities are due after more than a year, such as a long-term loan or mortgage. Equity is the owners’ stake: share capital plus retained profit.',
  caption: 'Everything the business owns was paid for by its owners or by lenders.',
  after: '## Classifying items: the one-year test',
}];
