import { C, svg, panel, t, line, ray, circ, dim, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-coulombs-law-oxfordaqa');
export { slug, figures };

{
  let b = panel(30, 100, 840, 270) + panel(30, 385, 840, 205);
  const charge = (x, y, s, fill) => circ(x, y, 26, fill, C.ink, 3) + t(x, y + 9, s, { size: 28, weight: 700, anchor: 'middle' });
  const row = (y, s1, s2, f1, f2, title, dirs) => {
    let r = t(60, y - 6, title, { size: 20, weight: 700 }) + t(60, y + 20, dirs[0], { size: 16, fill: C.muted }) + t(60, y + 40, dirs[1], { size: 16, fill: C.muted });
    const x1 = 330, x2 = 570;
    r += charge(x1, y, s1, f1) + charge(x2, y, s2, f2);
    return r;
  };
  // like charges: repel (arrows point away from each other)
  b += row(180, '+', '+', C.cream, C.cream, 'Like charges repel', ['forces act along the line','joining the charges']);
  b += ray(300, 180, 235, 180, C.rust, 4.5) + ray(600, 180, 665, 180, C.rust, 4.5);
  b += t(268, 166, 'F', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }) + t(632, 166, 'F', { size: 20, weight: 700, anchor: 'middle', fill: C.rust });
  b += dim(330, 235, 570, 235, 'r', { color: C.ink, size: 20, ly: 226 });
  // unlike charges: attract
  b += row(305, '+', '−', C.cream, C.teal, 'Unlike charges attract', ['equal in size,','opposite in direction']);
  b += ray(360, 305, 425, 305, C.rust, 4.5) + ray(540, 305, 475, 305, C.rust, 4.5);
  b += t(392, 291, 'F', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }) + t(508, 291, 'F', { size: 20, weight: 700, anchor: 'middle', fill: C.rust });
  // equation panel
  b += rt(780, 160, 'F = Q_{1}Q_{2}', { size: 20, weight: 700, anchor: 'middle' });
  b += line(710, 172, 850, 172, C.ink, 2.5);
  b += rt(780, 200, '4πε_{0}r^{2}', { size: 20, weight: 700, anchor: 'middle' });
  b += t(780, 250, 'Both charges feel', { size: 16, anchor: 'middle', fill: C.muted }) + t(780, 272, 'the same size of force', { size: 16, anchor: 'middle', fill: C.muted });
  // scaling rules
  b += t(450, 420, 'Scaling rules', { size: 20, weight: 700, anchor: 'middle' });
  const rules = [['Q_{1} × 3', '3F', 70, 458], ['Q_{1} × 2 and Q_{2} × 2', '4F', 70, 498], ['r × 2', 'F/4', 480, 458], ['r × ½', '4F', 480, 498]];
  rules.forEach(([a, f, x, y]) => { b += rt(x, y, a, { size: 18 }) + t(x + 270, y, '→  ' + f, { size: 18, weight: 700, fill: C.tealDark }); });
  b += t(70, 538, 'One charge reversed in sign', { size: 18 }) + t(340, 538, '→  same size, opposite direction', { size: 18, weight: 700, fill: C.tealDark });
  b += t(70, 574, 'To change the force by a factor n at fixed charges, multiply r by 1/√n.', { size: 16, fill: C.muted });
  add('01-coulomb-force-scaling',
    svg(900, 620, 'Coulomb’s law: forces and scaling', b),
    'Two rows of point charges. Like charges, plus and plus, repel: each force arrow F points away from the other charge. Unlike charges, plus and minus, attract: each force arrow F points toward the other charge. The forces are equal in size and opposite in direction, and act along the line joining the charges, separation r. F = Q1 Q2 over 4 pi epsilon-zero r squared. Scaling: Q1 times 3 gives 3F; Q1 and Q2 both times 2 gives 4F; r times 2 gives F over 4; r times one half gives 4F; reversing one charge gives the same size force in the opposite direction.',
    'Coulomb’s law: like charges repel and unlike charges attract with equal and opposite forces, and the force scales with the product of the charges and the inverse square of the separation.',
    '## The law and its parts');
}
