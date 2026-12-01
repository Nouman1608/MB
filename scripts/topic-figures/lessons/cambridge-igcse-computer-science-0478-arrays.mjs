import { C, svg, t } from '../style.mjs';
import { box, tc, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-arrays';

const marks = [12, 18, 9, 20, 15];
const high = [12, 18, 18, 20, 20];
const x0 = 175, cw = 120, gap = 5;
let body = '';
body += t(30, 178, 'Marks', { size: 20, weight: 700 });
body += t(30, 288, 'Highest', { size: 20, weight: 700 });
body += t(30, 312, 'so far', { size: 17, fill: C.muted });
marks.forEach((v, i) => {
  const x = x0 + i * (cw + gap);
  body += t(x + cw / 2, 140, `Marks[${i + 1}]`, { size: 17, weight: 700, fill: C.muted, anchor: 'middle' });
  body += box(x, 152, cw, 52, [String(v)], { fill: C.tealLight, edge: C.tealDark, size: 24 });
  const changed = i === 0 || high[i] !== high[i - 1];
  body += box(x, 260, cw, 52, [String(high[i])], { fill: changed ? C.cream : '#ffffff', edge: changed ? C.olive : C.panelEdge, size: 24 });
  body += `<line x1="${x + cw / 2}" y1="204" x2="${x + cw / 2}" y2="258" stroke="${C.ink}" stroke-width="2" stroke-dasharray="5 5"/>`;
});
// reason lines under each cell, wrapped manually
const reason = [['start:', 'Marks[1]'], ['18 > 12:', 'replace'], ['9 is not', 'bigger: keep'], ['20 > 18:', 'replace'], ['15 is not', 'bigger: keep']];
reason.forEach((r, i) => {
  const x = x0 + i * (cw + gap) + cw / 2;
  body += tc(x, 340, r, { size: 16, fill: C.muted });
});
body += box(175, 410, 620, 70, [['Output: Highest = 20', { size: 24, weight: 700 }], ['Start with the first element, then replace Highest whenever a bigger value is found.', { size: 16, weight: 400, fill: C.muted }]], { fill: '#ffffff', edge: C.tealDark, head: false, lh: 30 });

export const figures = [{
  name: '01-highest-trace',
  after: '## One-dimensional arrays',
  svg: svg(W, 520, 'Finding the highest value', body, 'Marks[1] to Marks[5] hold 12, 18, 9, 20 and 15'),
  alt: 'An array Marks with five elements, 12, 18, 9, 20 and 15, indexed 1 to 5. A second row shows the value of Highest as the loop goes along: 12, then 18, 18, 20 and 20. Highest is replaced at 18 and at 20, and the final answer is 20.',
  caption: 'Finding the highest value: start with Marks[1] and replace Highest whenever a bigger value is found.',
}];
