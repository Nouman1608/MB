import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, circ, traceLine, headOn, clipBox, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-gravitational-field');
export { slug, figures };
{
  let b = panel(30, 100, 270, 460) + panel(315, 100, 270, 460) + panel(600, 100, 270, 460);
  b += t(165, 136, 'Radial: sphere', { size: 18, weight: 700, anchor: 'middle' });
  b += t(450, 136, 'Uniform: near surface', { size: 18, weight: 700, anchor: 'middle' });
  b += t(735, 136, 'Two masses', { size: 18, weight: 700, anchor: 'middle' });
  // radial
  {
    const cx = 165, cy = 330;
    for (let k = 0; k < 12; k++) { const a = (k * Math.PI) / 6, c = Math.cos(a), s = Math.sin(a); b += ray(cx + c * 112, cy + s * 112, cx + c * 52, cy + s * 52, C.ink, 3); }
    b += circ(cx, cy, 40, '#dce9e7', C.tealDark, 3.5) + t(cx, cy + 6, 'M', { size: 20, weight: 700, anchor: 'middle' });
  }
  // uniform
  {
    const x0 = 345, x1 = 555, yg = 470;
    b += `<rect x="${x0}" y="${yg}" width="${x1 - x0}" height="50" fill="#cbbf9f" stroke="${C.ink}" stroke-width="2.5"/>`;
    b += t(450, yg + 32, 'planet surface', { size: 15, weight: 700, anchor: 'middle' });
    for (const x of [370, 410, 450, 490, 530]) b += ray(x, 190, x, yg - 6, C.ink, 3);
  }
  // two masses: large M1 (left), small M2 (right), M1 = 4 M2 ; zero-field point at 2/3 d from M1
  {
    const cx = 735, cy = 330, d = 190, x1 = cx - 95, x2 = cx + 95;
    const poles = [{ x: x1, y: cy, q: -4 }, { x: x2, y: cy, q: -1 }];
    const box = [607, 150, 863, 510];
    let s = '';
    for (let k = 0; k < 18; k++) {
      const a = (k + 0.5) * (2 * Math.PI / 18), sx = cx + 118 * Math.cos(a), sy = cy + 118 * Math.sin(a);
      const pts = traceLine(poles, sx, sy, 1, box, 3, 700);
      if (pts.length > 6) s += poly(pts, C.ink, 2.2) + headOn(pts, Math.min(pts.length - 1, 12), C.ink, 12);
    }
    b += clipBox(607, 150, 256, 360, s, 'gm');
    const zx = x1 + (2 / 3) * d;
    b += circ(x1, cy, 24, '#dce9e7', C.tealDark, 3.5) + t(x1, cy + 6, 'M', { size: 18, weight: 700, anchor: 'middle' });
    b += circ(x2, cy, 12, '#dce9e7', C.tealDark, 3.5);
    b += `<circle cx="${zx}" cy="${cy}" r="5" fill="#fff" stroke="${C.rust}" stroke-width="3"/>`;
    b += t(zx, cy + 38, 'g = 0', { size: 15, weight: 700, fill: C.rust, anchor: 'middle' });
    
  }
  b += t(165, 536, 'lines end on masses; closer lines', { size: 14, fill: C.muted, anchor: 'middle' }) + t(165, 554, 'mean a stronger field', { size: 14, fill: C.muted, anchor: 'middle' });
  b += t(450, 536, 'parallel, equally spaced, ⊥ surface', { size: 14, fill: C.muted, anchor: 'middle' });
  b += t(735, 536, 'masses M and M/4; zero-field point', { size: 14, fill: C.muted, anchor: 'middle' }) + t(735, 554, 'nearer the smaller mass', { size: 14, fill: C.muted, anchor: 'middle' });
  add('01-gravitational-field-patterns',
    svg(900, 600, 'Gravitational field patterns', b),
    'Three field-line patterns. Left: radial field around an isolated sphere, with straight lines pointing inward to the centre. Middle: uniform field near a planet surface, with parallel equally spaced lines pointing down and perpendicular to the surface. Right: two masses, one larger than the other, with lines curving into both bodies and a point between them, closer to the smaller mass, where the resultant field is zero.',
    'Gravitational field lines always point towards masses: radial around a sphere, uniform near a planet’s surface, and curving into both bodies for two masses, with a zero-field point nearer the smaller mass.',
    '### The two standard patterns');
}
