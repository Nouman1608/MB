// Figure for Cambridge O Level Chemistry 5070, Uses of metals: densities and the four required pairings.
import { C, t, tc, rect, line, tbl, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-uses-of-metals';
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 250, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 134, 'Density / g cm^−3^', { size: 18, weight: 700, fill: C.tealDark }));
  const data = [['Aluminium', 2.70, C.teal, 'low density'], ['Iron', 7.87, C.sand, 'about 2.9 times aluminium'], ['Copper', 8.96, '#e0b08a', 'about 3.3 times aluminium']];
  data.forEach(([n, v, fill, note], i) => {
    const y = 160 + i * 58;
    o.push(t(70, y + 26, n, { size: 18, weight: 700 }));
    o.push(rect(210, y, v * 40, 40, fill, C.ink, 2.5, 3));
    o.push(t(210 + v * 40 + 12, y + 27, v.toFixed(2), { size: 18, weight: 700 }));
    o.push(t(210 + v * 40 + 70, y + 27, note, { size: 15, fill: C.muted }));
  });
  o.push(line(210, 150, 210, 336, C.ink, 2.5));
  const y = tbl(o, ['Metal', 'Use', 'Property', 'Why it matters'], [120, 190, 230, 260], [
    ['Aluminium', 'Aircraft', 'Low density', 'Lighter aircraft; less fuel, more payload'],
    ['Aluminium', 'Overhead electrical cables', 'Low density and good electrical conductivity', 'Carries current well; light enough to hang between pylons'],
    ['Aluminium', 'Food containers', 'Resistance to corrosion', 'Does not corrode or contaminate food'],
    ['Copper', 'Electrical wiring', 'Good electrical conductivity and ductility', 'Carries current with little waste; drawn into thin wires']], { x0: 50, y0: 372, size: 14.5 });
  return finish(o, y, 'Matching uses of metals to properties', ['Density = mass per unit volume; for equal volumes a copper cable is about 3.3 times the mass of an aluminium one. Aluminium resists corrosion because of its thin, unreactive, tightly bonded oxide layer.']);
}
export const figures = [{
  name: '01-densities-and-pairings', after: '## The answer pattern', notesAfter: '## The four required pairings',
  check: ['2.70', '7.87', '8.96'], svg: fig(),
  alt: 'Bar chart of densities in g cm⁻³: aluminium 2.70, iron 7.87 (about 2.9 times aluminium) and copper 8.96 (about 3.3 times aluminium). Below, the four required pairings: aluminium for aircraft because of low density; aluminium for overhead electrical cables because of low density and good electrical conductivity; aluminium for food containers because of resistance to corrosion; copper for electrical wiring because of good electrical conductivity and ductility.',
  caption: 'Densities of aluminium, iron and copper, and the four metal–use–property pairings.' }];
