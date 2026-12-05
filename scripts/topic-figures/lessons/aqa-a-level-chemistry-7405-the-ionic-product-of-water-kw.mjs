// Figure for AQA A-level Chemistry 7405, The ionic product of water, Kw: Kw and pH of pure water at 25, 40 and 50 degrees C.
import { C, t, tc, rect, arrow, finish, line, lines, card } from './_aqa-chem-c04-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-the-ionic-product-of-water-kw';
function fig() {
  const o = [];
  const x0 = 130, y0 = 420, unit = 40, bw = 90;
  o.push(rect(50, 110, 800, 380, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(arrow(x0, y0, x0 + 400, y0, { w: 3 })); o.push(arrow(x0, y0, x0, y0 - 6 * unit - 12, { w: 3 }));
  for (const v of [0, 2, 4, 6]) {
    o.push(tc(x0 - 14, y0 - v * unit + 6, String(v), { size: 15, anchor: 'end' }).replace('text-anchor="middle"', 'text-anchor="end"'));
    if (v) o.push(line(x0 - 6, y0 - v * unit, x0, y0 - v * unit, C.ink, 2));
  }
  o.push(`<text x="76" y="${y0 - 3 * unit}" font-size="16" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 76 ${y0 - 3 * unit})">Kw / 10⁻¹⁴ mol² dm⁻⁶</text>`);
  const data = [[25, 1.00, '7.00'], [40, 2.92, '6.77'], [50, 5.48, '6.63']];
  data.forEach(([T, kw, ph], i) => {
    const bx = x0 + 30 + i * 125, h = kw * unit;
    o.push(rect(bx, y0 - h, bw, h, C.teal, C.tealDark, 3, 4));
    o.push(tc(bx + bw / 2, y0 - h - 10, kw.toFixed(2), { size: 19, weight: 700 }));
    o.push(tc(bx + bw / 2, y0 + 26, `${T} °C`, { size: 17, weight: 700 }));
    o.push(tc(bx + bw / 2, y0 + 50, `pH ${ph}`, { size: 17, fill: C.tealDark, weight: 700 }));
  });
  o.push(tc(x0 + 190, 146, 'Kw rises with temperature', { size: 19, weight: 700, fill: C.tealDark }));
  let y = 160;
  lines(o, 580, y + 30, [['Pure water', { weight: 700, fill: C.tealDark }], 'H₂O ⇌ H^+^ + OH^−^ is endothermic, so a rise in temperature moves the equilibrium to the right and Kw increases.'], 250, { size: 16, lh: 1.35 });
  lines(o, 580, y + 200, [['Still neutral', { weight: 700, fill: C.tealDark }], 'In pure water [H^+^] = [OH^−^] = √Kw at any temperature, so the pH is lower but the water is not acidic.'], 250, { size: 16, lh: 1.35 });
  return finish(o, 490, 'Kw and the pH of pure water', ['pH of pure water = –log₁₀√Kw. At 25 °C Kw = 1.00 × 10⁻¹⁴ mol² dm⁻⁶ and the pH is 7.00; at 50 °C Kw = 5.48 × 10⁻¹⁴ mol² dm⁻⁶ and the pH is 6.63.']);
}
export const figures = [{
  name: '01-kw-and-temperature', after: '## How Kw depends on temperature', svg: fig(),
  alt: 'Bar chart of Kw in units of 10 to the minus 14 mol2 dm-6: 1.00 at 25 degrees C (pure water pH 7.00), 2.92 at 40 degrees C (pH 6.77) and 5.48 at 50 degrees C (pH 6.63). Ionisation of water is endothermic so Kw rises with temperature; pure water stays neutral because H+ equals OH-.',
  caption: 'Kw rises with temperature (1.00, 2.92 and 5.48 × 10⁻¹⁴ mol² dm⁻⁶ at 25, 40 and 50 °C), so the pH of pure water falls but it stays neutral.' }];
