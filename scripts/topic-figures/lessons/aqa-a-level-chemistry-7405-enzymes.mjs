// Figure for AQA A-level Chemistry 7405, Enzymes: how an enzyme works and how an inhibitor drug blocks the active site.
import { C, t, tc, rect, arrow, path, line, finish, enzyme } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-enzymes';
const SUB = [C.cream, C.olive], INH = ['#f3d9c8', C.rust];
const sub = (o, x, y, w = 54, h = 32, [f, e] = SUB) => o.push(rect(x, y, w, h, f, e, 3, 6));
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 340, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 146, 'How an enzyme works', { size: 20, weight: 700, fill: C.tealDark }));
  const cy = 285, cols = [165, 450, 735];
  // column 1: substrate approaching
  enzyme(o, cols[0], cy); sub(o, cols[0] - 27, 170); o.push(t(cols[0] + 40, 192, 'substrate', { size: 15, fill: C.olive, weight: 700 }));
  o.push(arrow(cols[0], 206, cols[0], 236, { w: 3 }));
  o.push(tc(cols[0], cy + 22, 'active site', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(arrow(cols[0], cy + 6, cols[0], cy - 10, { w: 2.5, color: C.tealDark, marker: 'ahT' }));
  o.push(tc(cols[0], cy + 46, 'enzyme', { size: 16, weight: 700 }));
  // column 2: complex
  enzyme(o, cols[1], cy); sub(o, cols[1] - 27, cy - 48);
  o.push(tc(cols[1], cy + 40, 'enzyme', { size: 16, weight: 700 }));
  // column 3: products leave
  enzyme(o, cols[2], cy); sub(o, cols[2] - 55, 185, 40, 30); sub(o, cols[2] + 15, 185, 40, 30);
  o.push(tc(cols[2], 175, 'products', { size: 15, fill: C.olive, weight: 700 }));
  o.push(tc(cols[2], cy + 40, 'enzyme', { size: 16, weight: 700 }));
  o.push(arrow(268, cy, 348, cy, { w: 3.5 })); o.push(arrow(552, cy, 632, cy, { w: 3.5 }));
  const cap = [['1  Substrate fits the', 'active site'], ['2  Enzyme–substrate complex', 'forms; the reaction occurs with a', 'lower activation energy'], ['3  Products leave;', 'the enzyme is unchanged']];
  cap.forEach((ls, i) => ls.forEach((s, j) => o.push(tc(cols[i], 372 + j * 21, s, { size: 16 }))));
  // inhibitor panel
  o.push(rect(50, 470, 800, 265, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 506, 'Enzyme inhibitor drug', { size: 20, weight: 700, fill: C.rust }));
  const ecx = 200, ecy = 650;
  enzyme(o, ecx, ecy); sub(o, ecx - 27, ecy - 48, 54, 32, INH);
  sub(o, ecx - 27, 525);
  o.push(t(ecx + 40, 547, 'substrate', { size: 15, fill: C.olive, weight: 700 }));
  o.push(`<path d="M${ecx - 13},${575} L${ecx + 13},${595} M${ecx + 13},${575} L${ecx - 13},${595}" stroke="${C.rust}" stroke-width="5" stroke-linecap="round"/>`);
  o.push(t(ecx - 40, ecy - 58, 'inhibitor', { size: 15, fill: C.rust, weight: 700, anchor: 'end' }));
  o.push(tc(ecx, ecy + 46, 'enzyme', { size: 16, weight: 700 }));
  const st = ['1  The drug has a shape and groups like the substrate', '2  It binds in the active site', '3  The site is blocked, so the substrate cannot bind', '4  The rate of the enzyme-catalysed reaction falls'];
  st.forEach((s, i) => o.push(t(380, 580 + i * 36, s, { size: 17 })));
  return finish(o, 735, 'Enzyme action and enzyme inhibitors', ['An enzyme is a protein that acts as a catalyst. The substrate binds in the active site; an inhibitor drug blocks that site.']);
}
export const figures = [{
  name: '01-enzyme-and-inhibitor', after: '## Enzymes are protein catalysts', svg: fig(),
  alt: 'Top: three stages of enzyme action. The substrate fits the active site of the enzyme, an enzyme-substrate complex forms and the reaction occurs with a lower activation energy, then the products leave and the enzyme is unchanged. Bottom: an inhibitor drug with a shape like the substrate binds in the active site, so the substrate cannot bind and the rate falls.',
  caption: 'An enzyme binds its substrate in the active site and is unchanged; an inhibitor drug blocks the active site so the substrate cannot bind.' }];
