// Figure for OxfordAQA A-level Chemistry 9620, 3.3.2.1 Fractional distillation of crude oil: column and boiling points.
import { C, t, tc, rect, line, arrow, finish, pn } from './_oxa-chem-g3-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-2-1';
function fig() {
  const o = [];
  pn(o, 50, 110, 340, 440, 'Fractionating column');
  o.push(rect(115, 195, 90, 275, C.tealLight, C.ink, 4, 8));
  for (let i = 1; i < 6; i++) o.push(line(115, 195 + i * 45.8, 205, 195 + i * 45.8, C.ink, 2));
  o.push(arrow(85, 470, 85, 195, { w: 4, color: C.blue }));
  o.push(tc(85, 180, 'cooler', { size: 14, weight: 700, fill: C.blue })); o.push(tc(85, 492, 'hotter', { size: 14, weight: 700, fill: C.rust }));
  const lab = (y, ls, fill = C.ink) => ls.forEach((s, i) => o.push(t(222, y + i * 19, s, { size: 14, weight: i ? 400 : 700, fill })));
  lab(196, ['Top: short chains,', 'low boiling points', '(some leave as gases)'], C.blue);
  lab(306, ['Each hydrocarbon', 'condenses where the', 'column is cooler than', 'its boiling point'], C.tealDark);
  lab(420, ['Bottom: long chains,', 'high boiling points;', 'residue leaves'], C.rust);
  o.push(arrow(160, 524, 160, 474, { w: 4, color: C.rust, marker: 'ahR' }));
  o.push(t(176, 520, 'heated crude oil in', { size: 14, weight: 700, fill: C.rust }));
  pn(o, 410, 110, 440, 440, 'Boiling points / °C (approx.)');
  const bars = [['butane', -1, C.teal], ['pentane', 36, C.teal], ['hexane', 69, C.teal], ['pentane', 36, C.teal], ['2-methylbutane', 28, C.rust], ['2,2-dimethylpropane', 10, C.rust]];
  const x0 = 640, k = 2.6;
  bars.forEach(([n, v, col], i) => {
    const y = 180 + i * 56 + (i > 2 ? 40 : 0), w = Math.max(Math.abs(v) * k, 3);
    if (i === 0 || i === 3) o.push(t(430, y - 12, i ? 'Same formula C₅H₁₂: branching lowers it' : 'Longer chain: higher boiling point', { size: 14, weight: 700, fill: C.tealDark }));
    o.push(rect(v < 0 ? x0 - w : x0, y, w, 34, col, C.ink, 2.5, 4));
    o.push(t(x0 - 12 - (v < 0 ? w : 0), y + 24, n, { size: 15, weight: 700, anchor: 'end' }));
    o.push(t(x0 + (v < 0 ? 12 : w + 10), y + 24, String(v).replace('-', '−'), { size: 15, weight: 700 }));
  });
  o.push(line(x0, 172, x0, 330, C.ink, 2)); o.push(line(x0, 380, x0, 540, C.ink, 2));
  return finish(o, 560, 'Why crude oil separates', ['Boiling point rises with chain length because van der Waals forces between molecules get stronger; branching gives fewer contacts and a lower boiling point. Fractional distillation is physical: no covalent bonds break.']);
}
export const figures = [{ name: '01-column-bp', after: '### Branching lowers boiling point', svg: fig(),
  alt: 'Left: a fractionating column, cooler at the top and hotter at the bottom, with heated crude oil entering at the bottom. Short chains with low boiling points leave at the top, some as gases; each hydrocarbon condenses where the column is cooler than its boiling point; long chains with high boiling points collect at the bottom and the residue leaves. Right: boiling points in degrees Celsius. Butane minus 1, pentane 36, hexane 69, so longer chains boil higher. For C5H12 isomers: pentane 36, 2-methylbutane 28, 2,2-dimethylpropane 10, so branching lowers the boiling point.',
  caption: 'Crude oil separates by boiling point: longer chains boil higher, branching lowers the boiling point.' }];
