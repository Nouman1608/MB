import { C, svg, panel, t, rt, poly, ray, dot, line, dash, make, tag, ang } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-kinematics-of-uniform-circular-motion');
export { slug, figures };
{
  let b = panel(30, 110, 400, 440) + panel(450, 110, 420, 440);
  // radian
  b += t(230, 148, 'The radian', { size: 19, weight: 700, anchor: 'middle' });
  const cx = 190, cy = 340, R = 150, a = 1;
  b += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.muted}" stroke-width="2.5"/>`;
  const x1 = cx + R, y1 = cy, x2 = cx + R * Math.cos(a), y2 = cy - R * Math.sin(a);
  b += line(cx, cy, x1, y1, C.ink, 3) + line(cx, cy, x2, y2, C.ink, 3);
  // thick arc
  let d = ''; for (let k = 0; k <= 30; k++) { const f = (a * k) / 30; d += (k ? 'L' : 'M') + (cx + R * Math.cos(f)).toFixed(1) + ',' + (cy - R * Math.sin(f)).toFixed(1); }
  b += `<path d="${d}" fill="none" stroke="${C.rust}" stroke-width="7" stroke-linecap="round"/>`;
  b += dot(cx, cy, C.ink, 4);
  b += ang(cx, cy, 44, -a, 0, 'θ', cx + 62, cy - 14);
  b += tag(cx + 80, cy + 22, 'r', { size: 18 }) + tag(cx + R * Math.cos(a / 2) * 0.55 - 12, cy - R * Math.sin(a / 2) * 0.55 - 10, 'r', { size: 18 });
  b += tag(424, cy - 108, 'arc s = r', { size: 17, fill: C.rust, anchor: 'end' });
  b += t(230, 516, 'θ = s/r: one radian when s = r', { size: 17, weight: 700, anchor: 'middle' });
  b += t(230, 536, '1 rad ≈ 57.3°,  2π rad = 360°', { size: 15, fill: C.muted, anchor: 'middle' });
  // uniform circular motion with omega and v
  b += t(660, 148, 'Angular and linear speed', { size: 19, weight: 700, anchor: 'middle' });
  const qx = 650, qy = 340, Q = 120, f = (50 * Math.PI) / 180;
  b += `<circle cx="${qx}" cy="${qy}" r="${Q}" fill="none" stroke="${C.muted}" stroke-width="2.5" stroke-dasharray="7 6"/>`;
  const px = qx + Q * Math.cos(f), py = qy - Q * Math.sin(f);
  b += line(qx, qy, qx + Q, qy, C.muted, 2) + line(qx, qy, px, py, C.ink, 3) + dot(qx, qy, C.ink, 4);
  b += ang(qx, qy, 52, -f, 0, 'θ', qx + 74, qy - 28);
  b += ray(px, py, px - Math.sin(f) * 90, py - Math.cos(f) * 90, C.rust, 4.5);
  b += dot(px, py, C.mustard, 11);
  b += tag(px - Math.sin(f) * 100 - 12, py - Math.cos(f) * 100 - 4, 'v', { size: 19, fill: C.rust });
  b += tag(qx + Q * Math.cos(f) * 0.5 - 14, qy - Q * Math.sin(f) * 0.5 - 8, 'r', { size: 18 });
  b += rt(660, 492, 'ω = Δθ/Δt = 2π/T = 2πf', { size: 17, weight: 700, anchor: 'middle' });
  b += rt(660, 520, 'v = rω = 2πr/T, along the tangent', { size: 17, weight: 700, anchor: 'middle' });
  add('01-radian-and-angular-speed',
    svg(900, 580, 'Radians and angular speed', b),
    'Left: a circle of radius r with an arc of length s equal to r marked on it; the angle at the centre that it subtends is one radian, about 57.3 degrees, from theta equals s over r. Right: an object moving anticlockwise on a circle of radius r with angle theta turned through, the velocity v along the tangent, angular speed omega equals delta theta over delta t equals 2 pi over T, and linear speed v equals r omega.',
    'One radian is the angle at the centre when the arc equals the radius (θ = s/r); an object in uniform circular motion has ω = Δθ/Δt and a tangential speed v = rω.',
    '## The radian');
}
