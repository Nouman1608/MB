import { C, svg, panel, t, line, ray, circ, rt, box, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-induced-fission');
export { slug, figures };

{
  let b = panel(30, 100, 840, 270) + panel(30, 385, 840, 195);
  // induced fission
  b += t(450, 135, 'Induced fission of uranium-235', { size: 20, weight: 700, anchor: 'middle' });
  b += circ(150, 250, 6, C.ink, C.ink, 1) + ray(70, 250, 136, 250, C.ink, 3.5);
  b += t(70, 232, 'neutron', { size: 16, weight: 700 }) + t(70, 280, '(thermal)', { size: 15, fill: C.muted });
  b += circ(250, 250, 46, C.cream, C.olive, 3.5) + rt(250, 257, 'U-235', { size: 18, weight: 700, anchor: 'middle' });
  b += t(250, 322, 'absorbs the neutron,', { size: 15, anchor: 'middle' }) + t(250, 342, 'becomes unstable', { size: 15, anchor: 'middle' });
  b += ray(300, 250, 380, 250, C.muted, 3.5);
  // fragments, unequal in size
  b += circ(470, 205, 38, C.teal, C.ink, 3) + '';
  b += circ(470, 300, 28, C.teal, C.ink, 3) + '';
  b += ray(512, 190, 598, 152, C.rust, 6) + ray(494, 315, 566, 340, C.rust, 6);
  b += t(612, 150, 'about 200 MeV released in total,', { size: 16, fill: C.rust, weight: 700 }) + t(612, 172, 'mostly as kinetic energy', { size: 15, fill: C.rust }) + t(612, 192, 'of the fragments', { size: 15, fill: C.rust });
  // neutrons released (two or three)
  b += ray(505, 232, 640, 232, C.ink, 2.5) + ray(505, 262, 640, 262, C.ink, 2.5) + ray(500, 285, 640, 292, C.ink, 2.5);
  b += t(654, 268, '2 or 3 neutrons', { size: 17, weight: 700 });
  // key
  b += ray(650, 328, 684, 328, C.ink, 2.5) + t(704, 333, 'neutron', { size: 15, weight: 700 });
  b += ray(650, 352, 684, 352, C.rust, 6) + t(704, 357, 'fragment', { size: 15, weight: 700, fill: C.rust });
  b += t(470, 158, 'two unequal fragments', { size: 15, fill: C.muted, anchor: 'middle' });
  // criticality
  b += t(450, 420, 'On average, per fission, neutrons that go on to cause another fission:', { size: 18, weight: 700, anchor: 'middle' });
  b += box(60, 440, 240, 110, ['Critical', 'exactly one', 'steady'], { size: 18, fill: C.cream, edge: C.olive });
  b += box(330, 440, 240, 110, ['Supercritical', 'more than one', 'growing'], { size: 18, fill: '#f1d9c7', edge: C.rust });
  b += box(600, 440, 240, 110, ['Subcritical', 'fewer than one', 'dying'], { size: 18, fill: C.tealLight, edge: C.tealDark });
  add('01-fission-chain',
    svg(900, 610, 'Induced fission and the chain reaction', b),
    'A thermal neutron is absorbed by a uranium-235 nucleus, which becomes unstable and splits into two unequal fragments plus 2 or 3 neutrons, releasing about 200 MeV in total, mostly as kinetic energy of the fragments. Below, the chain reaction is critical if on average exactly one neutron per fission causes another fission (steady), supercritical if more than one (growing) and subcritical if fewer than one (dying).',
    'Induced fission releases 2 or 3 neutrons per fission; whether a chain reaction is critical, supercritical or subcritical depends on how many go on to cause another fission.',
    '## Chain reactions and critical mass');
}
