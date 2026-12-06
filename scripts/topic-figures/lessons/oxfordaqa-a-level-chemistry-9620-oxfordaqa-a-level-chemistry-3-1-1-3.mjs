// OxfordAQA A-level Chemistry 9620 3.1.1.3 Electron configuration: filling order and orbital boxes, shown for potassium.
import { C, t, tc, rect, line, finish, orbBox } from './_oxa-chem-g1-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-1-3';
function fig() {
  const o = [];
  // [label, orbitals, electrons in K (19)]
  const rows = [['4p', 3, []], ['3d', 5, []], ['4s', 1, [1]], ['3p', 3, [2, 2, 2]], ['3s', 1, [2]], ['2p', 3, [2, 2, 2]], ['2s', 1, [2]], ['1s', 1, [2]]];
  const y0 = 120, rh = 56;
  o.push(rect(50, 110, 800, 8 * rh + 30, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(`<line x1="96" y1="${y0 + 8 * rh}" x2="96" y2="${y0 + 8}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(`<text x="76" y="${y0 + 4 * rh}" font-size="16" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 76 ${y0 + 4 * rh})">Energy (not to scale)</text>`);
  rows.forEach(([lab, n, e], i) => {
    const y = y0 + i * rh + 10;
    o.push(tc(150, y + 27, lab, { size: 22, weight: 700, fill: C.tealDark }));
    for (let k = 0; k < n; k++) orbBox(o, 200 + k * 46, y, e[k] || 0);
    const tot = e.reduce((a, b) => a + b, 0);
    if (tot) o.push(t(200 + 5 * 46 + 30, y + 27, `${lab}${'⁰¹²³⁴⁵⁶'[tot]}`.replace('⁰', ''), { size: 20, weight: 700, fill: tot ? C.ink : C.muted }));
  });
  o.push(t(640, y0 + 8 * rh - 7 * rh + 30, 'Capacity', { size: 15, weight: 700, fill: C.muted }));
  o.push(t(640, y0 + 8 * rh - 7 * rh + 54, 's: 2, p: 6, d: 10', { size: 15, fill: C.muted }));
  return finish(o, 110 + 8 * rh + 30, 'Filling order and orbital boxes: potassium', ['Potassium (Z = 19) is 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹. The 4s sub-shell fills before 3d. Each box is one orbital holding up to two electrons of opposite spin.']);
}
export const figures = [{ name: '01-filling-order-potassium', after: '## Shells, sub-shells and orbitals', svg: fig(),
  alt: 'Orbital box diagram, energy increasing upwards, for potassium with 19 electrons. From the bottom: 1s one box with two electrons, 2s one box with two, 2p three boxes each with two, 3s one box with two, 3p three boxes each with two, 4s one box with one electron, 3d five empty boxes, 4p three empty boxes. The 4s sub-shell sits below 3d.',
  caption: 'Orbital boxes for potassium: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹, with 4s filling before 3d.' }];
