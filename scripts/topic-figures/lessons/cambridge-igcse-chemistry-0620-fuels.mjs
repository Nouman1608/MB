// Fractional distillation of petroleum: the eight fractions and their uses (0620 11.3).
import { C, t, rect, arrow, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-fuels';
function fig() {
  const o = [];
  const fr = [
    ['Refinery gas', 'heating and cooking'], ['Gasoline / petrol', 'fuel for cars'], ['Naphtha', 'chemical feedstock'], ['Kerosene / paraffin', 'jet fuel'],
    ['Diesel oil / gas oil', 'fuel for diesel engines'], ['Fuel oil', 'fuel for ships and home heating'], ['Lubricating oil', 'lubricants, waxes and polishes'], ['Bitumen', 'making roads'],
  ];
  const cx0 = 250, cw = 190, y0 = 150, rh = 52;
  // temperature shading: cool (top) to hot (bottom)
  const shade = ['#e3eef0', '#e6efe8', '#eaf0df', '#efefd6', '#f2ebcf', '#f3e3c6', '#f3dac0', '#f3d0b8'];
  o.push(rect(cx0 - 6, y0 - 8, cw + 12, rh * 8 + 16, '#ffffff', C.ink, 4, 10));
  fr.forEach(([n, u], i) => {
    const y = y0 + i * rh;
    o.push(rect(cx0, y, cw, rh - 4, shade[i], C.ink, 2, 4));
    o.push(t(cx0 + cw / 2, y + 30, n, { size: 16, weight: 700, anchor: 'middle' }));
    o.push(t(cx0 + cw + 24, y + 30, u, { size: 16 }));
  });
  o.push(t(cx0 + cw / 2, 124, 'Fractionating column', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(cx0 + cw + 24, 124, 'Use', { size: 18, weight: 700, fill: C.tealDark }));
  // left trend notes
  o.push(rect(30, 150, 190, 130, '#e3eef0', C.tealDark, 2.5, 12));
  o.push(t(125, 176, 'Top: coolest', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  wtext(o, 125, 200, 'shortest chains, lowest boiling point, most volatile, least viscous', 170, { size: 14, anchor: 'middle' });
  o.push(rect(30, 340, 190, 130, '#f3d0b8', C.rust, 2.5, 12));
  o.push(t(125, 366, 'Bottom: hottest', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  wtext(o, 125, 390, 'longest chains, highest boiling point, least volatile, most viscous', 170, { size: 14, anchor: 'middle' });
  o.push(arrow(125, 290, 125, 332, { color: C.ink }));
  // petroleum in
  o.push(arrow(345, 612, 345, 574, { color: C.rust, marker: 'ahR' }));
  o.push(t(345, 634, 'heated petroleum vapour enters at the bottom', { size: 16, weight: 700, anchor: 'middle' }));
  wtext(o, 450, 668, 'Each fraction condenses where the temperature drops below its boiling point. The exact order of fuel oil and lubricating oil varies between textbooks: learn the trends.', 780, { size: 15, anchor: 'middle', fill: C.muted });
  return done(o, 720, 'Fractional distillation of petroleum');
}
export const figures = [{
  name: '01-fractionating-column', after: '## The eight fractions and their uses', svg: fig(),
  alt: 'A fractionating column with eight fractions from top to bottom and their uses: refinery gas for heating and cooking, gasoline or petrol for cars, naphtha as chemical feedstock, kerosene or paraffin for jet fuel, diesel oil or gas oil for diesel engines, fuel oil for ships and home heating, lubricating oil for lubricants waxes and polishes, bitumen for making roads. The top is coolest with the shortest chains, lowest boiling point, most volatile and least viscous; the bottom is hottest with the longest chains, highest boiling point, least volatile and most viscous. Heated petroleum vapour enters at the bottom.',
  caption: 'The eight fractions of petroleum, top to bottom, with their uses and the trend in chain length, boiling point, volatility and viscosity.' }];
