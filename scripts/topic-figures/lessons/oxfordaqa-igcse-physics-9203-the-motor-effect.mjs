import { C, svg, panel, t, tl, line, rect, circ, ray, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-the-motor-effect');
export { slug, figures };

// 01 force on a current-carrying wire in a magnetic field
{
  const wire = (x, y, into) => circ(x, y, 18, '#ffffff', C.ink, 3) + (into
    ? line(x - 9, y - 9, x + 9, y + 9, C.ink, 3) + line(x - 9, y + 9, x + 9, y - 9, C.ink, 3)
    : circ(x, y, 4.5, C.ink, C.ink, 1));
  const field = (ox) => {
    let s = rect(ox + 12, 165, 46, 200, '#e6b8a0', C.ink, 2.5) + t(ox + 35, 275, 'N', { size: 24, weight: 700, anchor: 'middle' });
    s += rect(ox + 352, 165, 46, 200, '#b9d6e8', C.ink, 2.5) + t(ox + 375, 275, 'S', { size: 24, weight: 700, anchor: 'middle' });
    [185, 265, 345].forEach((y) => { s += ray(ox + 62, y, ox + 346, y, C.muted, 2.5); });
    s += t(ox + 205, 395, 'field lines run from N to S', { size: 16, anchor: 'middle', fill: C.muted });
    return s;
  };
  const p1 = field(30) + wire(235, 265, true) + ray(235, 290, 235, 338, C.rust, 6) + t(262, 322, 'force', { size: 17, weight: 700, fill: C.rust });
  const p2 = field(465) + wire(670, 265, false) + ray(670, 240, 670, 192, C.rust, 6) + t(697, 222, 'force', { size: 17, weight: 700, fill: C.rust });
  add('01-force-on-wire',
    svg(900, 600, 'The motor effect',
      panel(20, 110, 425, 350) + t(235, 142, 'Current into the page: force down', { size: 18, weight: 700, anchor: 'middle' }) + p1 +
      panel(455, 110, 425, 350) + t(667, 142, 'Current out of the page: force up', { size: 18, weight: 700, anchor: 'middle' }) + p2 +
      box(20, 475, 860, 110, ['Fleming’s left-hand rule: first finger = field, second finger = current, thumb = force.', 'Reverse the current or the field and the force reverses; reverse both and it is unchanged.'], { size: 17, lh: 32 })),
    'A wire carrying current between the north and south poles of a magnet, with the field from left to right. On the left the current goes into the page and the force on the wire is downward. On the right the current comes out of the page and the force is upward.',
    'The force on a current-carrying wire is at right angles to both the field and the current.',
    '## Fleming\'s left-hand rule (statement c)');
}
