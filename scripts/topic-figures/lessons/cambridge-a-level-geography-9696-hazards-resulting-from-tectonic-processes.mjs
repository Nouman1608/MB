// Figure for Cambridge A Level Geography 9696, 9.1 Tectonic hazards: what each plate setting produces (the notes' "Distribution recall").
import { C, svg, tx, rect, wrap, lines } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-hazards-resulting-from-tectonic-processes';
const W = 900;

function settings() {
  const o = [];
  const cols = [[30, 190, 'Plate setting'], [225, 215, 'Earthquakes'], [445, 195, 'Volcanoes'], [645, 225, 'Examples']];
  const rows = [
    ['Subduction', 'Deepest and largest', 'Explosive', 'Andes, Japan', '#f3d9c8', C.rust],
    ['Divergent', 'Shallow, moderate', 'Effusive basalt', 'Iceland', '#dfe9f6', C.blue],
    ['Conservative', 'Shallow, can be large', 'None', 'San Andreas, North Anatolian', C.cream, C.olive],
    ['Collision', 'Shallow, in a wide belt', 'Few', 'Himalaya', C.tealLight, C.tealDark],
    ['Hotspot', 'Mostly small', 'Effusive shield volcanoes', 'Hawaii', '#ffffff', C.ink],
  ];
  let y = 105;
  o.push(rect(30, y, 840, 40, C.ink, C.ink, 2, 8));
  cols.forEach(([x, , h]) => o.push(tx(x + 14, y + 27, h, { size: 18, weight: 700, fill: '#ffffff' })));
  y += 52;
  rows.forEach(([a, b, c, d, fill, edge]) => {
    const h = 66;
    o.push(rect(30, y, 840, h, fill, edge, 2.5, 8));
    [a, b, c, d].forEach((s, i) => {
      const [x, w] = cols[i];
      const ls = wrap(s, w - 24, 17);
      const y0 = y + h / 2 - ((ls.length - 1) * 22) / 2 + 6;
      o.push(lines(x + 14, y0, ls, { size: 17, weight: i === 0 ? 700 : 400, fill: i === 0 ? edge : C.ink }, 22));
    });
    y += h + 8;
  });
  o.push(tx(450, y + 24, 'Subduction zones give the deepest and largest earthquakes and the explosive volcanoes.', { size: 16, anchor: 'middle', fill: C.muted }));
  return svg(W, y + 50, 'What each plate setting produces', o.join('\n'));
}

export const figures = [
  { name: '01-plate-settings', after: '## Global distribution, explained by margin type', svg: settings(),
    alt: 'Table of plate settings. Subduction: deepest and largest earthquakes, explosive volcanoes, for example the Andes and Japan. Divergent: shallow moderate earthquakes, effusive basalt volcanoes, Iceland. Conservative: shallow earthquakes that can be large, no volcanoes, San Andreas and North Anatolian faults. Collision: shallow earthquakes in a wide belt, few volcanoes, Himalaya. Hotspot: mostly small earthquakes, effusive shield volcanoes, Hawaii.',
    caption: 'Earthquakes and volcanoes by plate setting, with the examples named in the notes.' },
];
