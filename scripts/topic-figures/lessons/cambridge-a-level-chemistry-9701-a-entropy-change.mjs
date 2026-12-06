// Figure for Cambridge A Level Chemistry 9701, Entropy change: Example A from the notes, 2SO2 + O2 -> 2SO3 (values supplied in the notes).
import { C, t, tc, rect, arrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-entropy-change';
function fig() {
  const o = [];
  const base = 450, k = 300 / 701.2, H = (v) => +(v * k).toFixed(1);
  const seg = (x, w, from, v, fill, l1, l2) => {
    const h = H(v), y = base - H(from) - h;
    o.push(rect(x, y, w, h, fill, C.ink, 2.5, 4)); o.push(tc(x + w / 2, y + h / 2 - 2, l1, { size: 17, weight: 700 })); o.push(tc(x + w / 2, y + h / 2 + 20, l2, { size: 16 }));
  };
  seg(170, 210, 0, 496.2, C.tealLight, '2SO₂(g)', '2 × 248.1 = 496.2');
  seg(170, 210, 496.2, 205.0, '#fbf1d2', 'O₂(g)', '205.0');
  seg(500, 210, 0, 513.6, '#d9e4f3', '2SO₃(g)', '2 × 256.8 = 513.6');
  o.push(tc(275, base - H(701.2) - 14, 'reactants: 701.2', { size: 18, weight: 700 }));
  o.push(tc(605, base - H(513.6) - 14, 'products: 513.6', { size: 18, weight: 700 }));
  o.push(`<line x1="380" y1="${base - H(701.2)}" x2="770" y2="${base - H(701.2)}" stroke="${C.muted}" stroke-width="2" stroke-dasharray="6 6"/>`);
  o.push(`<line x1="780" y1="${base - H(701.2) + 3}" x2="780" y2="${base - H(513.6) - 3}" stroke="${C.rust}" stroke-width="3.5" marker-end="url(#ahR)"/>`);
  o.push(t(796, (2 * base - H(701.2) - H(513.6)) / 2 - 4, 'ΔS⦵', { size: 20, weight: 700, fill: C.rust }));
  o.push(t(796, (2 * base - H(701.2) - H(513.6)) / 2 + 22, '= −187.6', { size: 18, weight: 700, fill: C.rust }));
  o.push(arrow(120, base, 120, 120, { w: 3 }));
  o.push(`<line x1="120" y1="${base}" x2="760" y2="${base}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<text x="92" y="285" font-size="16" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 92 285)">S⦵ / J K⁻¹ mol⁻¹</text>`);
  return finish(o, base + 14, 'ΔS⦵ = ΣS⦵(products) − ΣS⦵(reactants)', ['2SO₂(g) + O₂(g) → 2SO₃(g): ΔS⦵ = 513.6 − 701.2 = −187.6 J K⁻¹ mol⁻¹. Three gas moles become two, so the sign is negative as predicted (standard entropies supplied).']);
}
export const figures = [{ name: '01-so3-entropy', after: '## Calculating ΔS⦵', svg: fig(),
  alt: 'Stacked bar chart of standard entropies. Reactants: 2SO2 at 2 times 248.1 = 496.2 plus O2 at 205.0 gives 701.2. Products: 2SO3 at 2 times 256.8 = 513.6. The entropy change for 2SO2 + O2 giving 2SO3 is 513.6 minus 701.2 = -187.6 J per K per mole.',
  caption: 'ΔS⦵ for 2SO₂ + O₂ → 2SO₃: products 513.6 − reactants 701.2 = −187.6 J K⁻¹ mol⁻¹.' }];
