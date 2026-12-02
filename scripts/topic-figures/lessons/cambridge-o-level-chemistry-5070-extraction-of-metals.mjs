// Figure for Cambridge O Level Chemistry 5070, Extraction of metals: the blast furnace.
import { C, t, tc, rect, line, arrow, path, kv, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-extraction-of-metals';
function fig() {
  const o = [];
  o.push(rect(50, 100, 380, 440, '#ffffff', C.panelEdge, 2.5, 14));
  // raw material boxes
  [['Hematite', 62], ['Coke', 178], ['Limestone', 294]].forEach(([s, x]) => { o.push(rect(x, 114, 104, 30, C.cream, C.olive, 2.5, 6)); o.push(tc(x + 52, 135, s, { size: 15, weight: 700 })); });
  o.push(arrow(114, 146, 205, 192, { w: 3 })); o.push(arrow(230, 146, 235, 192, { w: 3 })); o.push(arrow(346, 146, 265, 192, { w: 3 }));
  // furnace body
  o.push(path('M185,196 L285,196 L320,380 L295,495 L175,495 L150,380 Z', { fill: '#e7dcc8', w: 4 }));
  // hearth: iron below slag
  o.push(`<path d="M177,470 L293,470 L295,495 L175,495 Z" fill="#9aa5b1"/>`);
  o.push(`<path d="M180,448 L290,448 L293,470 L177,470 Z" fill="#d8b48a"/>`);
  o.push(path('M185,196 L285,196 L320,380 L295,495 L175,495 L150,380 Z', { w: 4 }));
  // hot air
  o.push(arrow(76, 405, 148, 405, { color: C.rust, marker: 'ahR', w: 4 })); o.push(t(68, 388, 'Hot air', { size: 15, weight: 700, fill: C.rust }));
  o.push(arrow(400, 405, 324, 405, { color: C.rust, marker: 'ahR', w: 4 })); o.push(t(332, 388, 'Hot air', { size: 15, weight: 700, fill: C.rust }));
  // outputs
  o.push(line(293, 459, 332, 459, C.ink, 2)); o.push(t(338, 464, 'Slag', { size: 15, weight: 700 }));
  o.push(line(293, 483, 332, 483, C.ink, 2)); o.push(t(338, 488, 'Molten iron', { size: 15, weight: 700 }));
  o.push(rect(450, 100, 400, 440, C.tealLight, C.tealDark, 3, 14));
  o.push(t(468, 134, 'Raw materials and their jobs', { size: 19, weight: 700, fill: C.tealDark }));
  const y = kv(o, 468, 146, 92, 290, [['Hematite', 'provides iron(III) oxide'], ['Coke', 'burns for heat; forms carbon monoxide'], ['Limestone', 'decomposes to calcium oxide, which removes silicon dioxide'], ['Hot air', 'supplies oxygen to burn the coke']], { size: 15, rowH: [36, 52, 56, 36] });
  o.push(t(468, y + 36, 'The five equations', { size: 19, weight: 700, fill: C.tealDark }));
  ['(a) C + O₂ → CO₂', '(b) CO₂ + C → 2CO', '(c) Fe₂O₃ + 3CO → 2Fe + 3CO₂', '(d) CaCO₃ → CaO + CO₂', '(e) CaO + SiO₂ → CaSiO₃'].forEach((s, i) => o.push(t(468, y + 70 + i * 32, s, { size: 17, weight: 700 })));
  return finish(o, 540, 'The blast furnace', ['In (c) Fe₂O₃ is reduced and CO is the reducing agent. In (e) basic CaO and acidic SiO₂ form the slag, calcium silicate, which floats on the molten iron and is run off.']);
}
export const figures = [{
  name: '01-blast-furnace', after: '### Raw materials and their jobs', notesAfter: '## Blast furnace: raw materials',
  check: ['hematite', 'coke', 'limestone', 'slag'], svg: fig(),
  alt: 'A blast furnace. Hematite, coke and limestone are fed in at the top and hot air blows in near the bottom. At the base, slag floats on molten iron. Jobs: hematite provides iron(III) oxide; coke burns for heat and forms carbon monoxide; limestone decomposes to calcium oxide, which removes silicon dioxide; hot air supplies oxygen to burn the coke. The five equations are (a) C + O₂ → CO₂, (b) CO₂ + C → 2CO, (c) Fe₂O₃ + 3CO → 2Fe + 3CO₂, (d) CaCO₃ → CaO + CO₂ and (e) CaO + SiO₂ → CaSiO₃.',
  caption: 'Blast furnace: raw materials and their jobs, and the five equations (a) to (e).' }];
