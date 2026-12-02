// Figure for AQA GCSE Chemistry 8462, Properties of small molecules: weak intermolecular forces and the alkane trend.
import { C, t, tc, circ, line, rect, card, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-properties-of-small-molecules';
const mol = (o, x, y) => { o.push(line(x - 24, y, x + 24, y, C.ink, 6)); o.push(circ(x - 24, y, 16, C.tealLight, C.tealDark, 3)); o.push(circ(x + 24, y, 16, C.tealLight, C.tealDark, 3)); };
function fig() {
  const o = []; const y0 = 100, h = 430;
  card(o, 50, y0, 380, h, 'Two kinds of attraction', C.tealLight, C.tealDark);
  mol(o, 130, 200); mol(o, 330, 200); mol(o, 130, 350); mol(o, 330, 350);
  o.push(`<line x1="164" y1="200" x2="296" y2="200" stroke="${C.rust}" stroke-width="3" stroke-dasharray="6 6"/>`);
  o.push(`<line x1="130" y1="224" x2="130" y2="326" stroke="${C.rust}" stroke-width="3" stroke-dasharray="6 6"/>`);
  o.push(`<line x1="330" y1="224" x2="330" y2="326" stroke="${C.rust}" stroke-width="3" stroke-dasharray="6 6"/>`);
  o.push(`<line x1="164" y1="350" x2="296" y2="350" stroke="${C.rust}" stroke-width="3" stroke-dasharray="6 6"/>`);
  o.push(line(80, 436, 120, 436, C.ink, 6)); o.push(t(130, 442, 'Covalent bond: strong, not broken', { size: 15 }));
  o.push(`<line x1="80" y1="466" x2="120" y2="466" stroke="${C.rust}" stroke-width="3" stroke-dasharray="6 6"/>`); o.push(t(130, 472, 'Intermolecular force: weak,', { size: 15 }));
  o.push(t(130, 492, 'overcome on melting and boiling', { size: 15 }));
  // alkane boiling points
  card(o, 450, y0, 400, h, 'Boiling points of alkanes / °C', C.cream, C.olive);
  const data = [['Methane, CH₄', -162], ['Ethane, C₂H₆', -89], ['Propane, C₃H₈', -42], ['Butane, C₄H₁₀', -1], ['Pentane, C₅H₁₂', 36]];
  const zero = 780, k = 0.85;
  o.push(line(zero, y0 + 70, zero, y0 + 370, C.ink, 2.5));
  data.forEach(([n, v], i) => {
    const y = y0 + 90 + i * 62, len = Math.abs(v) * k;
    o.push(t(470, y + 26, n, { size: 15, weight: 700 }));
    o.push(rect(v < 0 ? zero - len : zero, y + 6, Math.max(len, 2), 28, v < 0 ? '#dfe9f6' : '#f3d9c8', v < 0 ? C.blue : C.rust, 2.5, 3));
    o.push(t(v < 0 ? zero - len - 6 : zero + len + 6, y + 27, (v < 0 ? '−' : '') + Math.abs(v), { size: 15, weight: 700, anchor: v < 0 ? 'end' : 'start' }));
  });
  o.push(tc(615, y0 + 410, 'Boiling points rise as molecular size rises.', { size: 15, fill: C.muted }));
  return finish(o, y0 + h, 'Small molecules: weak forces between molecules', ['Melting or boiling overcomes the weak intermolecular forces, not the covalent bonds. Bigger molecules have stronger intermolecular forces.']);
}
export const figures = [{
  name: '01-small-molecules-forces', after: '## Size of molecule and the strength of the forces', svg: fig(),
  alt: 'Left: four small molecules, each two atoms joined by a thick line for a strong covalent bond that is not broken, with dashed lines between the molecules for weak intermolecular forces that are overcome on melting and boiling. Right: boiling points of alkanes in degrees Celsius: methane −162, ethane −89, propane −42, butane −1, pentane 36, rising as the molecules get bigger.',
  caption: 'Small molecules: weak intermolecular forces are overcome when they melt or boil; boiling points rise with molecular size.' }];
