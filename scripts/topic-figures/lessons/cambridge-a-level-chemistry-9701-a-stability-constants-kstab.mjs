// Figure for Cambridge A Level Chemistry 9701, Stability constants: illustrative lg Kstab values for copper(II) complexes (notes).
import { C, t, tc, rect, arrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-stability-constants-kstab';
function fig() {
  const o = [];
  const k = 21, x0 = 280;
  const rows = [['[CuCl₄]²⁻', 5.6, C.olive], ['[Cu(NH₃)₄(H₂O)₂]²⁺', 13.1, C.blue], ['[Cu(EDTA)]²⁻', 18.8, C.tealDark]];
  rows.forEach((r, i) => {
    const y = 140 + i * 90, w = r[1] * k;
    o.push(t(x0 - 14, y + 34, r[0], { size: 17, weight: 700, anchor: 'end' }));
    o.push(rect(x0, y, w, 52, r[2], r[2], 1, 6));
    o.push(t(x0 + w + 12, y + 34, 'lg Kstab = ' + r[1].toFixed(1), { size: 17, weight: 700 }));
  });
  o.push(`<line x1="${x0}" y1="125" x2="${x0}" y2="410" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(arrow(x0, 410, 850, 410, { w: 3 }));
  o.push(tc(575, 442, 'lg Kstab (larger = more stable complex)', { size: 16, weight: 700 }));
  o.push(tc(450, 480, 'EDTA⁴⁻ displaces NH₃ from the ammine complex; NH₃ displaces H₂O from the aqua ion', { size: 16 }));
  return finish(o, 496, 'Stability of copper(II) complexes', ['Values are illustrative; use the values given in the question. lg Kstab = 13.1 means Kstab ≈ 1.3 × 10¹³. K(exchange) = Kstab(new) ÷ Kstab(old).']);
}
export const figures = [{ name: '01-lg-kstab', after: '## lg Kstab', svg: fig(),
  alt: 'Bar chart of illustrative lg Kstab for copper(II) complexes: [CuCl4]2- 5.6, [Cu(NH3)4(H2O)2]2+ 13.1 and [Cu(EDTA)]2- 18.8. A larger lg Kstab means a more stable complex, so EDTA4- displaces NH3 and NH3 displaces H2O.',
  caption: 'Illustrative lg Kstab values for copper(II) complexes: a larger value means a more stable complex.' }];
