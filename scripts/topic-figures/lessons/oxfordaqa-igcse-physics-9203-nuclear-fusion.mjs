import { C, svg, panel, t, tl, line, circ, ray, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-nuclear-fusion');
export { slug, figures };

// 01 fusion of hydrogen-2 and hydrogen-3
{
  const nuc = (cx, cy, parts) => parts.map(([dx, dy, k]) => circ(cx + dx, cy + dy, 14, k === 'p' ? '#e6b8a0' : '#cfd6dc', C.ink, 2.5) + (k === 'p' ? t(cx + dx, cy + dy + 6, '+', { size: 17, weight: 700, anchor: 'middle' }) : '')).join('');
  const label = (x, l1, l2) => t(x, 300, l1, { size: 17, weight: 700, anchor: 'middle' }) + t(x, 326, l2, { size: 20, anchor: 'middle', fill: C.tealDark, weight: 700 });
  let a = nuc(110, 220, [[-14, 0, 'p'], [14, 0, 'n']]) + label(110, 'hydrogen-2', '²₁H');
  a += t(200, 230, '+', { size: 34, weight: 700, anchor: 'middle' });
  a += nuc(290, 224, [[-15, 10, 'p'], [15, 10, 'n'], [0, -15, 'n']]) + label(290, 'hydrogen-3', '³₁H');
  a += ray(380, 220, 470, 220, C.ink, 5);
  a += nuc(570, 220, [[-15, -15, 'p'], [15, -15, 'n'], [-15, 15, 'n'], [15, 15, 'p']]) + label(570, 'helium-4', '⁴₂He');
  a += t(670, 230, '+', { size: 34, weight: 700, anchor: 'middle' });
  a += nuc(760, 220, [[0, 0, 'n']]) + label(760, 'neutron', '¹₀n');
  a += circ(70, 400, 11, '#e6b8a0', C.ink, 2) + t(70, 405, '+', { size: 15, weight: 700, anchor: 'middle' }) + t(90, 406, 'proton', { size: 16 }) + circ(180, 400, 11, '#cfd6dc', C.ink, 2) + t(200, 406, 'neutron', { size: 16 });
  a += t(400, 386, 'Mass number: 2 + 3 = 4 + 1', { size: 17, weight: 700 }) + t(400, 414, 'Atomic number: 1 + 1 = 2 + 0', { size: 17, weight: 700 });
  add('01-fusion-equation',
    svg(900, 600, 'Fusion of two light nuclei', panel(20, 110, 860, 320) + t(450, 150, 'Two light nuclei join to form a heavier nucleus', { size: 19, weight: 700, anchor: 'middle' }) + a +
      box(20, 450, 860, 120, ['Both nuclei are positive, so they repel; the repulsion must be overcome.', 'This needs very high temperature (fast nuclei) and very high pressure (nuclei close together).', 'The total mass after is slightly smaller; the decrease is converted into energy.'], { size: 17, lh: 30 })),
    'The fusion of a hydrogen-2 nucleus and a hydrogen-3 nucleus to give a helium-4 nucleus and a neutron, drawn with protons and neutrons. The mass numbers balance, 2 plus 3 equals 4 plus 1, and the atomic numbers balance, 1 plus 1 equals 2 plus 0.',
    'In fusion the mass number and atomic number balance; the small decrease in actual mass becomes energy.',
    '## Balancing fusion equations');
}
