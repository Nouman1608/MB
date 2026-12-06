import { C, svg, panel, t, rt, poly, ray, dot, line, dash, make, circ, tag, ang } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-centripetal-acceleration');
export { slug, figures };
{
  let b = panel(30, 110, 400, 440) + panel(450, 110, 420, 440);
  b += t(230, 148, 'Uniform circular motion', { size: 19, weight: 700, anchor: 'middle' });
  const cx = 230, cy = 320, R = 120;
  b += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.muted}" stroke-width="2.5" stroke-dasharray="7 6"/>`;
  b += dot(cx, cy, C.ink, 4);
  for (const deg of [35, 215]) {
    const f = (deg * Math.PI) / 180, px = cx + R * Math.cos(f), py = cy - R * Math.sin(f);
    const tx = -Math.sin(f), ty = -Math.cos(f); // anticlockwise tangent on screen
    const ux = (cx - px) / R, uy = (cy - py) / R;
    b += ray(px, py, px + tx * 70, py + ty * 70, C.ink, 4) + ray(px, py, px + ux * 80, py + uy * 80, C.rust, 4);
    b += dot(px, py, C.mustard, 11);
    b += tag(px + tx * 84 + (tx > 0 ? 10 : -10), py + ty * 84 + 6, 'v', { size: 19 });
    b += tag(px + ux * 60 + (deg === 35 ? 30 : -30), py + uy * 60 + 22, 'a, F', { size: 17, fill: C.rust });
  }
    b += t(cx + 62, cy + 40, '', {});
  b += rt(230, 490, 'a = v²/r = rω²,   F = mv²/r = mrω²', { size: 17, weight: 700, anchor: 'middle' });
  b += t(230, 518, 'Force and acceleration point to the centre', { size: 15, fill: C.muted, anchor: 'middle' });
  // conical pendulum
  b += t(660, 148, 'Conical pendulum', { size: 19, weight: 700, anchor: 'middle' });
  const px0 = 650, py0 = 180, L = 210, th = (30 * Math.PI) / 180;
  const bx = px0 + L * Math.sin(th), by = py0 + L * Math.cos(th);
  b += line(px0 - 40, py0, px0 + 40, py0, C.ink, 5);
  b += dash(px0, py0, px0, by + 20, C.muted, 2);
  b += `<ellipse cx="${px0}" cy="${by}" rx="${L * Math.sin(th)}" ry="22" fill="none" stroke="${C.muted}" stroke-width="2" stroke-dasharray="6 6"/>`;
  b += line(px0, py0, bx, by, C.ink, 2.5);
  b += dash(px0, by, bx, by, C.muted, 2);
  b += ang(px0, py0, 60, Math.PI / 2 - th, Math.PI / 2, 'θ', px0 + 16, py0 + 92);
  b += tag(px0 + 50, by - 8, 'r', { size: 17 }) + tag(px0 + 46, py0 + 52, 'L', { size: 17 });
  const Tl = 130;
  b += ray(bx, by, bx - Math.sin(th) * Tl, by - Math.cos(th) * Tl, C.rust, 4.5);
  b += ray(bx, by, bx, by + Tl * Math.cos(th), C.blue, 4.5) + tag(bx + 26, by + Tl * Math.cos(th) * 0.7, 'mg', { size: 18, fill: C.blue });
  b += dash(bx, by, bx - Math.sin(th) * Tl, by, C.rust, 2.5).replace('stroke-dasharray="6 6"', 'stroke-dasharray="3 5"') + dash(bx, by, bx, by - Math.cos(th) * Tl, C.rust, 2.5).replace('stroke-dasharray="6 6"', 'stroke-dasharray="3 5"');
  b += dot(bx, by, C.mustard, 11);
  b += tag(bx - Math.sin(th) * Tl * 0.55 - 26, by - Math.cos(th) * Tl * 0.55 - 12, 'T', { size: 19, fill: C.rust });
  b += rt(bx + 12, by - Math.cos(th) * Tl * 0.5 + 5, 'T cos θ', { size: 15, weight: 700, fill: C.rust, anchor: 'start' });
  b += rt(bx - Math.sin(th) * Tl * 0.5, by + 44, 'T sin θ', { size: 15, weight: 700, fill: C.rust, anchor: 'middle' });
  b += rt(660, 492, 'T cos θ = mg,   T sin θ = mrω²', { size: 17, weight: 700, anchor: 'middle' });
  b += rt(660, 520, 'r = L sin θ,   ω² = g/(L cos θ)', { size: 17, weight: 700, anchor: 'middle' });
  add('01-circular-motion-and-conical-pendulum',
    svg(900, 580, 'Centripetal force and acceleration', b),
    'Left: an object moving in a circle at constant speed at two points. At each point its velocity v is along the tangent and its acceleration a and the resultant force F point along the radius towards the centre, with a equals v squared over r equals r omega squared. Right: a conical pendulum with the string of length L at angle theta to the vertical and the bob moving in a horizontal circle of radius r. The tension T has a vertical component T cos theta that balances the weight mg and a horizontal component T sin theta towards the centre that supplies the centripetal force m r omega squared.',
    'The velocity is tangential while the acceleration and resultant force point to the centre; in a conical pendulum the horizontal component of the tension, T sin θ, supplies the centripetal force.',
    '## Centripetal force is a job, not a force');
}
