import { C, svg, panel, t, tl, rect, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-transferring-electrical-energy-oxfordaqa');
export { slug, figures };

// 01 energy equation with matching units
{
  const tile = (x, y, sym, unit, fill, edge) => rect(x, y, 170, 80, fill, edge, 3, 14) + t(x + 85, y + 38, sym, { size: 30, weight: 700, anchor: 'middle', fill: edge }) + t(x + 85, y + 64, unit, { size: 17, anchor: 'middle' });
  const op = (x, y, s) => t(x, y + 52, s, { size: 36, weight: 700, anchor: 'middle' });
  const row = (y, title, u1, u2, u3) =>
    panel(20, y, 860, 145) + t(40, y + 32, title, { size: 19, weight: 700 }) +
    tile(130, y + 46, 'P', u1, '#f0d2bf', C.rust) + op(330, y + 46, '×') + tile(360, y + 46, 't', u2, '#dce9e7', C.tealDark) + op(570, y + 46, '=') + tile(600, y + 46, 'E', u3, C.cream, C.olive);
  let a = row(110, 'Use watts with seconds', 'watts (W)', 'seconds (s)', 'joules (J)') + row(270, 'Use kilowatts with hours', 'kilowatts (kW)', 'hours (h)', 'kilowatt-hours (kWh)');
  a += panel(20, 430, 860, 160) + tl(44, 470, ['P = I × V, so I = P ÷ V: find the current, then choose a fuse rated just above it.', 'E = V × Q: a pd of 1 V transfers 1 J for each coulomb of charge.', 'Cost = (later meter reading − earlier reading) × price per kWh.'], { size: 17 }, 40);
  add('01-energy-units',
    svg(900, 610, 'Power, energy and units', a),
    'Two equation tiles, power times time equals energy. With power in watts and time in seconds the energy is in joules; with power in kilowatts and time in hours the energy is in kilowatt-hours. Below are the equations linking power, current and pd, energy, pd and charge, and the cost of mains energy.',
    'Keep the unit pairs together: watts with seconds, kilowatts with hours.',
    '## The three power and energy equations');
}
