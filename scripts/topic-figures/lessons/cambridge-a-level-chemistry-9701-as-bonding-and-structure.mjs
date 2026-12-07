// Figure for Cambridge A Level Chemistry 9701 (AS), Bonding and structure: deducing structure type from data (notes flowchart).
import { C, t, tc, bx, arrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-bonding-and-structure';
function fig() {
  const o = [];
  const qs = [['Conducts as a solid?', 'giant metallic', '(or graphite)', C.olive],
    ['Conducts only when molten or dissolved?', 'giant ionic', '', C.blue],
    ['Never conducts, very high m.p., insoluble?', 'giant molecular', '', C.rust],
    ['Never conducts, low m.p.?', 'simple molecular', 'then use solubility to judge polarity', C.tealDark]];
  qs.forEach((q, i) => {
    const y = 110 + i * 110;
    bx(o, 50, y, 400, 70, [q[0]], { size: 18, head: false, fill: '#fbf1d2', edge: C.olive });
    o.push(arrow(454, y + 35, 556, y + 35, { w: 4 })); o.push(tc(505, y + 24, 'yes', { size: 16, weight: 700, fill: C.tealDark }));
    bx(o, 560, y, 290, 70, q[2] ? [q[1], q[2]] : [q[1]], { size: q[2] ? 15 : 18, fill: C.tealLight, edge: q[3] });
    if (i < 3) { o.push(arrow(250, y + 72, 250, y + 108, { w: 4 })); o.push(t(264, y + 96, 'no', { size: 16, weight: 700, fill: C.rust })); }
  });
  return finish(o, 540, 'Deducing the structure type', ['Work down the questions in order; the first yes decides the structure. Giant molecular substances (SiO₂, diamond) never conduct; graphite conducts along its layers.']);
}
export const figures = [{ name: '01-deduction', after: '## Deducing structure from data', svg: fig(),
  alt: 'Flow chart. Conducts as a solid: giant metallic. If not, conducts only when molten or dissolved: giant ionic. If not, never conducts, very high melting point and insoluble: giant molecular. If not, never conducts with a low melting point: simple molecular.',
  caption: 'Deducing a structure type from conductivity, melting point and solubility.' }];
