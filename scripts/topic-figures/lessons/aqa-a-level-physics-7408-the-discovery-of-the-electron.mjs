import { C, svg, panel, t, tl, line, dash, dot, rect, circ, ray, box, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-the-discovery-of-the-electron');
export { slug, figures };

// 01 crossed fields, then a magnetic field alone
{
  let s = panel(30, 110, 410, 390) + panel(460, 110, 410, 390);
  const crosses = (x1, x2, y1, y2, st) => { let c = ''; for (let x = x1; x <= x2; x += st) for (let y = y1; y <= y2; y += st) c += line(x - 6, y - 6, x + 6, y + 6, C.panelEdge, 3) + line(x - 6, y + 6, x + 6, y - 6, C.panelEdge, 3); return c; };
  // left: undeflected beam in crossed E and B
  {
    s += t(235, 145, 'E and B crossed: no deflection', { size: 19, weight: 700, anchor: 'middle' });
    s += crosses(150, 150, 240, 440, 65) + crosses(345, 345, 240, 440, 65);
    s += rect(120, 200, 260, 10, C.rust, C.ink, 2) + rect(120, 410, 260, 10, C.blue, C.ink, 2);
    s += t(100, 212, '+', { size: 22, weight: 700, fill: C.rust, anchor: 'end' }) + t(100, 424, '−', { size: 24, weight: 700, fill: C.blue, anchor: 'end' });
    s += ray(60, 315, 395, 315, C.ink, 4) + dot(60, 315, C.mustard, 8) + t(60, 345, 'electrons', { size: 15, weight: 700, anchor: 'middle' });
    s += ray(250, 300, 250, 232, C.tealDark, 4) + t(262, 262, 'eE', { size: 18, weight: 700, fill: C.tealDark });
    s += ray(250, 330, 250, 398, C.rust, 4) + t(262, 376, 'Bev', { size: 18, weight: 700, fill: C.rust });
    s += t(235, 470, 'E down (+ plate above), B into the page', { size: 15, fill: C.muted, anchor: 'middle' });
  }
  // right: E removed, circular path
  {
    const cx = 665, cy = 390, r = 120;
    s += t(665, 145, 'E removed: circular path', { size: 19, weight: 700, anchor: 'middle' });
    s += crosses(500, 840, 190, 460, 65);
    s += `<path d="M${cx},${cy - r} A${r},${r} 0 0 1 ${cx + r},${cy}" fill="none" stroke="${C.ink}" stroke-width="4" marker-end="url(#ah)"/>`;
    s += line(cx - 100, cy - r, cx, cy - r, C.ink, 4) + dot(cx - 100, cy - r, C.mustard, 8);
    s += dot(cx, cy, C.ink, 4) + line(cx, cy, cx + r * 0.7071, cy - r * 0.7071, C.ink, 2.5) + t(cx + 56, cy - 22, 'r', { size: 20, weight: 700 });
    s += t(cx - 100, cy - r - 18, 'electrons', { size: 15, weight: 700, anchor: 'start' });
  }
  s += box(30, 515, 840, 100, ['Balanced fields: eE = Bev, so v = E/B. Then remove E: Bev = mv²/r.', 'So e/m = v/(Br). The accepted value is about 1.76 × 10¹¹ C kg⁻¹.'], { size: 17, weight: 600, lh: 30 });
  add('01-specific-charge-method',
    svg(900, 640, 'Measuring e/m for the electron', s),
    'Left: electrons travel to the right between a positive top plate and a negative bottom plate in a magnetic field into the page. The electric force eE acts up and the magnetic force Bev acts down, and when they balance the beam goes straight, so v = E/B. Right: with the electric field removed, the magnetic force alone bends the beam into a circle of radius r, giving e/m = v/(Br).',
    'Balancing eE with Bev gives the electron speed v = E/B; with E removed, the magnetic field bends the beam into a circle of radius r and e/m = v/(Br).',
    '## 3.12.1.3 Specific charge of the electron');
}
