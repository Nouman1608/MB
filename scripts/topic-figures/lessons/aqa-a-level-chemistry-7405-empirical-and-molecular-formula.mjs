// Figure for AQA A-level Chemistry 7405, Empirical and molecular formula: method table with the notes' 82.8% C, 17.2% H, Mr 58.0 example.
import { C, t, tc, rect, arrow, finish } from './_aqa-chem-c01-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-empirical-and-molecular-formula';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 540, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tc(450, 146, '82.8% C, 17.2% H, M~r~ = 58.0', { size: 20, weight: 700, fill: C.tealDark }));
  const x0 = 80, w = [300, 190, 190], rh = 56, y0 = 170;
  const hdr = ['Step', 'C', 'H'];
  const rows = [
    ['Mass or %', '82.8', '17.2'],
    ['÷ A~r~', '82.8 ÷ 12.0 = 6.90', '17.2 ÷ 1.0 = 17.2'],
    ['÷ smallest', '1', '2.49'],
    ['× 2 (ratio is not a whole number)', '2', '≈ 5'],
  ];
  let x = x0;
  hdr.forEach((h, i) => { o.push(rect(x, y0, w[i], 44, C.tealDark, C.tealDark, 2, 8)); o.push(tc(x + w[i] / 2, y0 + 30, h, { size: 19, weight: 700, fill: '#ffffff' })); x += w[i]; });
  rows.forEach((r, k) => {
    x = x0; const y = y0 + 50 + k * rh;
    r.forEach((c, i) => {
      o.push(rect(x, y, w[i], rh - 6, k % 2 ? '#ffffff' : '#dce9e7', C.panelEdge, 2, 8));
      if (i === 0) o.push(t(x + 12, y + 33, c, { size: k === 3 ? 15 : 17, weight: 700, fill: C.tealDark }));
      else o.push(tc(x + w[i] / 2, y + 33, c, { size: i === 1 && k === 1 ? 16 : 18 }));
      x += w[i];
    });
  });
  const ys = y0 + 50 + 4 * rh + 18;
  o.push(arrow(450, ys - 6, 450, ys + 22, { w: 4 }));
  o.push(tc(450, ys + 54, 'Ratio C : H = 2 : 5, so the empirical formula is C₂H₅ (mass 29.0)', { size: 18, weight: 700 }));
  o.push(tc(450, ys + 90, 'n = M~r~ ÷ empirical formula mass = 58.0 ÷ 29.0 = 2', { size: 18 }));
  o.push(tc(450, ys + 130, 'Molecular formula = 2 × C₂H₅ = C₄H₁₀', { size: 20, weight: 700, fill: C.rust }));
  return finish(o, 650, 'Empirical to molecular formula', ['Divide each percentage by A~r~, divide by the smallest, and multiply by a whole number when the ratio is about 1.5, 1.33 or 1.25. Do not round 2.49 to 2 or 3: multiply instead.']);
}
export const figures = [{ name: '01-empirical-method', after: '## The method, with the judgement made explicit', svg: fig(),
  alt: 'Method table for 82.8 percent carbon and 17.2 percent hydrogen with relative molecular mass 58.0. Dividing by Ar gives 6.90 and 17.2. Dividing by the smallest gives 1 and 2.49. Multiplying by 2 gives 2 and about 5. The empirical formula is C2H5 with mass 29.0, n is 58.0 divided by 29.0 which is 2, and the molecular formula is C4H10.',
  caption: '82.8% C, 17.2% H, Mᵣ 58.0: ratio 1 : 2.49, × 2 gives C₂H₅ (29.0); n = 2, so the molecular formula is C₄H₁₀.' }];
