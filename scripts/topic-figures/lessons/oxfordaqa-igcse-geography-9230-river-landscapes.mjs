// Figures for OxfordAQA International GCSE Geography 9230, River landscapes (3.1.4.2).
// Facts are the lesson's own: long profile stages table and storm hydrograph terms (no numbers invented).
import { C, svg, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';
import { wt } from './oxfordaqa-igcse-geography-9230-helpers.mjs';

export const slug = 'oxfordaqa-igcse-geography-9230-river-landscapes';
const W = 900;

function profile() {
  const o = [];
  o.push(path('M70,135 Q200,325 830,330', { stroke: C.blue, w: 6 }));
  o.push(line(60, 345, 840, 345, C.rockDark, 4));
  o.push(t(78, 126, 'Source', { size: 16, weight: 700 }));
  o.push(t(836, 366, 'Mouth', { size: 16, weight: 700, anchor: 'end' }));
  o.push(dash(320, 130, 320, 345, C.muted, 2), dash(575, 130, 575, 345, C.muted, 2));
  const stages = [
    ['Upper course', 'Steep gradient', 195, C.rust, '#f3d9c8'],
    ['Middle course', 'Gentler gradient', 448, C.olive, C.cream],
    ['Lower course', 'Very gentle gradient', 703, C.tealDark, C.tealLight],
  ];
  stages.forEach(([h, g, cx, edge], i) => {
    o.push(t(cx, 372, h, { size: 19, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(cx, 392, g, { size: 14, anchor: 'middle', fill: C.muted }));
  });
  // cross profiles
  const valley = (cx, pts, chan, fill) => {
    o.push(`<polygon points="${pts.map(([x, y]) => `${cx + x},${y}`).join(' ')}" fill="${fill}" stroke="${C.rockDark}" stroke-width="3"/>`);
    o.push(rect(cx - chan, 502, chan * 2, 9, C.blue, C.blue, 1, 2));
  };
  valley(195, [[-100, 415], [-12, 510], [12, 510], [100, 415], [100, 525], [-100, 525]], 12, C.sand);
  valley(448, [[-115, 440], [-40, 508], [40, 508], [115, 440], [115, 525], [-115, 525]], 30, C.sand);
  valley(703, [[-115, 485], [-95, 508], [95, 508], [115, 485], [115, 525], [-115, 525]], 22, C.sand);
  const notes = [
    ['Narrow V-shaped valley with steep sides; narrow, shallow, rocky channel.', 'Vertical erosion'],
    ['Wider valley, gentler slopes; wider and deeper channel.', 'Lateral erosion and transport; some deposition'],
    ['Very wide, flat floodplain; widest, deepest, smooth channel.', 'Deposition'],
  ];
  notes.forEach(([d, p], i) => {
    const cx = [195, 448, 703][i], edge = stages[i][3];
    o.push(wt(cx, 552, d, 34, { size: 13.5, anchor: 'middle' }, 17).svg);
    const pr = wt(cx, 552 + 2 * 17 + 22, `Main process: ${p}`, 34, { size: 13.5, weight: 700, anchor: 'middle', fill: edge }, 17);
    o.push(pr.svg);
  });
  const n = note(50, 650, 800, [
    'Discharge increases downstream as tributaries add water.',
    ['Sediment gets smaller and rounder because of attrition.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 650 + n.height + 40, 'River long profile and valley cross profiles', o.join('\n'));
}

function hydrograph() {
  const o = [];
  o.push(axes(100, 440, 730, 330, 'Time', 'Discharge (cumecs)'));
  const base = 405;
  o.push(dash(300, 120, 300, 440, C.blue, 2.5));
  o.push(t(310, 135, 'Peak rainfall', { size: 15, weight: 700, fill: C.blue }));
  // flatter first (behind)
  o.push(path(`M100,${base} L270,${base} C380,${base} 420,300 480,300 C560,300 620,${base} 800,${base}`, { stroke: C.tealDark, w: 5 }));
  o.push(path(`M100,${base} L265,${base} C300,${base} 320,170 365,170 C420,170 470,${base} 560,${base} L800,${base}`, { stroke: C.rust, w: 5 }));
  o.push(dot(365, 170, C.mustard, 8), dot(480, 300, C.mustard, 8));
  o.push(t(375, 160, 'Peak discharge', { size: 15, weight: 700, anchor: 'start' }));
  o.push(t(200, 392, 'Base flow', { size: 15, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(t(286, 330, 'Rising limb', { size: 15, weight: 700, anchor: 'end', fill: C.rust }));
  o.push(t(470, 255, 'Falling limb', { size: 15, weight: 700, anchor: 'start', fill: C.rust }));
  // lag guides
  o.push(dash(365, 180, 365, 520, C.rust, 2), dash(480, 310, 480, 520, C.tealDark, 2));
  o.push(arrow(300, 500, 365, 500, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(t(292, 505, 'Lag time', { size: 13, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(arrow(300, 520, 480, 520, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(t(292, 525, 'Lag time (flatter)', { size: 13, weight: 700, fill: C.tealDark, anchor: 'end' }));
  o.push(t(560, 215, 'Flashy: short lag time, steep', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(560, 236, 'rising limb, high peak', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(590, 296, 'Flatter: long lag time,', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(590, 317, 'lower peak', { size: 16, weight: 700, fill: C.tealDark }));
  const n = note(50, 565, 800, [
    'Flashy: typical of steep, impermeable, urban or deforested catchments after heavy rain.',
    ['Flatter: typical of gentle, permeable, vegetated catchments.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 565 + n.height + 40, 'Storm hydrograph: flashy and flatter', o.join('\n'));
}

export const figures = [
  { name: '01-long-and-cross-profiles', after: '## Long profile and cross profile', svg: profile(),
    alt: 'A river long profile curve from source to mouth, steep in the upper course and very gentle in the lower course, with three valley cross profiles: a narrow V-shape, a wider valley and a very wide flat floodplain.',
    caption: 'Long profile and valley cross profiles from the lesson (schematic, not to scale).' },
  { name: '02-storm-hydrograph', after: '## Hydrographs', svg: hydrograph(),
    alt: 'Storm hydrograph with peak rainfall marked and two discharge curves: a flashy one with a short lag time, steep rising limb and high peak, and a flatter one with a long lag time and lower peak.',
    caption: 'Hydrograph features and the two shapes in the lesson (schematic, no values).' },
];
