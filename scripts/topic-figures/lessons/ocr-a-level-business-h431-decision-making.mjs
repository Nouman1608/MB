// Figures for OCR A Level Business H431, Decision making: the stages of a decision; Rowan Hill Hotels scorecard.
import { C, t, fin, table, steps, same } from './_ocr-bus-w4-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-decision-making';

function stages() {
  const st = steps(110, 112, 680, [
    { title: 'Set the objective', body: 'The objective sets the criteria for every later stage.' },
    { title: 'Gather information' },
    { title: 'Identify options', body: 'Include doing nothing.' },
    { title: 'Evaluate' },
    { title: 'Choose and implement' },
    { title: 'Review', body: 'Did the decision move the business towards its objective?' },
  ], { gap: 26 });
  return fin('The stages of a structured decision', [st.svg], 112 + st.h + 28, [
    'A standard model, not specification wording.',
  ]);
}

function scorecard() {
  same((4.662 - 4.2) / 4.2 * 100, 11, 'growth'); same(+(419580 / 4662000 * 100).toFixed(1), 9.0, 'margin');
  const ok = { fill: '#dce9e7' }, bad = { fill: '#f3d9c8' };
  const tb = table(60, 112, [{ w: 330, bold: true }, { w: 150, align: 'middle' }, { w: 150, align: 'middle' }, { w: 150, align: 'middle', bold: true }], [
    ['Objective', 'Target', 'Result', 'Target met?'],
    ['Revenue growth', '8%', '11%', { s: 'Met', ...ok }],
    ['Net profit margin', '12%', '9.0%', { s: 'Missed', ...bad }],
    ['Room occupancy', '80%', '84%', { s: 'Met', ...ok }],
    ['Staff turnover', 'Below 20%', '31%', { s: 'Missed', ...bad }],
    ['Guest satisfaction (out of 5)', '4.5', '4.6', { s: 'Met', ...ok }],
  ], { size: 17 });
  return fin('Rowan Hill Hotels: how successful?', [tb.svg], 112 + tb.h + 26, [
    'Three of five targets met: strong with customers, weak at turning sales into profit.',
    'A partial success: staff turnover is the priority.',
    'Financial measures show the result; non-financial measures help explain it.',
  ]);
}

export const figures = [
  { name: '01-stages', after: '## The stages of a decision', svg: stages(),
    alt: 'Six numbered steps joined by arrows: set the objective, gather information, identify options including doing nothing, evaluate, choose and implement, review. The objective sets the criteria for every later stage; the review checks whether the decision moved the business towards its objective.',
    caption: 'The stages of a structured decision, from setting the objective to review.' },
  { name: '02-rowan-hill', after: '## Worked example 2: how successful has the business been?', svg: scorecard(),
    alt: 'Scorecard for Rowan Hill Hotels. Revenue growth 11 percent against a target of 8 percent: met. Net profit margin 9.0 percent against 12 percent: missed. Room occupancy 84 percent against 80 percent: met. Staff turnover 31 percent against a target below 20 percent: missed. Guest satisfaction 4.6 out of 5 against 4.5: met. Three of five targets met, a partial success.',
    caption: 'Rowan Hill Hotels: results against targets show a partial success.' },
];
