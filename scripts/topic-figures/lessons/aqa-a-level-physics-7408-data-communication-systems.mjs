import { C, svg, panel, t, line, dot, circ, rect, poly, ray, box, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-data-communication-systems');
export { slug, figures };

// 01 how radio waves travel
{
  const cx = 450, cy = 1020;
  const ye = (x, R = 600) => cy - Math.sqrt(R * R - (x - cx) ** 2);
  const arcPts = (x1, x2, R, n = 40) => { const p = []; for (let i = 0; i <= n; i++) { const x = x1 + ((x2 - x1) * i) / n; p.push([x, ye(x, R)]); } return p; };
  let s = panel(30, 110, 840, 470);
  // ionosphere band and Earth
  s += `<path d="M${arcPts(60, 840, 780, 60).map((p) => p.join(',')).join(' L')}" fill="none" stroke="${C.cream}" stroke-width="26" stroke-linecap="round"/>`;
  s += t(450, ye(450, 780) + 5, 'ionosphere', { size: 17, weight: 700, fill: C.olive, anchor: 'middle' });
  s += `<path d="M80,580 L80,${ye(80).toFixed(1)} A600,600 0 0 1 820,${ye(820).toFixed(1)} L820,580 Z" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="3"/>`;
  // transmitter
  const tx = 160, ty = ye(tx);
  s += line(tx, ty, tx, ty - 24, C.ink, 4) + dot(tx, ty - 28, C.mustard, 7) + t(tx, ty + 34, 'transmitter', { size: 16, weight: 700, anchor: 'middle' });
  // ground wave
  const gp = arcPts(tx + 10, 440, 618, 30);
  s += `<polyline points="${gp.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${C.tealDark}" stroke-width="3.5"/>`;
  s += ray(425, ye(425, 618), 446, ye(446, 618), C.tealDark, 3.5);
  s += dot(450, ye(450), C.mustard, 6) + t(450, ye(450) + 34, 'receiver', { size: 16, weight: 700, anchor: 'middle' });
  s += t(290, ye(290) + 36, 'ground wave', { size: 16, weight: 700, fill: C.tealDark });
  // sky wave
  const px = 340, py = ye(px, 780);
  s += line(tx, ty - 28, px, py, C.rust, 3.5) + ray(px, py, 560, ye(560) - 16, C.rust, 3.5);
  s += dot(560, ye(560), C.mustard, 6) + t(560, ye(560) + 34, 'receiver', { size: 16, weight: 700, anchor: 'middle' });
  s += t(180, 430, 'sky wave', { size: 16, weight: 700, fill: C.rust, anchor: 'end' });
  // microwaves via a satellite
  const d1 = 650, d2 = 800, sat = [720, 170];
  s += ray(d1, ye(d1) - 2, sat[0] - 4, sat[1] + 14, C.blue, 3) + ray(sat[0] + 4, sat[1] + 10, d2 - 2, ye(d2) - 18, C.blue, 3);
  s += rect(sat[0] - 10, sat[1] - 10, 20, 20, C.mustard, C.ink, 2.5) + rect(sat[0] - 42, sat[1] - 5, 28, 10, '#d9dfe6', C.ink, 2) + rect(sat[0] + 14, sat[1] - 5, 28, 10, '#d9dfe6', C.ink, 2);
  s += dot(d1, ye(d1) - 2, C.mustard, 6) + dot(d2, ye(d2) - 2, C.mustard, 6);
  s += t(sat[0] - 20, sat[1] - 20, 'satellite', { size: 16, weight: 700, anchor: 'end' });
  s += t(d1 - 4, 380, 'up-link', { size: 16, weight: 700, fill: C.blue, anchor: 'end' }) + t(716, 410, 'down-link', { size: 16, weight: 700, fill: C.blue, anchor: 'middle' });
  s += t(690, 250, 'microwaves', { size: 16, weight: 700, fill: C.blue, anchor: 'end' });
  s += box(30, 595, 840, 100, ['Long wavelengths (hundreds of metres or more): ground waves, diffracted around the Earth.', 'Short wavelengths (tens of metres): sky waves, refracted and reflected by the ionosphere.', 'Microwaves (centimetres): pass through the ionosphere, line of sight, used for satellites.'], { size: 16, weight: 600, lh: 28 });
  add('01-radio-propagation',
    svg(900, 720, 'How radio waves travel', s),
    'Diagram of the curved Earth with a transmitter. A ground wave follows the surface to a receiver. A sky wave goes up to the ionosphere and is reflected back down to a receiver beyond the horizon. Microwaves pass through the ionosphere in a straight line to a satellite on an up-link and return to a ground dish on a down-link.',
    'Long wavelengths travel as ground waves, short wavelengths as sky waves reflected by the ionosphere, and microwaves go in straight lines through the ionosphere to satellites.',
    '## How radio waves travel');
}
