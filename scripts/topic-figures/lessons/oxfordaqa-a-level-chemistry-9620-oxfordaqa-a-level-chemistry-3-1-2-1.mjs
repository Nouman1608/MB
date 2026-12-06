// OxfordAQA A-level Chemistry 9620 3.1.2.1 Relative atomic mass and relative molecular mass: Mr of CuSO4.5H2O as a bar.
import { C, t, tc, rect, line, finish } from './_oxa-chem-g1-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-2-1';
function fig() {
  const o = [];
  const segs = [['Cu', 63.5, '63.5', C.rust, '#fff'], ['S', 32.1, '32.1', C.mustard, C.ink], ['4 O', 64.0, '4(16.0) = 64.0', C.tealDark, '#fff'], ['5 O', 80.0, '5(16.0) = 80.0', C.blue, '#fff'], ['10 H', 10.0, '', C.olive, '#fff']];
  const x0 = 70, sc = 760 / 249.6, y = 190, h = 70;
  o.push(rect(50, 110, 800, 330, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 146, 'Mr of CuSO₄·5H₂O = sum of the Ar values', { size: 20, weight: 700, fill: C.tealDark }));
  let x = x0; const pos = [];
  segs.forEach(([lab, v, txt, col, tcol]) => { const w = v * sc; o.push(rect(x, y, w, h, col, C.ink, 2.5)); pos.push([x, w]); if (v > 20) o.push(tc(x + w / 2, y + 30, lab, { size: 18, weight: 700, fill: tcol })); if (v > 20) o.push(tc(x + w / 2, y + 56, txt, { size: txt.length > 6 ? 13 : 16, fill: tcol })); x += w; });
  const [hx, hw] = pos[4];
  o.push(line(hx + hw / 2, y, hx + hw / 2, y - 22, C.ink, 2)); o.push(tc(hx + hw / 2 - 40, y - 28, '10 H: 10(1.0) = 10.0', { size: 15, weight: 700, fill: C.olive }));
  const br = (xa, xb, yb, col, l1, l2) => {
    o.push(`<path d="M${xa},${yb} L${xa},${yb + 12} L${xb},${yb + 12} L${xb},${yb}" fill="none" stroke="${col}" stroke-width="3.5"/>`);
    o.push(tc((xa + xb) / 2, yb + 40, l1, { size: 18, weight: 700, fill: col })); o.push(tc((xa + xb) / 2, yb + 64, l2, { size: 16 }));
  };
  br(pos[0][0], pos[3][0] - 3, y + h + 10, C.tealDark, 'CuSO₄', '63.5 + 32.1 + 64.0 = 159.6');
  br(pos[3][0] + 3, pos[4][0] + pos[4][1], y + h + 10, C.blue, '5H₂O (water of crystallisation)', '80.0 + 10.0 = 90.0');
  o.push(tc(450, 400, 'Mr = 63.5 + 32.1 + 9(16.0) + 10(1.0) = 249.6', { size: 20, weight: 700, fill: C.rust }));
  o.push(tc(450, 428, 'Water is 90.0 ÷ 249.6 × 100 = 36.1% of the mass', { size: 16 }));
  return finish(o, 440, 'Adding Ar values to get Mr', ['Ar values used: H 1.0, O 16.0, S 32.1, Cu 63.5. The dot in a hydrate formula means add: count its oxygen atoms with the others.']);
}
export const figures = [{ name: '01-mr-hydrate-bar', after: '## Calculating Mr', svg: fig(),
  alt: 'A bar split into segments adds up the relative formula mass of CuSO4.5H2O: Cu 63.5, S 32.1, four O at 64.0, five O at 80.0 and ten H at 10.0. CuSO4 totals 159.6 and 5H2O totals 90.0. Mr is 63.5 plus 32.1 plus 9 times 16.0 plus 10 times 1.0, which is 249.6, and water is 36.1 percent of the mass.',
  caption: 'Mr of CuSO₄·5H₂O = 249.6: the water of crystallisation contributes 90.0, which is 36.1%.' }];
