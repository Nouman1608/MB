import { C, svg, panel, t, tl, line, rect, ray, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-energy-resources');
export { slug, figures };

// 01 fuel energy flow
{
  const b = (x, y, w, h, fill, edge, head, sub, hs = 20) => rect(x, y, w, h, fill, edge, 2.5, 12) + t(x + w / 2, y + 40, head, { size: hs, weight: 700, anchor: 'middle' }) + tl(x + w / 2, y + 72, sub, { size: 17, anchor: 'middle', fill: C.muted }, 24);
  let a = b(30, 150, 200, 120, C.cream, C.olive, 'Fuel', ['mass of fuel', 'and its energy content']);
  a += ray(230, 210, 290, 210, C.ink) + b(295, 150, 215, 120, C.tealLight, C.tealDark, 'Energy released', ['= mass × energy', 'content']);
  a += ray(510, 210, 565, 210, C.ink) + rect(570, 150, 160, 120, C.panel, C.ink, 2.5, 12) + tl(650, 190, ['Heater, engine', 'or boiler'], { size: 17, weight: 700, anchor: 'middle' }, 22);
  a += t(650, 252, 'efficiency', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
  a += ray(730, 195, 865, 195, C.tealDark, 8) + t(800, 168, 'Useful energy', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }) + tl(800, 232, ['= efficiency ×', 'energy released'], { size: 17, anchor: 'middle', fill: C.tealDark }, 22);
  a += ray(650, 270, 650, 345, C.rust, 4) + t(650, 372, 'The rest heats the surroundings', { size: 17, weight: 700, anchor: 'middle', fill: C.rust });
  add('01-fuel-energy-flow',
    svg(900, 560, 'From fuel to useful energy', panel(20, 110, 860, 290) + a + box(20, 420, 860, 100, ['To compare two fuels for the same job: mass = energy needed ÷ energy content.', 'The fuel with the higher energy content needs less mass.'], { size: 18, lh: 30 })),
    'Flow diagram. The fuel releases energy equal to the mass of fuel multiplied by its energy content. A heater, engine or boiler with an efficiency passes on useful energy equal to efficiency multiplied by the energy released; the rest heats the surroundings.',
    'Energy released = mass × energy content; useful energy = efficiency × energy released.',
    '## Fuel efficiency');
}
