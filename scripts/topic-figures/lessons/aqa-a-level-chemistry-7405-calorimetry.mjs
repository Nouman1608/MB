// Figure for AQA A-level Chemistry 7405, Calorimetry: the five-step method with the notes' neutralisation example.
import { C, t, tc, rect, arrow, circ, finish } from './_aqa-chem-c03-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-calorimetry';
function fig() {
  const o = [];
  const rows = [
    ['Mass that changes temperature, m', 'm = 25.0 + 25.0 = 50.0 g (1 cm³ = 1 g)'],
    ['Temperature change, ΔT', 'ΔT = 13.4 °C'],
    ['q = m c ΔT, then ÷ 1000', 'q = 50.0 × 4.18 × 13.4 = 2801 J = 2.801 kJ'],
    ['Moles of the limiting reagent', 'n(HCl) = 2.00 × 0.0250 = 0.0500 mol'],
    ['ΔH = ± q ÷ n, sign and unit', 'Temperature rose, so ΔH is negative: ΔH = −2.801 ÷ 0.0500 = −56.0 kJ mol^−1^'],
  ];
  o.push(t(60, 140, '25.0 cm³ of 2.00 mol dm^−3^ HCl + 25.0 cm³ of 2.00 mol dm^−3^ NaOH; temperature rise 13.4 °C', { size: 16.5, weight: 700, fill: C.tealDark }));
  rows.forEach((r, i) => {
    const y = 165 + i * 92;
    o.push(rect(50, y, 800, 70, i === 4 ? '#f6ecd0' : C.tealLight, i === 4 ? C.olive : C.tealDark, 3, 12));
    o.push(circ(88, y + 35, 18, C.mustard, C.ink, 2.5)); o.push(tc(88, y + 42, String(i + 1), { size: 20, weight: 700 }));
    o.push(t(120, y + 30, r[0], { size: 17, weight: 700, fill: C.tealDark }));
    o.push(t(120, y + 55, r[1], { size: 17 }));
    if (i < 4) o.push(arrow(88, y + 72, 88, y + 90, { w: 3 }));
  });
  return finish(o, 630, 'Calorimetry: from temperature change to ΔH', ['m is the mass of the water or solution that changes temperature, not the mass of the reactants weighed out. A temperature rise means exothermic and a negative ΔH. (c = 4.18 J g^−1^ K^−1^.)']);
}
export const figures = [{ name: '01-five-step-method', after: '### Worked example 1: neutralisation', svg: fig(),
  alt: 'Five-step method for a calorimetry calculation using 25.0 cm3 of 2.00 mol per dm3 HCl plus 25.0 cm3 of 2.00 mol per dm3 NaOH with a 13.4 degree C rise. Step 1 m = 50.0 g. Step 2 delta T = 13.4. Step 3 q = 50.0 x 4.18 x 13.4 = 2801 J = 2.801 kJ. Step 4 n(HCl) = 0.0500 mol. Step 5 delta H = -2.801 / 0.0500 = -56.0 kJ per mol, negative because the temperature rose.',
  caption: 'Calorimetry in five steps: m, ΔT, q = mcΔT, moles, then ΔH = −q ÷ n = −56.0 kJ mol⁻¹.' }];
