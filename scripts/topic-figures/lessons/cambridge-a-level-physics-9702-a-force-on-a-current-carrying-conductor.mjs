import { C, svg, panel, t, rt, poly, ray, dot, dash, line, make, rect, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-force-on-a-current-carrying-conductor');
export { slug, figures };
{
  const cross = (x, y) => line(x - 7, y - 7, x + 7, y + 7, C.muted, 2.5) + line(x - 7, y + 7, x + 7, y - 7, C.muted, 2.5);
  let b = panel(30, 110, 360, 420) + panel(410, 110, 460, 420);
  // left: current right, B into page, force up
  b += t(210, 148, 'Current right, field into page', { size: 18, weight: 700, anchor: 'middle' });
  for (let x = 75; x <= 345; x += 45) for (let y = 190; y <= 460; y += 45) b += cross(x, y);
  b += line(70, 340, 350, 340, C.ink, 7);
  b += ray(160, 340, 260, 340, C.rust, 5) + t(232, 366, 'I', { size: 22, weight: 700, fill: C.rust, anchor: 'middle' });
  b += ray(300, 330, 300, 230, C.blue, 5) + tag(322, 275, 'F', { size: 20, fill: C.blue });
  b += t(210, 505, 'F is up the page (left-hand rule)', { size: 16, anchor: 'middle', fill: C.muted });
  // right: three orientations in a field drawn left to right
  b += t(640, 148, 'F = BIL sin θ: orientation to the field', { size: 18, weight: 700, anchor: 'middle' });
  const rows = [[215, 0, ['θ = 0°:', 'no force']], [330, 40, ['angle θ:', 'BIL sin θ']], [445, 90, ['θ = 90°:', 'maximum, BIL']]];
  for (const [y, th, lab] of rows) {
    for (const dy of [-32, 0, 32]) b += ray(430, y + dy, 510, y + dy, C.muted, 2.5);
    const a = (th * Math.PI) / 180, L = 46, cx = 610;
    b += line(cx - L * Math.cos(a), y + L * Math.sin(a), cx + L * Math.cos(a), y - L * Math.sin(a), C.ink, 7);
    b += ray(cx - 14 * Math.cos(a), y + 14 * Math.sin(a), cx + 34 * Math.cos(a), y - 34 * Math.sin(a), C.rust, 4);
    b += t(700, y - 2, lab[0], { size: 16, weight: 700 }) + t(700, y + 20, lab[1], { size: 16, weight: 700 });
  }
  b += tag(478, 146 + 40, 'B', { size: 17, fill: C.muted });
  { const a = (40 * Math.PI) / 180, cx = 610, y = 330; const arc = []; for (let k = 0; k <= 10; k++) { const q = a * k / 10; arc.push([cx + 40 * Math.cos(q), y - 40 * Math.sin(q)]); }
    b += dash(cx, y, cx + 56, y, C.muted, 2) + poly(arc, C.ink, 2.5) + t(cx + 68, y - 8, 'θ', { size: 18, weight: 700, anchor: 'middle' }); }
  b += t(640, 513, 'Current (orange) at angle θ to the field B', { size: 16, anchor: 'middle', fill: C.muted });
  add('01-direction-and-angle-of-force',
    svg(900, 560, 'Force on a current-carrying conductor', b),
    'Left: a wire carrying current to the right in a magnetic field into the page, shown by crosses, experiences a force upwards up the page. Right: a wire at three angles to a field drawn left to right: parallel to the field (angle zero) gives no force; at an angle theta gives B I L sin theta; perpendicular to the field gives the maximum force B I L.',
    'The force on a current-carrying wire is F = BIL sin θ, where θ is the angle between the current and the field: zero when parallel and maximum when at 90°.',
    "## Fleming's left-hand rule");
}
