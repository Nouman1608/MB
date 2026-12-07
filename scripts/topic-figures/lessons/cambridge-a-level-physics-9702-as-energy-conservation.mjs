import { C, svg, panel, t, rt, ray, dash, line, make, rect, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-energy-conservation');
export { slug, figures };
{
  let b = '';
  const cases = [
    [30, 'θ = 0°: along the motion', 60, 'right', 'W = Fs', 'energy given to the object', C.tealDark],
    [320, 'θ = 90°: perpendicular', 80, 'up', 'W = 0', 'no energy transferred', C.muted],
    [610, 'θ = 180°: against the motion', 100, 'left', 'W = −Fs', 'energy taken from the object', C.rust],
  ];
  for (const [px, title, bx, dir, w, desc, col] of cases) {
    b += panel(px, 100, 260, 390);
    b += t(px + 130, 134, title, { size: 15, weight: 700, anchor: 'middle' });
    b += t(px + 130, 195, w, { size: 22, weight: 700, anchor: 'middle', fill: col }) + t(px + 130, 222, desc, { size: 14, anchor: 'middle' });
    const x0 = px + bx;
    b += line(px + 15, 390, px + 245, 390, C.ink, 3);
    b += rect(x0, 330, 100, 60, C.sand, C.olive, 3);
    if (dir === 'right') b += ray(x0 + 100, 360, x0 + 165, 360, C.rust, 5) + t(x0 + 133, 345, 'F', { size: 18, weight: 700, anchor: 'middle', fill: C.rust });
    if (dir === 'up') b += ray(x0 + 50, 330, x0 + 50, 265, C.rust, 5) + t(x0 + 66, 285, 'F', { size: 18, weight: 700, fill: C.rust });
    if (dir === 'left') b += ray(x0, 360, x0 - 65, 360, C.rust, 5) + t(x0 - 33, 345, 'F', { size: 18, weight: 700, anchor: 'middle', fill: C.rust });
    b += ray(px + 70, 425, px + 190, 425, C.ink, 3.5) + t(px + 130, 456, 'displacement s', { size: 15, weight: 700, anchor: 'middle' });
  }
  add('01-work-done-three-angles',
    svg(900, 540, 'Work done depends on the angle between F and s', b),
    'Three panels each showing a block that moves to the right. In the first the force points right along the motion and W equals Fs. In the second the force points upwards, perpendicular to the motion, and W is zero. In the third the force points left against the motion and W equals minus Fs.',
    'Work done W = Fs cos θ: a force along the motion gives W = Fs, a perpendicular force does no work, and a force against the motion gives W = −Fs.',
    '## Work done: what the definition really says');
}
