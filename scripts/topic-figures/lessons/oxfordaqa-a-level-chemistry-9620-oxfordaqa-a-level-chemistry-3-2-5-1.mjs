// Figure for OxfordAQA A-level Chemistry 9620, 3.2.5.1 General properties of transition metals: is the 3d sub-level incomplete?
import { C, t, tc, rect, line, finish, pn } from './_oxa-chem-g3-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-2-5-1';
// Draw five 3d orbital boxes holding n electrons (up arrows first, then down arrows: Hund's rule).
function boxes(o, x, y, n) {
  for (let i = 0; i < 5; i++) {
    o.push(rect(x + i * 40, y, 40, 40, '#ffffff', C.ink, 2.5, 0));
    const up = n > i, dn = n > 5 + i;
    if (up) o.push(`<path d="M${x + i * 40 + 13},${y + 33} L${x + i * 40 + 13},${y + 8} M${x + i * 40 + 7},${y + 15} L${x + i * 40 + 13},${y + 7} L${x + i * 40 + 19},${y + 15}" stroke="${C.blue}" stroke-width="3" fill="none" stroke-linecap="round"/>`);
    if (dn) o.push(`<path d="M${x + i * 40 + 27},${y + 7} L${x + i * 40 + 27},${y + 33} M${x + i * 40 + 21},${y + 25} L${x + i * 40 + 27},${y + 33} L${x + i * 40 + 33},${y + 25}" stroke="${C.rust}" stroke-width="3" fill="none" stroke-linecap="round"/>`);
  }
}
function fig() {
  const o = [];
  pn(o, 50, 110, 800, 440, 'Count the 3d electrons in the atom or ion');
  const rows = [['Ti⁴⁺', 0, 'no', 'TiO₂ is white'], ['Ti³⁺', 1, 'yes', 'coloured compounds'], ['Fe³⁺', 5, 'yes', 'coloured complexes'], ['Cu²⁺', 9, 'yes', 'coloured, e.g. blue [Cu(H₂O)₆]²⁺'], ['Zn²⁺', 10, 'no', 'white; zinc is not a transition metal']];
  o.push(t(70, 170, 'Species', { size: 15, weight: 700, fill: C.muted })); o.push(t(190, 170, '3d electrons', { size: 15, weight: 700, fill: C.muted }));
  o.push(t(420, 170, 'Incomplete 3d?', { size: 15, weight: 700, fill: C.muted })); o.push(t(545, 170, 'Consequence', { size: 15, weight: 700, fill: C.muted }));
  rows.forEach(([sp, n, inc, cons], i) => {
    const y = 190 + i * 70;
    o.push(line(70, y - 6, 830, y - 6, C.panelEdge, 1.5));
    o.push(t(70, y + 34, sp, { size: 24, weight: 700, fill: C.tealDark }));
    boxes(o, 190, y + 4, n);
    o.push(t(398, y + 33, `3d${'⁰¹²³⁴⁵⁶⁷⁸⁹'[n] || '¹⁰'}`, { size: 17, weight: 700 }));
    o.push(t(440, y + 33, inc, { size: 20, weight: 700, fill: inc === 'yes' ? C.tealDark : C.rust }));
    o.push(t(545, y + 24, cons, { size: 14 }));
  });
  return finish(o, 560, 'Is the d sub-level incomplete?', ['Remove the 4s electrons first, then 3d electrons, until the charge is reached, then count the 3d electrons. Between 1 and 9 means incomplete. Copper counts because Cu²⁺ is 3d⁹; zinc does not because Zn²⁺ is 3d¹⁰.']);
}
export const figures = [{ name: '01-incomplete-d-sublevel', after: '## The incomplete d sub-level', svg: fig(),
  alt: 'Five rows of 3d orbital boxes. Ti4+ has 3d0 (empty), not incomplete, TiO2 is white. Ti3+ has one 3d electron, incomplete, coloured compounds. Fe3+ has five 3d electrons, one in each box, incomplete, coloured complexes. Cu2+ has nine 3d electrons, incomplete, coloured complexes such as blue [Cu(H2O)6]2+. Zn2+ has ten 3d electrons, all boxes full, not incomplete, white compounds, so zinc is not a transition metal.',
  caption: 'A transition metal atom or ion has an incomplete 3d sub-level: Ti³⁺, Fe³⁺ and Cu²⁺ do; Ti⁴⁺ and Zn²⁺ do not.' }];
