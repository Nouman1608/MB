// Best score per player trace (notes: "Worked reminder: best score per player").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, table, ctext } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-dictionaries';
const scores = [['Ana', 40], ['Ben', 55], ['Ana', 62], ['Cy', 30], ['Ben', 48]];
const best = {}; const rows = [['Step', 'Pair read', 'What happens', 'best afterwards']];
scores.forEach(([n, s], i) => {
  let act;
  if (!(n in best)) { best[n] = s; act = 'new player: added'; }
  else if (s > best[n]) { best[n] = s; act = 'better score: replaced'; }
  else act = 'worse score: no change';
  rows.push([String(i + 1), `("${n}", ${s})`, act, '{' + Object.entries(best).map(([k, v]) => `${k}: ${v}`).join(', ') + '}']);
});
assert.deepEqual(best, { Ana: 62, Ben: 55, Cy: 30 });
let b = table(40, 120, [70, 170, 280, 300], rows, { rh: 52, size: 20, aligns: ['c', 'l', 'l', 'l'], fills: (r, c) => (rows[r][2].startsWith('worse') ? C.cream : (r % 2 ? '#ffffff' : C.tealLight)) });
b += ctext(450, 120 + 6 * 52 + 40, 'Final result: {Ana: 62, Ben: 55, Cy: 30}', { size: 20, weight: 700 });
b += t(40, 120 + 6 * 52 + 80, 'Key: cream row = the pair changes nothing.', { size: 16, fill: C.muted });
export const figures = [{
  name: '01-best-score-trace',
  after: '## Worked example: keeping the best score for each player',
  svg: svg(W, 120 + 6 * 52 + 110, 'Best score per player: trace', b),
  alt: 'Trace of five pairs. Ana 40 is added; Ben 55 is added; Ana 62 replaces 40; Cy 30 is added; Ben 48 changes nothing. Final dictionary Ana 62, Ben 55, Cy 30.',
  caption: 'Each (name, score) pair either adds a new player, replaces a lower stored score or changes nothing, giving Ana 62, Ben 55, Cy 30.',
}];
