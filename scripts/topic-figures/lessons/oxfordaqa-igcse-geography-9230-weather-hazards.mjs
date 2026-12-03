// Figures for OxfordAQA International GCSE Geography 9230, Weather hazards (3.1.1.3).
// Facts are the lesson's own circulation model: Hadley (0 to 30), Ferrel (30 to 60), Polar (60 to pole); pressure belts and surface winds.
import { C, svg, t, arrow } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-geography-9230-weather-hazards';
const W = 900;

function circulation() {
  const o = [];
  const X = (deg) => 80 + deg * 8;
  const top = 175, bot = 335, gy = 360;
  o.push(rect(60, 120, 780, gy - 120, '#eaf2f6', 'none', 0, 0));
  o.push(rect(60, gy, 780, 14, C.rock, C.rockDark, 2, 0));
  const up = { color: C.blue, marker: 'ah', w: 4 }, surf = { color: C.rust, marker: 'ahR', w: 5 };
  // Hadley
  o.push(arrow(X(1), top, X(29), top, up), arrow(X(29), bot, X(1), bot, surf));
  // Ferrel
  o.push(arrow(X(59), top, X(31), top, up), arrow(X(31), bot, X(59), bot, surf));
  // Polar
  o.push(arrow(X(61), top, X(89), top, up), arrow(X(89), bot, X(61), bot, surf));
  // vertical movements
  o.push(arrow(X(0), bot - 20, X(0), top + 12, { color: C.blue, w: 5 }));
  o.push(arrow(X(30), top + 12, X(30), bot - 20, { color: C.blue, w: 5 }));
  o.push(arrow(X(60), bot - 20, X(60), top + 12, { color: C.blue, w: 5 }));
  o.push(arrow(X(90), top + 12, X(90), bot - 20, { color: C.blue, w: 5 }));
  o.push(t(X(0) + 10, 270, 'air rises', { size: 13, fill: C.blue, weight: 700 }));
  o.push(t(X(30) + 10, 270, 'air sinks', { size: 13, fill: C.blue, weight: 700 }));
  o.push(t(X(60) + 10, 270, 'air rises', { size: 13, fill: C.blue, weight: 700 }));
  o.push(t(X(90) - 10, 270, 'air sinks', { size: 13, fill: C.blue, weight: 700, anchor: 'end' }));
  // cell names
  o.push(t((X(0) + X(30)) / 2, 240, 'Hadley cell', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t((X(30) + X(60)) / 2, 240, 'Ferrel cell', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t((X(60) + X(90)) / 2, 240, 'Polar cell', { size: 19, weight: 700, anchor: 'middle' }));
  // surface wind labels
  o.push(t((X(0) + X(30)) / 2, 322, 'Trade winds', { size: 15, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t((X(30) + X(60)) / 2, 322, 'Westerlies', { size: 15, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t((X(60) + X(90)) / 2, 322, 'Polar easterlies', { size: 15, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(70, 145, 'Upper air', { size: 14, weight: 700, fill: C.blue }));
  o.push(t(X(45), 142, 'Northern hemisphere, equator to pole', { size: 14, anchor: 'middle', fill: C.muted }));
  // latitude ticks and pressure
  const cols = [
    [0, 'Equator (0°)', 'Low pressure', 'Heavy rain, rainforests'],
    [30, 'About 30°', 'High pressure', 'Dry, hot deserts'],
    [60, 'About 60°', 'Low pressure', 'Unsettled, changeable'],
    [90, 'Pole (90°)', 'High pressure', 'Cold, dry'],
  ];
  cols.forEach(([d, lat, p, w], i) => {
    const anchor = i === 0 ? 'start' : i === 3 ? 'end' : 'middle';
    const dx = i === 0 ? -20 : i === 3 ? 20 : 0;
    o.push(line(X(d), gy + 14, X(d), gy + 26, C.ink, 3));
    o.push(t(X(d) + dx, gy + 46, lat, { size: 16, weight: 700, anchor }));
    o.push(t(X(d) + dx, gy + 68, p, { size: 15, weight: 700, anchor, fill: p.startsWith('Low') ? C.rust : C.blue }));
    o.push(t(X(d) + dx, gy + 88, w, { size: 14, anchor }));
  });
  const n = note(50, 485, 800, [
    'Rising air at the equator brings rainforests; sinking air at about 30° brings hot deserts.',
    ['Winds are deflected right in the north: trade winds blow from the north-east.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 485 + n.height + 40, 'Atmospheric circulation: three cells', o.join('\n'));
}

export const figures = [
  { name: '01-circulation-cells', after: '## The general atmospheric circulation model', svg: circulation(),
    alt: 'Cross-section of the northern hemisphere atmospheric circulation from equator to pole: Hadley, Ferrel and Polar cells, rising air at 0 and 60 degrees, sinking air at 30 degrees and the pole, with trade winds, westerlies and polar easterlies at the surface and the pressure and weather at each latitude.',
    caption: 'The three-cell circulation model: pressure belts, surface winds and weather (schematic).' },
];
