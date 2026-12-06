import { C, svg, panel, t, poly, ray, line, make, rect, bez, arrowLine } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-concept-of-a-magnetic-field');
export { slug, figures };
{
  const mag = (x, y, w, h, nRight) => {
    const l = nRight ? C.blue : C.rust, r = nRight ? C.rust : C.blue;
    return rect(x, y, w / 2, h, l, C.ink, 2.5) + rect(x + w / 2, y, w / 2, h, r, C.ink, 2.5) +
      t(x + w / 4, y + h / 2 + 12, nRight ? 'S' : 'N', { size: 22, weight: 700, fill: '#fff', anchor: 'middle' }) +
      t(x + (3 * w) / 4, y + h / 2 + 12, nRight ? 'N' : 'S', { size: 22, weight: 700, fill: '#fff', anchor: 'middle' });
  };
  let b = panel(30, 110, 400, 400) + panel(470, 110, 400, 400);
  b += t(230, 146, 'Single bar magnet', { size: 19, weight: 700, anchor: 'middle' });
  b += t(670, 146, 'N facing N (identical magnets)', { size: 19, weight: 700, anchor: 'middle' });
  // panel 1: S left (x=150), N right (x=310), poles at the ends of the bar
  {
    const cx = 230, cy = 320, hw = 80;
    for (const [k1, k2] of [[30, 60], [75, 115], [125, 175]]) {
      for (const s of [-1, 1]) {
        const pts = bez([cx + hw, cy + s * 20], [cx + hw + k1, cy + s * (20 + k2)], [cx - hw - k1, cy + s * (20 + k2)], [cx - hw, cy + s * 20]);
        b += arrowLine(pts, C.ink, 2.5, 14);
      }
    }
    b += mag(cx - hw, cy - 20, 2 * hw, 40, true);
    b += ray(cx - 40, cy - 11, cx + 40, cy - 11, '#fff', 3);
    b += t(230, 490, 'outside: N to S; inside: S to N', { size: 15, fill: C.muted, anchor: 'middle' });
  }
  // panel 2: left magnet S..N, right magnet N..S ; neutral point at the centre
  {
    const cx = 670, cy = 320;
    b += mag(cx - 160, cy - 20, 110, 40, true) + mag(cx + 50, cy - 20, 110, 40, false);
    for (const [k1, k2] of [[8, 50], [14, 95], [20, 140]]) {
      for (const s of [-1, 1]) {
        // left magnet: from N end (cx-50) round to S end (cx-190)
        const L = bez([cx - 50, cy + s * 20], [cx - 50 + k1 / 2, cy + s * (20 + k2)], [cx - 160 - k1 * 1.6, cy + s * (20 + k2)], [cx - 160, cy + s * 20]);
        b += arrowLine(L, C.ink, 2.5, 13);
        // right magnet: from N end (cx+50) round to S end (cx+190)
        const R = bez([cx + 50, cy + s * 20], [cx + 50 - k1 / 2, cy + s * (20 + k2)], [cx + 160 + k1 * 1.6, cy + s * (20 + k2)], [cx + 160, cy + s * 20]);
        b += arrowLine(R, C.ink, 2.5, 13);
      }
    }
    b += `<circle cx="${cx}" cy="${cy}" r="6" fill="#fff" stroke="${C.rust}" stroke-width="3"/>`;
    b += t(cx, cy + 32, 'neutral', { size: 14, weight: 700, fill: C.rust, anchor: 'middle' }) + t(cx, cy + 48, 'point', { size: 14, weight: 700, fill: C.rust, anchor: 'middle' });
    b += t(670, 490, 'lines curve away: repulsion', { size: 15, fill: C.muted, anchor: 'middle' });
  }
  b += t(450, 545, 'Arrows show the direction of the force on a north pole; closer lines mean a stronger field.', { size: 16, fill: C.muted, anchor: 'middle' });
  add('01-bar-magnet-and-repelling-poles',
    svg(900, 575, 'Magnetic field lines', b),
    'Two field-line sketches. Left: a single bar magnet with lines leaving the north pole, curving round and entering the south pole outside the magnet, with arrows running north to south outside and south to north inside, the lines crowded near the poles. Right: two identical bar magnets with their north poles facing each other, where the lines curve away from each other and there is a neutral point midway between the poles.',
    'Magnetic field lines run from N to S outside a magnet and form closed loops; two like poles facing each other repel, with a neutral point midway between identical magnets.',
    '## Field patterns to recognise');
}
