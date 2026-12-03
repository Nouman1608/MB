// The four named uses of aluminium and copper (0620 9.2).
import { C, t, rect, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-uses-of-metals';
function fig() {
  const o = [];
  const cards = [
    { m: 'Aluminium', u: 'aircraft', p: 'low density', w: 'lighter aircraft, so less fuel needed', edge: C.blue, fill: '#dfe9f6' },
    { m: 'Aluminium', u: 'overhead electrical cables', p: 'low density + good electrical conductivity', w: 'light enough to hang between pylons; carries current well', edge: C.blue, fill: '#dfe9f6' },
    { m: 'Aluminium', u: 'food containers', p: 'resistance to corrosion', w: 'not attacked by moist or acidic food; container does not weaken', edge: C.blue, fill: '#dfe9f6' },
    { m: 'Copper', u: 'electrical wiring', p: 'good electrical conductivity + ductility', w: 'carries current well; can be drawn into thin wires', edge: C.rust, fill: '#f3d9c8' },
  ];
  cards.forEach((c, i) => {
    const x = 40 + (i % 2) * 420, y = 100 + Math.floor(i / 2) * 218;
    o.push(rect(x, y, 400, 206, '#ffffff', c.edge, 3, 14));
    o.push(rect(x, y, 400, 48, c.fill, c.edge, 3, 14));
    o.push(t(x + 16, y + 32, `${c.m}: ${c.u}`, { size: 19, weight: 700, fill: c.edge }));
    o.push(t(x + 16, y + 78, 'Property', { size: 14, weight: 700, fill: C.muted }));
    wtext(o, x + 16, y + 100, c.p, 368, { size: 17, weight: 700 });
    o.push(t(x + 16, y + 150, 'Why it matters', { size: 14, weight: 700, fill: C.muted }));
    wtext(o, x + 16, y + 172, c.w, 368, { size: 16 });
  });
  // density bars
  o.push(t(450, 560, 'Density (about)', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(rect(160, 576, 2.7 * 30, 26, '#dfe9f6', C.blue, 2.5, 4)); o.push(t(150, 595, 'Aluminium', { size: 16, weight: 700, anchor: 'end' })); o.push(t(160 + 2.7 * 30 + 10, 595, '2.7 g/cm³', { size: 16 }));
  o.push(rect(160, 610, 9.0 * 30, 26, '#f3d9c8', C.rust, 2.5, 4)); o.push(t(150, 629, 'Copper', { size: 16, weight: 700, anchor: 'end' })); o.push(t(160 + 9.0 * 30 + 10, 629, '9.0 g/cm³', { size: 16 }));
  o.push(t(450, 668, 'Aluminium is the ‘low density’ metal; copper is the ‘wire’ metal.', { size: 16, anchor: 'middle', fill: C.muted }));
  return done(o, 696, 'Uses of aluminium and copper');
}
export const figures = [{
  name: '01-uses-of-aluminium-and-copper', after: '## Why each property matters', svg: fig(),
  alt: 'Four uses. Aluminium in aircraft: low density, so lighter aircraft and less fuel. Aluminium in overhead electrical cables: low density and good electrical conductivity, light enough to hang between pylons and carries current well. Aluminium in food containers: resistance to corrosion, not attacked by moist or acidic food. Copper in electrical wiring: good electrical conductivity and ductility, carries current well and can be drawn into thin wires. A bar chart shows aluminium about 2.7 g per cm3 and copper about 9.0 g per cm3.',
  caption: 'The four named uses of aluminium and copper, each matched to a property, with the densities of the two metals.' }];
