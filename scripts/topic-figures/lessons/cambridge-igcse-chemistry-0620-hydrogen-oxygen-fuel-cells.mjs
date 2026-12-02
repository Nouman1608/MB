// Hydrogen-oxygen fuel cell and how it compares with a battery and burning (0620 5.3).
import { C, t, rect, arrow, band, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-hydrogen-oxygen-fuel-cells';
function fig() {
  const o = [];
  o.push(rect(300, 130, 300, 150, C.tealLight, C.tealDark, 3.5, 16));
  o.push(t(450, 192, 'Hydrogen–oxygen', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(450, 220, 'fuel cell', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(450, 250, 'no flame', { size: 16, anchor: 'middle', fill: C.muted }));
  // inputs
  o.push(arrow(70, 185, 292, 185, { color: C.blue, w: 4 }));
  o.push(t(70, 142, 'hydrogen, H₂', { size: 18, weight: 700, fill: C.blue }));
  o.push(t(70, 164, '(supplied continuously)', { size: 15, fill: C.muted }));
  o.push(arrow(70, 255, 292, 255, { color: C.blue, w: 4 }));
  o.push(t(70, 212, 'oxygen, O₂', { size: 18, weight: 700, fill: C.blue }));
  o.push(t(70, 234, '(usually from air)', { size: 15, fill: C.muted }));
  // outputs
  o.push(arrow(608, 185, 830, 185, { color: C.olive, marker: 'ahO', w: 4 }));
  o.push(t(620, 164, 'electricity', { size: 18, weight: 700, fill: C.olive }));
  o.push(arrow(608, 255, 830, 255, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(t(620, 284, 'water, H₂O', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(620, 306, '(the only chemical product)', { size: 15, fill: C.muted }));
  o.push(t(450, 330, '2H₂ + O₂ → 2H₂O', { size: 26, weight: 700, anchor: 'middle' }));
  // comparison table
  const cols = [['', 40, 220], ['Fuel cell', 260, 200], ['Battery', 460, 200], ['Burning hydrogen', 660, 200]];
  cols.forEach(([h, x, w], i) => { if (h) { o.push(rect(x, 360, w - 6, 40, C.tealDark, C.tealDark, 2, 8)); o.push(t(x + (w - 6) / 2, 387, h, { size: 17, weight: 700, anchor: 'middle', fill: '#ffffff' })); } });
  const rows = [
    ['Reactants', 'supplied continuously', 'fixed amount inside', 'supplied continuously'],
    ['Energy out mainly as', 'electricity', 'electricity', 'heat (flame)'],
    ['Stops when', 'fuel supply stops', 'reactants used up', 'fuel supply stops'],
  ];
  rows.forEach((r, i) => {
    const y = 410 + i * 52;
    o.push(rect(40, y, 820, 46, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    o.push(t(54, y + 30, r[0], { size: 16, weight: 700, fill: C.tealDark }));
    [260, 460, 660].forEach((x, k) => o.push(t(x + 97, y + 30, r[k + 1], { size: 16, anchor: 'middle' })));
  });
  return done(o, 600, 'The hydrogen–oxygen fuel cell');
}
export const figures = [{
  name: '01-fuel-cell-and-comparison', after: '## What a fuel cell does', svg: fig(),
  alt: 'A hydrogen-oxygen fuel cell: hydrogen, supplied continuously, and oxygen, usually from air, go in; electricity and water, the only chemical product, come out; 2H2 plus O2 gives 2H2O with no flame. A table compares a fuel cell, a battery and burning hydrogen: reactants supplied continuously, fixed amount inside, supplied continuously; energy out mainly as electricity, electricity, heat; stops when the fuel supply stops, the reactants are used up, the fuel supply stops.',
  caption: 'A hydrogen–oxygen fuel cell makes electricity with water as the only chemical product; compared with a battery and with burning.' }];
