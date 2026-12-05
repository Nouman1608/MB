// Figure for AQA A-level Chemistry 7405, Electron configuration: Group 2 first ionisation energies (notes data).
import { C, t, tc, rect, finish, ax, line, dash } from './_aqa-chem-c01-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-electron-configuration';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 460, '#ffffff', C.panelEdge, 2.5, 14));
  const x0 = 190, y0 = 500, H = 320, W = 620, vmax = 1000;
  const Y = (v) => y0 - (v / vmax) * H;
  [0, 250, 500, 750, 1000].forEach((v) => { if (v) o.push(line(x0, Y(v), x0 + W, Y(v), '#dfe6e5', 1.5)); o.push(t(x0 - 12, Y(v) + 6, String(v), { size: 15, anchor: 'end', fill: C.muted })); });
  const d = [['Be', 900], ['Mg', 738], ['Ca', 590], ['Sr', 550], ['Ba', 503]];
  d.forEach(([e, v], i) => {
    const bx = x0 + 30 + i * 124;
    o.push(rect(bx, Y(v), 84, y0 - Y(v), '#b5d3cf', C.tealDark, 2.5, 4));
    o.push(tc(bx + 42, Y(v) - 10, String(v), { size: 18, weight: 700 }));
    o.push(tc(bx + 42, y0 + 28, e, { size: 20, weight: 700 }));
  });
  ax(o, x0, y0, W + 20, 360, 'Group 2 element (shells added down the group)', '');
  o.push('<text x="100" y="' + (y0 - 180) + '" font-size="17" font-weight="700" fill="' + C.ink + '" text-anchor="middle" transform="rotate(-90 100 ' + (y0 - 180) + ')">First ionisation energy / kJ mol⁻¹</text>');
  return finish(o, 570, 'Group 2 first ionisation energy falls down the group', ['Each outer electron is in a higher shell: further from the nucleus and more shielded, which outweighs the extra nuclear charge. This is evidence for shells.']);
}
export const figures = [{ name: '01-group2-first-ie', after: '## Evidence from Group 2 (Be–Ba)', svg: fig(),
  alt: 'Bar chart of first ionisation energy for Group 2: Be 900, Mg 738, Ca 590, Sr 550, Ba 503 kilojoules per mole. The values decrease down the group, evidence for shells.',
  caption: 'First ionisation energies (kJ mol⁻¹): Be 900, Mg 738, Ca 590, Sr 550, Ba 503. The fall down the group is evidence for shells.' }];
