import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, circ, rect } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-kinetic-theory-of-gases');
export { slug, figures };
{
  let b = panel(30, 100, 420, 470) + panel(470, 100, 400, 470);
  b += t(240, 138, 'A molecule rebounds from a wall', { size: 19, weight: 700, anchor: 'middle' });
  // box with wall X on the right
  b += rect(70, 210, 300, 160, '#f7fbfa', C.ink, 3);
  b += `<rect x="370" y="210" width="12" height="160" fill="${C.ink}"/>`;
  b += t(376, 196, 'wall X', { size: 16, weight: 700, anchor: 'middle' });
  b += dot(300, 290, C.mustard, 10);
  b += ray(180, 290, 282, 290, C.blue, 4) + ray(282, 330, 180, 330, C.rust, 4);
  b += rt(236, 276, 'before: +mc_{x}', { size: 15, weight: 700, fill: C.blue, anchor: 'middle' });
  b += rt(236, 356, 'after: –mc_{x}', { size: 15, weight: 700, fill: C.rust, anchor: 'middle' });
  b += ray(70, 400, 370, 400, C.ink, 2.5) + ray(370, 400, 70, 400, C.ink, 2.5) + t(220, 428, 'L', { size: 18, weight: 700, anchor: 'middle' });
  b += rt(240, 470, 'momentum change = 2mc_{x}', { size: 17, weight: 700, anchor: 'middle' });
  b += rt(240, 498, 'time between hits on X = 2L/c_{x}', { size: 17, weight: 700, anchor: 'middle' });
  b += t(240, 536, 'perfectly elastic: same speed after the collision', { size: 14.5, fill: C.muted, anchor: 'middle' });
  // right: speeds of five molecules
  b += t(670, 138, 'Mean and r.m.s. speed', { size: 19, weight: 700, anchor: 'middle' });
  const bx = 540, by = 450, sc = 0.32;
  const sp = [200, 400, 500, 600, 800];
  sp.forEach((v, i) => { const x = bx + i * 54; b += rect(x, by - v * sc, 38, v * sc, '#cfe0dc', C.tealDark, 2.5) + t(x + 19, by + 22, String(v), { size: 15, weight: 700, anchor: 'middle' }); });
  b += `<line x1="520" y1="${by}" x2="830" y2="${by}" stroke="${C.ink}" stroke-width="3"/>`;
  b += dash(520, by - 500 * sc, 820, by - 500 * sc, C.blue, 3) + dash(520, by - 539 * sc, 820, by - 539 * sc, C.rust, 3);
  b += t(520, by - 500 * sc + 20, 'mean 500', { size: 15, weight: 700, fill: C.blue });
  b += t(520, by - 539 * sc - 8, 'r.m.s. = 539', { size: 15, weight: 700, fill: C.rust });
  b += t(670, by + 50, 'speeds / m s⁻¹', { size: 15, fill: C.muted, anchor: 'middle' });
  b += rt(670, 535, '⟨c²⟩ = 2.9 × 10⁵ m² s⁻²', { size: 16, weight: 700, anchor: 'middle' });
  add('01-wall-collision-and-rms-speed',
    svg(900, 590, 'Kinetic theory of gases', b),
    'Left: a molecule in a box of side L rebounding elastically from wall X, with momentum plus m c x before and minus m c x after, so the momentum change is 2 m c x and the time between hits is 2L over c x. Right: bar chart of five molecule speeds 200, 400, 500, 600 and 800 metres per second, with dashed lines for the mean speed 500 and the root-mean-square speed 539.',
    'Each elastic collision changes the momentum by 2mcₓ and hits on one wall are 2L/cₓ apart; for speeds of 200, 400, 500, 600 and 800 m s⁻¹ the mean is 500 m s⁻¹ and c_r.m.s. = 539 m s⁻¹.',
    '## Mean-square and root-mean-square speed');
}
