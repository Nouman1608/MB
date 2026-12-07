// Figure for OxfordAQA A-level Chemistry 9620 3.1.10.2 pH: logarithmic scale with two worked points from the notes.
import { C, t, tc, rect, finish, arrow, line } from './_oxa-chem-g2-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-10-2';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 480, '#ffffff', C.panelEdge, 2.5, 14));
  const x0 = 110, step = 95; // pH 0..7
  const X = (p) => x0 + p * step, y = 360;
  o.push(arrow(x0 - 20, y, X(7) + 40, y, { w: 4 }));
  
  for (let p = 0; p <= 7; p++) {
    o.push(line(X(p), y - 10, X(p), y + 10, C.ink, 3));
    o.push(tc(X(p), y + 40, String(p), { size: 20, weight: 700 }));
    o.push(tc(X(p), y + 78, p === 0 ? '1' : `10^−${p}^`, { size: 17 }));
  }
  o.push(t(x0 - 70, y + 78, '[H⁺]', { size: 17, weight: 700, fill: C.rust }));
  o.push(tc(X(3.5), y + 124, 'each step of 1 on the pH scale is a factor of 10 in [H⁺] (mol dm⁻³)', { size: 16 }));
  // worked pins above the line
  const pin = (p, top, l1, l2, col) => {
    o.push(line(X(p), top + 44, X(p), y - 6, col, 3));
    o.push(`<circle cx="${X(p)}" cy="${y}" r="9" fill="${col}" stroke="${C.ink}" stroke-width="2"/>`);
    o.push(tc(X(p), top, l1, { size: 17, weight: 700, fill: col })); o.push(tc(X(p), top + 24, l2, { size: 17 }));
  };
  pin(2.22, 200, '0.0060 mol dm⁻³ HCl', 'pH = 2.22', C.rust);
  pin(3.6, 270, '[H⁺] = 2.51 × 10^−4^ mol dm^−3^', 'pH = 3.60', C.tealDark);
  o.push(tc(X(0.2), y + 170, 'more acidic', { size: 15, fill: C.muted }));
  o.push(tc(X(6.8), y + 170, 'less acidic', { size: 15, fill: C.muted }));
  return finish(o, 610, 'pH is a logarithmic scale', ['pH = −log₁₀[H⁺] and [H⁺] = 10^−pH^. Falling by 1 pH unit multiplies [H⁺] by 10; 0.0060 mol dm⁻³ HCl lies between 10^−3^ and 10^−2^, so its pH is between 2 and 3.']);
}
export const figures = [{ name: '01-log-ph-scale', after: '## Why a logarithmic scale', svg: fig(),
  alt: 'Scale from pH 0 to pH 7 with hydrogen ion concentration 1, 10 to the minus 1, down to 10 to the minus 7, each step a factor of ten. Two points are marked: 0.0060 mol per cubic decimetre hydrochloric acid at pH 2.22 and a hydrogen ion concentration of 2.51 times 10 to the minus 4 at pH 3.60.',
  caption: 'pH = −log₁₀[H⁺]: each pH unit is a factor of 10 in [H⁺]. 0.0060 mol dm⁻³ HCl has pH 2.22; pH 3.60 means [H⁺] = 2.51 × 10⁻⁴ mol dm⁻³.' }];
