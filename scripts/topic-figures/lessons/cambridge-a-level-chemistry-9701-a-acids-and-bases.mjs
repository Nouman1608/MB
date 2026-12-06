// Figure for Cambridge A Level Chemistry 9701, Acids and bases: how a buffer works and a buffer calculation (notes).
import { C, t, tc, bx, arrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-acids-and-bases';
function fig() {
  const o = [];
  bx(o, 50, 130, 230, 120, ['HA', 'weak acid reservoir', 'large'], { size: 19, fill: '#f6dccc', edge: C.rust });
  bx(o, 620, 130, 230, 120, ['A⁻', 'conjugate base reservoir', 'large'], { size: 19, fill: '#d9e4f3', edge: C.blue });
  o.push(arrow(620, 160, 284, 160, { w: 4 })); o.push(arrow(284, 222, 616, 222, { w: 4 }));
  o.push(tc(450, 146, 'added H⁺:  A⁻ + H⁺ → HA', { size: 17, weight: 700, fill: C.blue }));
  o.push(tc(450, 252, 'added OH⁻:  HA + OH⁻ → A⁻ + H₂O', { size: 17, weight: 700, fill: C.rust }));
  o.push(tc(450, 300, 'the ratio [HA] : [A⁻] barely changes, so pH barely changes', { size: 16.5, fill: C.muted }));
  bx(o, 50, 330, 800, 120, ['Buffer calculation: [H⁺] = Ka × [HA] ÷ [A⁻]', '0.300 mol dm⁻³ HA + 0.150 mol dm⁻³ A⁻, Ka = 2.5 × 10⁻⁵ mol dm⁻³', '[H⁺] = 2.5 × 10⁻⁵ × 2 = 5.0 × 10⁻⁵ mol dm⁻³;  pH = 4.30'], { size: 18, fill: C.tealLight, edge: C.tealDark });
  return finish(o, 458, 'How a buffer works', ['A buffer is a weak acid plus a salt of its conjugate base (or excess weak acid plus some strong base). When [HA] = [A⁻], pH = pKa. Ka values are supplied for practice.']);
}
export const figures = [{ name: '01-buffer-action', after: '## Buffer solutions', svg: fig(),
  alt: 'Buffer action. Added H+ is removed by A- + H+ giving HA; added OH- is removed by HA + OH- giving A- + H2O. Large reservoirs of HA and A- keep the ratio nearly constant. Example: 0.300 mol per dm3 HA with 0.150 mol per dm3 A-, Ka 2.5 times 10 to the minus 5, gives H+ = 5.0 times 10 to the minus 5 and pH 4.30.',
  caption: 'A buffer removes added H⁺ (A⁻ + H⁺ → HA) or OH⁻ (HA + OH⁻ → A⁻ + H₂O); with [HA] : [A⁻] = 2 and Ka = 2.5 × 10⁻⁵, pH = 4.30.' }];
