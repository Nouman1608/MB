// Figure for Cambridge O Level Chemistry 5070, Fuels: the fractionating column and the eight fractions.
import { C, t, tc, rect, line, arrow, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-fuels';
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 470, '#ffffff', C.panelEdge, 2.5, 14));
  const fr = [['Refinery gas', 'gas for heating and cooking'], ['Gasoline / petrol', 'fuel for cars'], ['Naphtha', 'chemical feedstock'], ['Kerosene / paraffin', 'jet fuel'], ['Diesel oil / gas oil', 'fuel for diesel engines'], ['Fuel oil', 'fuel for ships and home heating systems'], ['Lubricating oil', 'lubricants, waxes and polishes'], ['Bitumen', 'making roads']];
  const cx = 160, cw = 110, y0 = 150, bh = 46;
  o.push(t(312, 138, 'Fraction', { size: 16, weight: 700, fill: C.muted })); o.push(t(540, 138, 'Use', { size: 16, weight: 700, fill: C.muted }));
  const shade = ['#cfe3f5', '#d4e6ef', '#d9e8e6', '#e3ebd8', '#ece9cc', '#f1e2c4', '#f1d5b8', '#efc8b0'];
  fr.forEach(([n, u], i) => {
    const y = y0 + i * bh;
    o.push(rect(cx, y, cw, bh, shade[i], C.ink, 2, 0));
    o.push(line(cx + cw, y + bh / 2, 296, y + bh / 2, C.ink, 2.5));
    o.push(t(306, y + bh / 2 + 5, n, { size: 16, weight: 700 }));
    o.push(t(540, y + bh / 2 + 5, u, { size: 15.5 }));
  });
  o.push(tc(cx + cw / 2, y0 - 8, 'cool', { size: 14, weight: 700, fill: C.blue }));
  o.push(tc(cx + cw / 2, y0 + 8 * bh + 20, 'hot', { size: 14, weight: 700, fill: C.rust }));
  o.push(arrow(66, y0 + 8 * bh - 24, cx - 2, y0 + 8 * bh - 24, { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(t(66, y0 + 8 * bh - 36, 'vapour in', { size: 14, weight: 700, fill: C.rust }));
  return finish(o, 570, 'Fractional distillation of petroleum', ['Towards the top: shorter chains, lower boiling points, higher volatility and lower viscosity. Each fraction is a mixture of hydrocarbons with similar boiling points. Gases leave the top; bitumen collects at the base.']);
}
export const figures = [{
  name: '01-fractionating-column-uses', after: '## The fractions and their uses', notesAfter: '## Fractions and uses',
  check: ['bitumen', 'kerosene', 'naphtha'], svg: fig(),
  alt: 'A fractionating column, cool at the top and hot at the bottom, with petroleum vapour entering near the bottom. Eight fractions are drawn off from the top to the bottom: refinery gas for heating and cooking; gasoline or petrol, fuel for cars; naphtha, chemical feedstock; kerosene or paraffin, jet fuel; diesel oil or gas oil, fuel for diesel engines; fuel oil, fuel for ships and home heating systems; lubricating oil, lubricants, waxes and polishes; bitumen, making roads. Towards the top the chains are shorter, boiling points lower, volatility higher and viscosity lower.',
  caption: 'Petroleum fractions from the top of the column (refinery gas) to the base (bitumen), with their uses.' }];
