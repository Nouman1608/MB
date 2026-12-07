// Kestle Leisure: five tools, one proposal.
import { C, t, fin, table, GOOD, BAD, MID } from './_ocr-bus-afin-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-conflicts-in-business-decision-making';

function build() {
  const y = (s) => ({ s, fill: GOOD, bold: true });
  const n = (s) => ({ s, fill: BAD, bold: true });
  const m = (s) => ({ s, fill: MID, bold: true });
  const tb = table(50, 120, [{ w: 170, bold: true }, { w: 240 }, { w: 120, align: 'middle' }, { w: 270 }], [
    ['Tool', 'Result', 'Points towards', 'What the tool leaves out'],
    ['Decision tree', 'Net gain £280,000', y('Yes'), 'Timing of cash; qualitative factors'],
    ['Payback', '3.56 years; target 3 years', n('No'), 'Cash after payback; time value of money'],
    ['ARR', '11.2%; target 15%', n('No'), 'Timing of cash'],
    ['NPV at 10%', '+£73,840', y('Yes'), 'Depends on the discount rate chosen'],
    ['NPV at 15%', '+£480', m('Marginal'), 'Depends on the discount rate chosen'],
    ['Ansoff\'s matrix', 'Related diversification', m('Caution'), 'Any figures at all'],
  ], { size: 16, zebra: false });
  return fin('Kestle Leisure: one proposal, five tools', [tb.svg, t(50, 108, '£500,000 trampoline park for families', { size: 17, weight: 700, fill: C.tealDark })], 120 + tb.h + 26, [
    'The tools disagree because they measure different things, not because one is wrong.',
    'The tree adds up cash without discounting it; NPV discounts later cash.',
    'NPV shows the value depends on the cost of finance: +£73,840 at 10%, +£480 at 15%.',
  ]);
}

export const figures = [
  { name: '01-kestle-tools', after: '### Summary of the results', svg: build(),
    alt: 'Table of results for Kestle Leisure\'s 500,000 pound trampoline park. Decision tree: net gain 280,000 pounds, points to yes. Payback: 3.56 years against a 3-year target, no. ARR: 11.2 percent against a 15 percent target, no. NPV at 10 percent: plus 73,840 pounds, yes. NPV at 15 percent: plus 480 pounds, marginal. Ansoff matrix: related diversification, caution. A final column lists what each tool leaves out.',
    caption: 'Kestle Leisure: five decision-making tools give different answers because each measures something different.' },
];
