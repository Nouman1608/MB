// The reactivity series with the named reactions (0620 9.4).
import { C, t, rect, arrow, band, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-reactivity-series';
function fig() {
  const o = [];
  const order = ['K', 'Na', 'Ca', 'Mg', 'Al', 'C', 'Zn', 'Fe', 'H', 'Cu', 'Ag', 'Au'];
  const water = { K: 'floats; melts; moves very fast; lilac flame', Na: 'floats; melts into a ball; moves around; fizzes', Ca: 'sinks; steady fizzing; cloudy solution', Mg: 'steam only: bright white glow, white solid', Al: 'oxide layer: appears unreactive (Extended)' };
  const acid = { Mg: 'vigorous fizzing', Zn: 'steady fizzing', Fe: 'slow fizzing', Cu: 'no reaction', Ag: 'no reaction', Au: 'no reaction' };
  const y0 = 196, rh = 40;
  o.push(t(100, 150, 'Most reactive', { size: 15, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(arrow(100, 164, 100, 188, { color: C.rust, marker: 'ahR', w: 3 }));
  band(o, 170, 126, 400, 'Cold water (alkaline hydroxide + hydrogen)', C.blue, { size: 15, h: 34 });
  band(o, 580, 126, 280, 'Dilute hydrochloric acid', C.rust, { size: 15, h: 34 });
  order.forEach((s, i) => {
    const y = y0 + i * rh;
    const nonmetal = s === 'C' || s === 'H';
    o.push(rect(40, y, 120, rh - 4, nonmetal ? '#e8e8e8' : C.tealLight, nonmetal ? C.muted : C.tealDark, 2.5, 8));
    o.push(t(100, y + 26, s, { size: 20, weight: 700, anchor: 'middle', fill: nonmetal ? C.muted : C.tealDark }));
    o.push(rect(170, y, 400, rh - 4, water[s] ? '#ffffff' : 'none', water[s] ? C.panelEdge : 'none', 2, 6));
    if (water[s]) o.push(t(180, y + 26, water[s], { size: 15 }));
    o.push(rect(580, y, 280, rh - 4, acid[s] ? '#ffffff' : 'none', acid[s] ? C.panelEdge : 'none', 2, 6));
    if (acid[s]) o.push(t(590, y + 26, acid[s], { size: 15, fill: acid[s] === 'no reaction' ? C.muted : C.ink, weight: acid[s] === 'no reaction' ? 400 : 700 }));
  });
  o.push(t(100, y0 + 12 * rh + 20, 'Least reactive', { size: 15, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(rect(40, y0 + 12 * rh + 46, 18, 18, '#e8e8e8', C.muted, 2, 4));
  wtext(o, 66, y0 + 12 * rh + 61, 'Carbon and hydrogen are non-metals included for reference. Metals above hydrogen react with dilute acids. Blank cells: no named observation.', 780, { size: 15 });
  return done(o, y0 + 12 * rh + 120, 'The reactivity series and named reactions');
}
export const figures = [{
  name: '01-reactivity-series-ladder', after: '## The order, and the two non-metals in it', svg: fig(),
  alt: 'The reactivity series from most to least reactive: K, Na, Ca, Mg, Al, C, Zn, Fe, H, Cu, Ag, Au; carbon and hydrogen are non-metals shown for reference. With cold water: potassium floats, melts, moves very fast with a lilac flame; sodium floats, melts into a ball and fizzes; calcium sinks with steady fizzing and a cloudy solution; magnesium reacts with steam, with a bright white glow and a white solid; aluminium appears unreactive because of its oxide layer (Extended). With dilute hydrochloric acid: magnesium vigorous fizzing, zinc steady fizzing, iron slow fizzing, copper, silver and gold no reaction. Metals above hydrogen react with dilute acids.',
  caption: 'The reactivity series with the named reactions with cold water, steam and dilute hydrochloric acid.' }];
