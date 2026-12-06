// Figure for OxfordAQA A-level Chemistry 9620, 3.3.1.2 Reaction mechanisms: curly arrows for nucleophilic substitution and radical step counts.
import { C, t, tc, rect, arrow, curly, lonePair, bond, lab, finish, pn } from './_oxa-chem-g3-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-1-2';
function fig() {
  const o = [];
  pn(o, 50, 110, 800, 290, 'Curly arrows: nucleophilic substitution (R groups not shown)');
  const y = 300, nu = 120, c = 250, x = 380;
  o.push(bond(c + 14, y, x - 18, y, {}));
  lab(o, c, y, 'C', { size: 22, r: 17 }); lab(o, x, y, 'X', { size: 22, r: 17 });
  o.push(tc(nu, y + 8, 'Nu^−^', { size: 24, weight: 700 }));
  o.push(lonePair(nu - 10, y - 30, 'up'));
  o.push(tc(c + 4, y + 52, 'δ+', { size: 17, weight: 700, fill: C.blue })); o.push(tc(x + 6, y + 52, 'δ−', { size: 17, weight: 700, fill: C.blue }));
  o.push(curly(nu - 8, y - 38, 180, y - 110, c - 6, y - 20, { n: '1' }));
  o.push(curly(c + 62, y - 6, 345, y - 95, x - 6, y - 22, { n: '2' }));
  o.push(arrow(430, y, 520, y, { w: 4 }));
  o.push(tc(640, y + 8, 'Nu', { size: 24, weight: 700 })); o.push(bond(658, y, 690, y, { gap2: 0 }));
  lab(o, 704, y, 'C', { size: 22, r: 17 });
  o.push(tc(800, y + 8, 'X^−^', { size: 24, weight: 700 })); o.push(lonePair(790, y - 30, 'up'));
  o.push(t(70, 380, '1: lone pair on the nucleophile to the δ+ carbon.   2: the C–X bond to X, which leaves as X^−^.', { size: 16 }));
  pn(o, 50, 420, 800, 210, 'Radical steps: no curly arrows, one balanced equation per step');
  const rows = [['Initiation', '0 radicals → 2', 'radicals made, usually by UV light breaking a weak bond'], ['Propagation', '1 radical → 1', 'the chain continues'], ['Termination', '2 radicals → 0', 'two radicals pair up and the chain stops']];
  rows.forEach(([a, b, d], i) => {
    const yy = 502 + i * 42;
    o.push(rect(70, yy - 26, 150, 34, C.tealLight, C.tealDark, 2, 8)); o.push(t(82, yy - 3, a, { size: 17, weight: 700, fill: C.tealDark }));
    o.push(t(240, yy - 3, b, { size: 17, weight: 700 })); o.push(t(430, yy - 3, d, { size: 14, fill: C.muted }));
  });
  return finish(o, 640, 'Drawing mechanisms', ['A curly arrow shows an electron pair moving: it starts at a lone pair or the middle of a bond, and ends at an atom or between two atoms. Radical steps show a dot for the unpaired electron instead.']);
}
export const figures = [{ name: '01-curly-arrows', after: '## Free-radical mechanisms', svg: fig(),
  alt: 'Top: nucleophilic substitution with two curly arrows. Arrow 1 starts at a lone pair on the nucleophile Nu- and ends at the delta-plus carbon, forming a new C-Nu bond. Arrow 2 starts on the C-X bond and ends at X, which leaves as X-. Bottom: radical steps use no curly arrows: initiation goes from 0 radicals to 2, propagation from 1 radical to 1, termination from 2 radicals to 0.',
  caption: 'Curly arrows for nucleophilic substitution (lone pair to carbon, C–X bond to X), and radical step counts: initiation 0 → 2, propagation 1 → 1, termination 2 → 0.' }];
