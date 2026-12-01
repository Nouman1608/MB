// Cambridge IGCSE Business 0264, 4.8 Statement of financial position: the four elements (same in lesson and notes).
import { C } from '../style.mjs';
import { gridCards, finish } from './_cambridge-igcse-commerce-helpers.mjs';

export const slug = 'cambridge-igcse-business-0264-statement-of-financial-position';
function fig() {
  const o = [];
  const y = gridCards(o, [
    { head: 'Non-current assets', bullets: false, pal: [C.tealLight, C.tealDark], lines: ['Owned and used for more than a year', ['Land and buildings, machinery', C.muted]] },
    { head: 'Current assets', bullets: false, pal: [C.tealLight, C.tealDark], lines: ['Cash, or will become cash within a year', ['Inventory, trade receivables, cash', C.muted]] },
    { head: 'Non-current liabilities', bullets: false, pal: ['#f3d9c8', C.rust], lines: ['Owed, due after more than a year', ['Bank loans', C.muted]] },
    { head: 'Current liabilities', bullets: false, pal: ['#f3d9c8', C.rust], lines: ['Owed, due within a year', ['Trade payables, overdraft', C.muted]] },
  ], { y0: 110, cols: 2, size: 18 });
  return finish(o, y, 'The four elements', ['Current means within a year; non-current means longer than a year.', ['Trade receivables are owed to the business (an asset); trade payables are owed by it (a liability).', { fill: C.tealDark }]]);
}
export const figures = [
  { name: '01-four-elements', after: '## What the statement shows', svg: fig(),
    alt: 'Four cards. Non-current assets are owned and used for more than a year, such as land, buildings and machinery. Current assets are cash or will become cash within a year, such as inventory, trade receivables and cash. Non-current liabilities are owed and due after more than a year, such as bank loans. Current liabilities are owed and due within a year, such as trade payables and an overdraft.',
    caption: 'Assets and liabilities are split at one year into current and non-current.' },
];
