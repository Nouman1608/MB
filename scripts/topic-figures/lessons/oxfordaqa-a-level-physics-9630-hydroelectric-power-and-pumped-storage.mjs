import { C, svg, panel, t, line, dash, poly, rect, ray, dim, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-hydroelectric-power-and-pumped-storage');
export { slug, figures };

{
  const W = C.tealLight;
  let b = panel(30, 100, 840, 480);
  // upper reservoir, penstock, turbine and generator, lower reservoir
  b += rect(250, 150, 300, 70, W, C.blue, 3) + t(400, 192, 'upper reservoir', { size: 18, weight: 700, anchor: 'middle', fill: C.blue });
  b += line(400, 220, 400, 400, C.ink, 14) + line(400, 220, 400, 400, '#d6e2f2', 7);
  b += t(412, 325, '', {});
  b += rect(350, 400, 100, 60, C.cream, C.olive, 3) + t(400, 427, 'turbine and', { size: 15, weight: 700, anchor: 'middle' }) + t(400, 446, 'generator', { size: 15, weight: 700, anchor: 'middle' });
  b += line(450, 430, 520, 430, C.ink, 14) + line(450, 430, 520, 430, '#d6e2f2', 7);
  b += rect(520, 400, 280, 60, W, C.blue, 3) + t(660, 436, 'lower reservoir', { size: 18, weight: 700, anchor: 'middle', fill: C.blue });
  b += t(412, 240, 'penstock', { size: 15, weight: 700 });
  // head h
  b += dash(100, 150, 250, 150, C.muted, 2) + dash(100, 400, 350, 400, C.muted, 2);
  b += dim(100, 150, 100, 400, '', { color: C.ink });
  b += t(112, 282, 'h', { size: 22, weight: 700 }) + t(112, 306, '(head)', { size: 15, fill: C.muted });
  // flows
  b += ray(436, 275, 436, 365, C.tealDark, 5);
  b += t(452, 285, 'High demand:', { size: 16, weight: 700, fill: C.tealDark }) + t(452, 307, 'water flows down through', { size: 16, fill: C.tealDark }) + t(452, 329, 'the turbine; the generator', { size: 16, fill: C.tealDark }) + t(452, 351, 'supplies electricity', { size: 16, fill: C.tealDark });
  b += ray(364, 365, 364, 275, C.rust, 5);
  b += t(348, 285, 'Low demand:', { size: 16, weight: 700, fill: C.rust, anchor: 'end' }) + t(348, 307, 'spare electricity pumps', { size: 16, fill: C.rust, anchor: 'end' }) + t(348, 329, 'water uphill (stores', { size: 16, fill: C.rust, anchor: 'end' }) + t(348, 351, 'gravitational PE)', { size: 16, fill: C.rust, anchor: 'end' });
  b += t(450, 495, 'Energy chain: gravitational potential energy → kinetic energy of water', { size: 16, anchor: 'middle', weight: 700 });
  b += t(450, 519, '→ kinetic energy of turbine → electrical energy', { size: 16, anchor: 'middle', weight: 700 });
  b += t(450, 549, 'Pumped storage is a store, not a source: it returns less energy than it uses.', { size: 16, anchor: 'middle', fill: C.muted });
  add('01-pumped-storage',
    svg(900, 610, 'Hydroelectric power and pumped storage', b),
    'Diagram of a hydroelectric station with pumped storage: an upper reservoir, a penstock pipe carrying water down through a head h to a turbine and generator, and a lower reservoir. At high demand, water flows down through the turbine and the generator supplies electricity. At low demand, spare electricity pumps water uphill, storing gravitational potential energy. Energy chain: gravitational potential energy to kinetic energy of water to kinetic energy of the turbine to electrical energy.',
    'In a hydroelectric station with pumped storage, water falling through the head drives a turbine and generator; at low demand spare electricity pumps the water back uphill.',
    '## Pumped storage');
}
