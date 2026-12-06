// Figure for Cambridge A Level Chemistry 9701 (AS), 11.2 Halogens: H-X bond energy and thermal stability (notes table).
import { C, t, tc, arrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-the-chemical-properties-of-the-halogen-elements';
function fig() {
  const o = [];
  const d = [['HF', 562, 'very stable'], ['HCl', 431, 'stable'], ['HBr', 366, 'slight decomposition'], ['HI', 299, 'decomposes readily']];
  const base = 400, k = 0.5, x0 = 130, step = 175;
  o.push(arrow(100, base, 850, base, { w: 3 })); o.push(arrow(100, base, 100, 115, { w: 3 }));
  o.push(`<text x="45" y="260" font-size="16" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 45 260)">H–X bond energy / kJ mol⁻¹</text>`);
  d.forEach(([n, v, s], i) => {
    const x = x0 + i * step, h = v * k;
    o.push(`<rect x="${x}" y="${base - h}" width="100" height="${h}" fill="${[C.tealDark, C.tealDark, C.olive, C.rust][i]}" opacity="0.85"/>`);
    o.push(tc(x + 50, base - h - 10, String(v), { size: 17, weight: 700 }));
    o.push(tc(x + 50, base + 26, n, { size: 19, weight: 700 }));
    o.push(tc(x + 50, base + 48, s, { size: 14.5 }));
  });
  return finish(o, 475, 'Thermal stability of the hydrogen halides', ['Larger X gives a longer H–X bond, the bonding pair is held less strongly, the bond is weaker and less energy is needed to break it, so thermal stability falls. Decomposition: 2HX → H₂ + X₂.']);
}
export const figures = [{ name: '01-hx-stability', after: '## Thermal stability of the hydrogen halides', svg: fig(),
  alt: 'Bar chart of H-X bond energies in kJ per mole: HF 562 (very stable), HCl 431 (stable), HBr 366 (slight decomposition), HI 299 (decomposes readily).',
  caption: 'H–X bond energy falls down the group, so thermal stability falls from HF to HI.' }];
