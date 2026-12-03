// Figure for Edexcel IGCSE Accounting 4AC1, Types of business organisation (1.1): sole trader v partnership, with the notes' figures.
import { C, svg } from '../style.mjs';
import { table, ft, wrap } from '../edexcel-igcse-accounting-helpers.mjs';

export const slug = 'edexcel-igcse-accounting-4ac1-types-of-business-organisation';
const W = 900;

function fig() {
  const o = [];
  const raw = [
    ['Owners', 'One', 'Two or more'],
    ['Liability', 'Unlimited', 'Partners personally responsible for the firm’s debts'],
    ['Profit', 'All to the owner', 'Shared in the agreed ratio'],
    ['Continuity', 'Ends if the owner stops', 'Must be re-formed when a partner leaves or dies'],
    ['Key document', 'None required', 'Partnership agreement'],
    ['Example profit', '30,000', '45,000'],
    ['Who receives it', 'Owner keeps 30,000', 'Shared 3 : 2: 27,000 and 18,000'],
    ['Debts 60,000, assets 42,000', 'Shortfall 18,000 falls on the owner', 'Shortfall 18,000 falls on the partners'],
  ];
  const rows = [['Feature', 'Sole trader', 'Partnership'], ...raw.map(([a, b, c]) => [wrap(a, 22), wrap(b, 34), wrap(c, 34)])];
  const rowFills = { 6: C.cream, 7: C.cream, 8: C.cream };
  const tb = table(40, 100, [{ w: 200 }, { w: 300 }, { w: 320 }], rows, { size: 15, rowH: 52, headH: 44, boldFirstCol: true, rowFills, zebra: false });
  o.push(tb.svg);
  o.push(ft(40, 100 + tb.height + 30, 'Shaded rows: the same business facts worked through for each form. Both are treated as separate from their owners in the records.', 830, { size: 14, fill: C.muted }));
  return svg(W, 100 + tb.height + 56, 'Sole trader or partnership?', o.join('\n'));
}

export const figures = [
  { name: '01-sole-trader-v-partnership', after: '## Comparing organisations by five questions', svg: fig(),
    alt: 'Comparison table. Owners: sole trader one, partnership two or more. Liability: sole trader unlimited, partners personally responsible for the firm’s debts. Profit: all to the owner for a sole trader, shared in the agreed ratio for a partnership. Continuity: sole trader ends if the owner stops, partnership must be re-formed when a partner leaves or dies. Key document: none for a sole trader, a partnership agreement for a partnership. Example figures: a sole trader profit of 30,000 is kept by the owner; a partnership profit of 45,000 shared 3 to 2 gives 27,000 and 18,000; debts of 60,000 against assets of 42,000 leave a shortfall of 18,000 falling on the owner or the partners.',
    caption: 'How sole traders and partnerships differ, with the profit-sharing and liability figures.' },
];
