import { C, svg, panel, t, rt, poly, ray, dot, line, make, circ, headOn } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-magnetic-fields-due-to-currents');
export { slug, figures };
{
  // wire seen end-on at (cx, cy): out of page (dot) or into page (cross); field circles with arrowheads
  const wire = (cx, cy, out) => {
    let s = circ(cx, cy, 17, '#fff', C.ink, 3);
    s += out ? dot(cx, cy, C.ink, 4) : line(cx - 8, cy - 8, cx + 8, cy + 8, C.ink, 3) + line(cx - 8, cy + 8, cx + 8, cy - 8, C.ink, 3);
    for (const r of [38, 60]) {
      s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`;
      // anticlockwise (as seen) for out of page: at the top moving left, left moving down, bottom moving right, right moving up
      const dirs = out ? [[0, -1, -1, 0], [-1, 0, 0, 1], [0, 1, 1, 0], [1, 0, 0, -1]] : [[0, -1, 1, 0], [1, 0, 0, 1], [0, 1, -1, 0], [-1, 0, 0, -1]];
      for (const [px, py, dx, dy] of dirs) {
        const x = cx + px * r, y = cy + py * r;
        s += ray(x - dx * 8, y - dy * 8, x + dx * 3, y + dy * 3, C.ink, 3);
      }
    }
    return s;
  };
  let b = panel(30, 110, 840, 420);
  const y = 290, xa = 140, xb = 330, xc = 560, xd = 750;
  // same direction
  b += t(235, 148, 'Currents in the same direction', { size: 18, weight: 700, anchor: 'middle' });
  b += wire(xa, y, true) + wire(xb, y, true);
  b += ray(xa, y + 100, xa + 60, y + 100, C.blue, 4.5) + ray(xb, y + 100, xb - 60, y + 100, C.blue, 4.5);
  b += t(xa + 30, y + 90, 'F', { size: 18, weight: 700, fill: C.blue, anchor: 'middle' }) + t(xb - 30, y + 90, 'F', { size: 18, weight: 700, fill: C.blue, anchor: 'middle' });
  b += t(235, y + 150, 'attract: fields between the wires oppose (weak)', { size: 15, anchor: 'middle' });
  b += t(655, 148, 'Currents in opposite directions', { size: 18, weight: 700, anchor: 'middle' });
  b += wire(xc, y, true) + wire(xd, y, false);
  b += ray(xc, y + 100, xc - 60, y + 100, C.blue, 4.5) + ray(xd, y + 100, xd + 60, y + 100, C.blue, 4.5);
  b += t(xc - 30, y + 90, 'F', { size: 18, weight: 700, fill: C.blue, anchor: 'middle' }) + t(xd + 30, y + 90, 'F', { size: 18, weight: 700, fill: C.blue, anchor: 'middle' });
  b += t(655, y + 150, 'repel: fields between the wires add (strong)', { size: 15, anchor: 'middle' });
  b += t(450, 570, 'Dot: current out of the page. Cross: current into the page. Forces are equal and opposite.', { size: 16, fill: C.muted, anchor: 'middle' });
  add('01-forces-between-parallel-wires',
    svg(900, 600, 'Forces between current-carrying wires', b),
    'Two pairs of long straight wires seen end-on, each with circular field lines. Left: two wires with currents in the same direction, both out of the page, whose fields oppose between the wires and which attract each other. Right: two wires with currents in opposite directions, one out of the page and one into it, whose fields add between them and which repel. The forces on the two wires are equal and opposite.',
    'Parallel currents in the same direction attract and currents in opposite directions repel, with equal and opposite forces on the two wires.',
    '## Forces between current-carrying conductors: the origin');
}
