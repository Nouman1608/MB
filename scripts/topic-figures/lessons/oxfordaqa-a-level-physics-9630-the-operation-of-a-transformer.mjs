import { C, svg, panel, t, line, dash, rect, ray, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-the-operation-of-a-transformer');
export { slug, figures };

{
  let b = panel(30, 100, 840, 450);
  b += rect(270, 150, 360, 200, C.sand, C.ink, 3, 4) + rect(330, 200, 240, 100, '#ffffff', C.ink, 3, 2);
  for (let i = 0; i < 6; i++) b += rect(258, 200 + i * 16 + 2, 84, 9, C.rust, C.ink, 1.5, 3) + rect(558, 200 + i * 16 + 2, 84, 9, C.tealDark, C.ink, 1.5, 3);
  b += ray(330, 175, 570, 175, C.mustard, 5) + ray(570, 325, 330, 325, C.mustard, 5);
  b += t(450, 252, 'alternating flux', { size: 18, weight: 700, anchor: 'middle' }) + t(450, 276, 'in the soft-iron core', { size: 18, weight: 700, anchor: 'middle' });
  b += t(240, 230, 'primary coil', { size: 19, weight: 700, anchor: 'end', fill: C.rust });
  b += rt(240, 258, 'N_{p} turns', { size: 18, anchor: 'end' }) + rt(240, 284, 'V_{p}, I_{p}', { size: 18, anchor: 'end' });
  b += t(660, 230, 'secondary coil', { size: 19, weight: 700, fill: C.tealDark });
  b += rt(660, 258, 'N_{s} turns', { size: 18 }) + rt(660, 284, 'V_{s}, I_{s}', { size: 18 });
  const steps = ['alternating current in the primary', 'alternating flux in the core', 'changing flux linkage in the secondary', 'alternating emf induced in the secondary'];
  steps.forEach((s, i) => {
    const x = 50 + i * 205;
    b += rect(x, 385, 170, 64, C.cream, C.panelEdge, 2.5, 8);
    b += t(x + 4, 378, String(i + 1), { size: 20, weight: 700, fill: C.rust });
    const w = s.split(' '); const mid = Math.ceil(w.length / 2);
    b += t(x + 90, 410, w.slice(0, mid).join(' '), { size: 13, weight: 700, anchor: 'middle' }) + t(x + 90, 430, w.slice(mid).join(' '), { size: 13, weight: 700, anchor: 'middle' });
    if (i < 3) b += ray(x + 174, 417, x + 201, 417, C.ink, 3);
  });
  b += rt(450, 485, 'Ideal transformer:  N_{s} / N_{p} = V_{s} / V_{p}   and   I_{p}V_{p} = I_{s}V_{s}', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += t(450, 517, 'A dc supply gives a steady flux: no change of flux linkage, so no output.', { size: 17, fill: C.muted, anchor: 'middle' });
  add('01-transformer-steps',
    svg(900, 570, 'How a transformer works', b),
    'Two coils wound on the two sides of a closed soft-iron core. The primary coil has Np turns and the secondary has Ns turns. Alternating flux circulates in the core. Below are four steps: alternating current in the primary, alternating flux in the core, changing flux linkage in the secondary, and an alternating emf induced in the secondary. For an ideal transformer Ns over Np equals Vs over Vp, and IpVp equals IsVs.',
    'A transformer: alternating current in the primary gives alternating flux in the iron core, which induces an alternating emf in the secondary.',
    '## How a transformer works');
}
