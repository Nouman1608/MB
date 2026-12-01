import { C, svg, panel, t, tl, line, dot, rect, circ, ray, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-atomic-structure');
export { slug, figures };

// 01 alpha scattering
{
  const fx = 450;
  let a = rect(fx - 9, 150, 18, 270, '#d9dfe6', C.ink, 2.5);
  for (let y = 170; y < 420; y += 40) a += circ(fx, y, 7, '#ffffff', C.muted, 1.5);
  a += t(fx, 138, 'thin metal foil', { size: 18, weight: 700, anchor: 'middle' });
  a += rect(50, 270, 90, 60, C.tealLight, C.tealDark, 2.5, 8) + t(95, 306, 'α source', { size: 18, weight: 700, anchor: 'middle' });
  // most pass straight
  for (const y of [190, 225]) a += ray(140, y, 800, y);
  a += t(800, 178, 'most pass straight through', { size: 17, weight: 700, anchor: 'end', fill: C.rust });
  // slight deflection
  a += line(140, 300, fx, 300, C.rust, 3.5) + ray(fx, 300, 790, 262);
  a += t(800, 252, 'some deflected slightly', { size: 17, weight: 700, anchor: 'end', fill: C.rust });
  // bounce back off a nucleus
  a += line(140, 345, fx - 12, 345, C.rust, 3.5) + dot(fx, 345, C.ink, 6) + ray(fx - 12, 345, 230, 398);
  a += t(236, 424, 'very few bounce back', { size: 17, weight: 700, anchor: 'start', fill: C.rust });
  a += t(fx + 16, 342, 'nucleus', { size: 15, fill: C.muted });
  const obs = (x, head, sub) => panel(x, 460, 270, 130, C.panel, C.panelEdge) + tl(x + 16, 494, head, { size: 17, weight: 700 }, 22) + tl(x + 16, 494 + head.length * 22 + 14, sub, { size: 17, fill: C.tealDark, weight: 600 }, 22);
  add('01-alpha-scattering',
    svg(900, 620, 'Alpha scattering evidence', panel(30, 110, 840, 340) + a + obs(30, ['Most pass straight', 'through'], ['So the atom is mostly', 'empty space']) + obs(315, ['Some deflected', 'slightly'], ['So positive charge is in', 'a small region']) + obs(600, ['Very few bounce', 'back'], ['So a tiny nucleus has the', 'positive charge and mass'])),
    'Alpha particles from a source are fired at a thin metal foil. Most pass straight through, some are deflected slightly, and very few bounce back off a tiny nucleus. These show the atom is mostly empty space, the positive charge is concentrated in a small region, and the tiny nucleus holds the positive charge and nearly all the mass.',
    'Each observation in the alpha scattering experiment leads to one conclusion about the atom.',
    '## The alpha scattering evidence (statement b)');
}
