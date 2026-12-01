// Figure for OxfordAQA IGCSE Chemistry 9202, Identification of common gases: elimination order for an unknown gas.
import { C, t, tc, rect, arrow, lines, finish } from './_oaqa-igcse-chem-9202-helpers.mjs';
export const slug = 'oxfordaqa-igcse-chemistry-9202-identification-of-common-gases';
function fig() {
  const o = []; const rows = [
    ['1', 'Smell?', ['Sharp, choking: ammonia or chlorine (step 2).', 'No smell: go to step 3.']],
    ['2', 'Damp litmus', ['Red litmus turns blue: ammonia.', 'Blue litmus turns red, then white: chlorine.']],
    ['3', 'Lighted splint', ['A pop: hydrogen.']],
    ['4', 'Glowing splint', ['The splint relights: oxygen.']],
    ['5', 'Limewater', ['Cloudy white: carbon dioxide.']],
  ];
  let y = 100;
  rows.forEach(([n, step, res]) => {
    const h = res.length > 1 ? 84 : 64;
    o.push(rect(50, y, 270, h, C.tealLight, C.tealDark, 3, 12));
    o.push(`<circle cx="86" cy="${y + h / 2}" r="17" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(tc(86, y + h / 2 + 7, n, { size: 19, weight: 700 }));
    o.push(t(116, y + h / 2 + 7, step, { size: 20, weight: 700, fill: C.tealDark }));
    o.push(arrow(326, y + h / 2, 366, y + h / 2, { color: C.tealDark, marker: 'ahT' }));
    o.push(rect(372, y, 478, h, '#ffffff', C.panelEdge, 2.5, 12));
    lines(o, 390, y + h / 2 - (res.length - 1) * 12 + 6, res, 520, { size: 17, lh: 1.4 });
    y += h + 22;
  });
  return finish(o, y - 22, 'Identifying an unknown gas', ['A splint going out tells you only what the gas is not (not hydrogen, not oxygen). It never confirms carbon dioxide.']);
}
export const figures = [{
  name: '01-unknown-gas-order', after: '## Worked example 2: identifying an unknown gas', svg: fig(),
  alt: 'Five numbered steps for an unknown gas. Step 1, smell: sharp and choking means ammonia or chlorine, go to step 2; no smell, go to step 3. Step 2, damp litmus: red litmus turns blue for ammonia; blue litmus turns red then white for chlorine. Step 3, lighted splint: a pop means hydrogen. Step 4, glowing splint: it relights for oxygen. Step 5, limewater: cloudy white means carbon dioxide. A splint going out only shows what the gas is not and never confirms carbon dioxide.',
  caption: 'Work through the tests in order; each result names one gas.' }];
